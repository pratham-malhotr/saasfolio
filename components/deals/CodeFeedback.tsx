"use client";

import { useState, useSyncExternalStore } from "react";
import { ThumbsDown, ThumbsUp } from "lucide-react";

/** Visitor votes on one code over the last 30 days. */
export interface CodeReports { worked: number; failed: number }

const MIN_REPORTS = 3;
const MIN_REPORTS_FOR_CAUTION = 5;

type Vote = "worked" | "failed";
// Also holds the vote when the browser blocks storage.
const votes = new Map<string, Vote>();
const listeners = new Set<() => void>();
const voteKey = (toolSlug: string, code: string) => `saasfolio_code_vote_${toolSlug}_${code.toLowerCase()}`;

function readVote(key: string): Vote | null {
  const known = votes.get(key);
  if (known) return known;
  try {
    const stored = window.localStorage.getItem(key);
    return stored === "worked" || stored === "failed" ? stored : null;
  } catch { return null; }
}

function saveVote(key: string, vote: Vote) {
  votes.set(key, vote);
  try { window.localStorage.setItem(key, vote); } catch { /* remembered until the page closes */ }
  listeners.forEach(listener => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => { listeners.delete(listener); window.removeEventListener("storage", listener); };
}

export function CodeFeedback({ toolSlug, code, reports }: { toolSlug: string; code: string; reports?: CodeReports }) {
  const key = voteKey(toolSlug, code);
  const vote = useSyncExternalStore(subscribe, () => readVote(key), () => null);
  const [sending, setSending] = useState<Vote | null>(null);
  const [message, setMessage] = useState("");

  async function send(choice: Vote) {
    if (sending || readVote(key)) return;
    setSending(choice); setMessage("");
    try {
      const response = await fetch("/api/codes/feedback", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ toolSlug, code, worked: choice === "worked" }), signal: AbortSignal.timeout(15000),
      });
      if (response.ok) { saveVote(key, choice); setMessage("Thanks. Your report was saved."); }
      else setMessage(response.status === 404 ? "This code is no longer listed, so the report was not saved." : response.status === 429 ? "Too many reports right now. Please try again in a few minutes." : "Your report could not be saved right now. Please try again later.");
    } catch { setMessage("Your report could not be saved right now. Please try again later."); }
    finally { setSending(null); }
  }

  const total = reports ? reports.worked + reports.failed : 0;
  const settled = Boolean(vote || sending);
  return <div data-code-feedback="" className="space-y-2 text-center text-xs text-zinc-400">
    <div role="group" aria-label={`Did code ${code} work?`} className="flex flex-wrap items-center justify-center gap-2">
      <span aria-hidden="true" className="w-full sm:w-auto">Did this code work?</span>
      {([["worked", "Worked", ThumbsUp], ["failed", "Didn’t work", ThumbsDown]] as const).map(([choice, label, Icon]) =>
        // aria-disabled, not disabled, so keyboard focus stays on the pressed button.
        <button key={choice} type="button" onClick={() => send(choice)} aria-pressed={vote === choice} aria-disabled={settled || undefined}
          className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3 py-1.5 font-semibold transition-colors ${vote === choice ? "border-[#C6FF3D]/60 bg-[#C6FF3D]/10 text-[#C6FF3D]" : settled ? "cursor-default border-white/10 text-zinc-400" : "border-white/15 text-zinc-200 hover:border-[#C6FF3D]/50 hover:text-white"}`}>
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />{label}
        </button>)}
    </div>
    <p role="status" aria-live="polite" className={message ? undefined : "sr-only"}>{message}</p>
    {reports && total >= MIN_REPORTS && <p data-code-reports="">Visitor reports, last 30 days: {reports.worked} worked, {reports.failed} didn’t</p>}
    {reports && total >= MIN_REPORTS_FOR_CAUTION && reports.failed > reports.worked && <p data-code-caution="" className="text-amber-200">Most recent visitor reports say this code didn’t work. Check the final price before you pay.</p>}
  </div>;
}
