import type { Instrumentation } from "next";

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs" && process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build") {
    const { startBrandReviewScheduler } = await import("@/lib/server/brand-review-scheduler");
    startBrandReviewScheduler();
    const { startCodeReviewScheduler } = await import("@/lib/server/code-review-scheduler");
    startCodeReviewScheduler();
    const { startMailScheduler } = await import("@/lib/server/mail-scheduler");
    startMailScheduler();
    const { startCodeAlertScheduler } = await import("@/lib/server/code-alerts");
    startCodeAlertScheduler();
  }
}

export const onRequestError: Instrumentation.onRequestError = async (error, _request, context) => {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { recordException } = await import("@/lib/server/observability");
    recordException(error, { route: context.routePath, operation: context.routeType, status: 500 });
  }
};
