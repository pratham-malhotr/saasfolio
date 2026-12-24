import { NextResponse } from "next/server";
import { authConfigured, authProviderAvailability, isSupabaseConfigured } from "@/lib/server/supabase";
import { formsAvailable } from "@/lib/server/readiness";

/** Liveness and feature configuration. Dependency readiness is /api/ready. */
export async function GET() {
  const startTime = Date.now();
  const accountsConfigured = authConfigured();
  const [authProviders, formsReady] = await Promise.all([authProviderAvailability(), formsAvailable()]);

  const healthPayload = {
    status: "alive",
    scope: "liveness",
    service: "saasfolio-core",
    version: "0.1.0",
    timestamp: new Date().toISOString(),
    authProviders,
    authMode: accountsConfigured ? (isSupabaseConfigured() ? "supabase" : "local") : "unavailable",
    minimumPasswordLength: 12,
    checks: {
      catalog: "available",
      accountsConfigured,
      // Forms switch to their email fallback when this is false.
      formsConfigured: formsReady,
      newsletterConfigured: Boolean(process.env.RESEND_API_KEY && !process.env.RESEND_API_KEY.includes("your_api") && process.env.NEWSLETTER_FROM_EMAIL),
      responseTimeMs: Math.max(1, Date.now() - startTime),
    },
  };

  return NextResponse.json(healthPayload, {
    status: 200,
    headers: {
      "Cache-Control": "no-cache, no-store, must-revalidate",
      "X-Health-Status": "LIVE",
      "X-Service-Name": "saasfolio",
    },
  });
}
