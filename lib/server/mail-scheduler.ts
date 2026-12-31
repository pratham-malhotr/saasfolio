import "server-only";
import { answerNewMail, mailAssistantEnabled } from "@/lib/server/mail-assistant";

const EVERY = 2 * 60_000;
const started = Symbol.for("saasfolio.mailScheduler");

/** Answers new mail every two minutes. Set MAIL_ASSISTANT=false to stop. */
export function startMailScheduler() {
  const scope = globalThis as typeof globalThis & { [started]?: boolean };
  if (scope[started] || !mailAssistantEnabled()) return;
  scope[started] = true;
  let running = false;
  const run = async () => {
    if (running) return;
    running = true;
    try {
      const summary = await answerNewMail();
      if (summary.checked > summary.skipped) console.info(`[mail] ${Object.entries(summary).map(([name, value]) => `${name}=${value}`).join(" ")}`);
    } catch (error) { console.warn(`[mail] run failed: ${error instanceof Error ? error.message : "unknown"}`); }
    finally { running = false; }
  };
  setTimeout(run, 60_000).unref();
  setInterval(run, EVERY).unref();
}
