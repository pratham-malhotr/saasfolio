import "server-only";
import { reviewDueCodes } from "@/lib/server/code-pipeline";

const HOUR = 60 * 60 * 1000;
const started = Symbol.for("saasfolio.codeReviewScheduler");

/**
 * Checks waiting codes and re-checks published ones shortly after the server
 * starts and then every hour. Disable with CODE_AUTO_REVIEW=false. Several
 * processes may run it: each row is claimed with a compare-and-set first.
 */
export function startCodeReviewScheduler() {
  const scope = globalThis as typeof globalThis & { [started]?: boolean };
  if (scope[started] || process.env.CODE_AUTO_REVIEW === "false") return;
  scope[started] = true;
  let running = false;
  const run = async () => {
    if (running) return;
    running = true;
    try {
      const summary = await reviewDueCodes();
      if (summary.checked || summary.unavailable) console.info(`[code-review] ${Object.entries(summary).map(([name, value]) => `${name}=${value}`).join(" ")}`);
    } catch {
      console.warn("[code-review] run failed");
    } finally { running = false; }
  };
  // Offset from the brand review so the two do not start together.
  setTimeout(run, 4 * 60 * 1000).unref();
  setInterval(run, HOUR).unref();
}
