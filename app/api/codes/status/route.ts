import { getCodeReviewStatus } from "@/lib/server/code-pipeline";
import { email, failure, HttpError, json, readBody, text } from "@/lib/server/http";
import { enforceLimit } from "@/lib/server/supabase";

export async function POST(request: Request) {
  try {
    const body = await readBody(request, 2000);
    const receipt = text(body, "receipt", 36, 36).toLowerCase();
    const address = email(body);
    if (!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(receipt)) throw new HttpError(400, "Enter the reference from your receipt.");
    await enforceLimit(request, "code-status", 60, 600);
    const review = await getCodeReviewStatus(receipt, address);
    // One answer for an unknown reference, another address and other submission types.
    if (!review) throw new HttpError(404, "No code submission matches that reference and email.");
    return json({ review });
  } catch (error) { return failure(error); }
}
