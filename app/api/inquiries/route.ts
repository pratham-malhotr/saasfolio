import { after } from "next/server";
import { email, failure, HttpError, json, readBody, text, website } from "@/lib/server/http";
import { currentUser, enforceLimit, isSupabaseConfigured, publicUser, serviceClient } from "@/lib/server/supabase";
import { saveLocalInquiry } from "@/lib/server/local-auth";
import { getDealBySlug, getHistoricOfferToolSlug } from "@/lib/data/deals-data";
import { getToolBySlug } from "@/lib/data/tools-data";
import { readBrandSubmission } from "@/lib/server/brand-submission";
import { publicReview, readCodeSubmission } from "@/lib/server/code-submission";
import { assertCodeCapacity, reviewNewCode } from "@/lib/server/code-pipeline";
import { brandDnsInstructions } from "@/lib/server/brand-verification";
import { brandReceivedEmail, sendTransactionalEmail } from "@/lib/server/transactional-email";

// Best effort: the saved submission stands even if the email cannot be sent.
async function notifyBrandReceived(receipt: string, address: string, payload: Record<string, unknown>) {
  try {
    const dns = brandDnsInstructions(receipt, address, payload);
    if (dns) await sendTransactionalEmail(brandReceivedEmail({ to: address, brand: String(payload.toolName), receipt: receipt.toLowerCase(), ...dns }));
  } catch { /* email is optional */ }
}
import { createHash } from "node:crypto";

export async function POST(request: Request) {
  try {
    const data = await readBody(request, 64000);
    if (data.companyWebsite) return json({ error: "Please try again." }, 400);
    const kind = text(data, "kind", 1, 20);
    let address: string;
    let payload: Record<string, unknown>;
    let submissionKey: string | undefined;
    let codeSubmission: ReturnType<typeof readCodeSubmission> | undefined;

    if (kind === "contact") {
      address = email(data);
      payload = {
        name: text(data, "name", 2, 100),
        department: text(data, "department", 1, 40),
        subject: text(data, "subject", 3, 200),
        message: text(data, "message", 10, 8000),
      };
      if (data.reportOffer || data.reportBrand) {
        const offerSlug = text(data, "reportOffer", 0, 120), brandSlug = text(data, "reportBrand", 0, 120);
        if ([offerSlug, brandSlug].some(slug => slug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))) throw new HttpError(400, "Choose a valid listing to report.");
        const offerBrand = offerSlug ? getHistoricOfferToolSlug(offerSlug) || getDealBySlug(offerSlug)?.toolSlug : undefined;
        const brand = getToolBySlug(offerBrand || brandSlug);
        if (!brand || (offerSlug && !offerBrand) || (brandSlug && getToolBySlug(brandSlug)?.slug !== brand.slug)) throw new HttpError(400, "This report does not match a recorded listing.");
        payload.brandSlug = brand.slug;
        if (offerSlug) payload.offerSlug = offerSlug;
        // An unauthenticated visitor report supplies review context, never a
        // verified failure or an instruction to change the public catalog.
        payload.reportStatus = "unreviewed";
      }
    } else if (kind === "advertise") {
      address = email(data, "contactEmail");
      payload = {
        companyName: text(data, "companyName", 2, 100),
        toolUrl: website(data, "toolUrl"),
        packageSelected: text(data, "packageSelected", 1, 100),
        budget: text(data, "budget", 1, 100),
        message: text(data, "message", 10, 8000),
      };
    } else if (kind === "submission") {
      const submissionType = text(data, "submissionType", 1, 20);
      if (!["brand", "code", "deal", "tool", "review"].includes(submissionType)) {
        throw new HttpError(400, "Choose a valid submission type.");
      }

      // Check for authenticated user
      const user = submissionType === "brand" ? null : await currentUser();

      if (submissionType === "brand") {
        ({ address, payload } = readBrandSubmission(data));
        if (data.submissionKey !== undefined) {
          submissionKey = text(data, "submissionKey", 36, 36).toLowerCase();
          if (!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(submissionKey)) throw new HttpError(400, "The submission reference is invalid. Reload the form and try again.");
        }
      } else if (submissionType === "code") {
        codeSubmission = readCodeSubmission(data, user);
        ({ address, payload } = codeSubmission);
      } else {
        address = user?.email || email(data, "founderEmail");
        payload = {
          submissionType,
          toolName: text(data, "toolName", 2, 100),
          websiteUrl: website(data, "websiteUrl"),
          tagline: text(data, "tagline", 5, 300),
          category: text(data, "category", 1, 100),
          differentiator: text(data, "differentiator", 10, 8000),
          techStack: text(data, "techStack", 0, 500),
          submittedBy: user ? publicUser(user) : null,
        };

        if (submissionType === "deal") {
          const discount = Number(data.discountPercentage);
          if (!Number.isFinite(discount) || discount < 0 || discount > 100) {
            throw new HttpError(400, "Enter a discount between 0 and 100.");
          }
          const expiry = text(data, "expirationDate", 0, 10);
          if (
            expiry &&
            (!/^\d{4}-\d{2}-\d{2}$/.test(expiry) ||
              !Number.isFinite(Date.parse(expiry)) ||
              Date.parse(`${expiry}T23:59:59Z`) <= Date.now())
          ) {
            throw new HttpError(400, "Choose a future expiry date or leave it blank.");
          }
          Object.assign(payload, {
            discountPercentage: discount,
            couponCode: text(data, "couponCode", 0, 100),
            dealType: text(data, "dealType", 1, 100),
            expirationDate: expiry,
            verificationProof: website(data, "verificationProof"),
          });
        }
      }
    } else {
      throw new HttpError(400, "Choose a valid form type.");
    }

    // Codes have their own bucket so they cannot use up the brand and contact forms' allowance.
    await enforceLimit(request, codeSubmission ? "inquiry:code" : `inquiry:${kind}`, codeSubmission ? 10 : 5);
    const { submittedAt: submissionTimestamp, ...stablePayload } = payload;
    void submissionTimestamp;
    const fingerprint = submissionKey ? createHash("sha256").update(JSON.stringify({ address, payload: stablePayload })).digest("hex") : undefined;
    let recordId: string;
    if (
      isSupabaseConfigured() &&
      process.env.SUPABASE_SERVICE_ROLE_KEY &&
      !process.env.SUPABASE_SERVICE_ROLE_KEY.includes("your-service")
    ) {
      const service = serviceClient();
      if (submissionKey) {
        const { data: savedId, error } = await service.rpc("save_brand_submission", { request_key: submissionKey, request_email: address, request_payload: payload, request_fingerprint: fingerprint });
        if (error?.code === "23505") throw new HttpError(409, "This submission reference was already used for different details. Reload the form before submitting a different product.");
        if (error || typeof savedId !== "string" || !/^[a-f0-9-]{36}$/i.test(savedId)) throw new HttpError(503, "Your submission could not be confirmed. Retry with the same details or download a copy and contact us.");
        if (payload.submissionType === "brand") {
          await notifyBrandReceived(savedId, address, payload);
          // Loaded on demand: the review needs the full catalog, which intake does not.
          try { after(async () => (await import("@/lib/server/brand-listings")).reviewNewBrand(savedId, address)); } catch { /* no request scope; the hourly review covers it */ }
        }
        return json({ id: savedId, message: "Your submission has been saved for review." }, 201);
      }
      if (codeSubmission) await assertCodeCapacity(service, address, codeSubmission.brand.slug);
      const { data: record, error } = await service
        .from("inquiries")
        .insert({ kind, email: address, payload, ...(codeSubmission?.review.decision === "declined" ? { status: "rejected" } : {}) })
        .select("id")
        .single();

      if (error || !record) {
        throw new HttpError(
          503,
          "Your submission could not be saved. Please try again or contact us by email."
        );
      }
      recordId = record.id;
      if (kind === "contact") {
        try { after(async () => (await import("@/lib/server/mail-assistant")).forwardContactForm(address, payload)); } catch { /* no request scope; the message is saved */ }
      }
      if (codeSubmission?.review.decision === "checking") {
        // The response does not wait for the page checks. If this cannot run, the hourly review does.
        try { after(() => reviewNewCode(recordId)); } catch { /* no request scope */ }
      }
    } else {
      if (isSupabaseConfigured() && !process.env.SUPABASE_SERVICE_ROLE_KEY) {
        // A missing private-service key must not redirect cloud data to local storage.
        serviceClient();
      }
      const localRecord = saveLocalInquiry(kind, address, payload, submissionKey ? { key: submissionKey, fingerprint: fingerprint! } : undefined);
      recordId = localRecord.id;
    }

    if (codeSubmission) return json({
      id: recordId, review: publicReview(codeSubmission.review),
      message: codeSubmission.review.decision === "declined" ? "Your code was saved but could not be accepted." : "Your code has been saved and is being checked automatically.",
    }, 201);
    return json({ id: recordId, message: "Your submission has been saved for review." }, 201);
  } catch (error) {
    return failure(error);
  }
}
