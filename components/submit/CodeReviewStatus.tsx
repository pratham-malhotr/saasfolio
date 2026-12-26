"use client";

import { useEffect, useRef, useState } from "react";
import { RefreshCw } from "lucide-react";
import { apiRequest } from "@/lib/api-client";
import type { CodeDecision, CodeReviewStatus as Review } from "@/lib/community-codes";

export const submitFieldClass = "mt-2 block w-full min-w-0 rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-[#C6FF3D] focus:ring-1 focus:ring-[#C6FF3D] aria-[invalid=true]:border-rose-400";

const LABELS: Record<CodeDecision, { text: string; className: string }> = {
  checking: { text: "Being checked", className: "text-amber-300" },
  approved: { text: "Approved", className: "text-[#C6FF3D]" },
  declined: { text: "Declined", className: "text-rose-300" },
  withdrawn: { text: "Withdrawn", className: "text-zinc-300" },
};
// A few follow-ups while the first check runs, then the visitor can ask again.
const POLL_DELAYS = [4000, 8000, 16000, 30000, 60000];

const readableTime = (value: string) => new Intl.DateTimeFormat("en", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }).format(Date.parse(value));
const fetchReview = (receipt: string, email: string) => apiRequest<{ review: Review }>("/api/codes/status", { receipt, email }).then(result => result.review);

export function ReviewSummary({ review }: { review: Review }) {
  const label = LABELS[review.decision];
  return <div className="space-y-2 rounded-xl border border-white/15 bg-black/40 p-4 text-left text-sm" data-review-decision={review.decision}>
    <p className="text-zinc-400">Review status: <strong className={label.className}>{label.text}</strong></p>
    <p className="break-words leading-relaxed text-zinc-300">{review.reason}</p>
    {review.decision === "checking" && review.nextCheckAt && Number.isFinite(Date.parse(review.nextCheckAt)) && <p className="text-xs text-zinc-400">Next automatic check: <time dateTime={review.nextCheckAt}>{readableTime(review.nextCheckAt)}</time>. You do not need to keep this page open.</p>}
  </div>;
}

/** Live status shown with a new receipt. Stops on a final decision. */
export function LiveReviewStatus({ receipt, email, initial, onDecision }: { receipt: string; email: string; initial: Review; onDecision?: (review: Review) => void }) {
  const [review, setReview] = useState(initial);
  const [attempt, setAttempt] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const notify = useRef(onDecision);
  useEffect(() => { notify.current = onDecision; }, [onDecision]);
  const checking = review.decision === "checking";
  const polling = checking && attempt < POLL_DELAYS.length;

  useEffect(() => {
    if (!polling) return;
    let active = true;
    const timer = window.setTimeout(() => {
      fetchReview(receipt, email)
        .then(next => { if (active) { setReview(next); notify.current?.(next); } })
        .catch(() => { /* the next attempt or the button can still succeed */ })
        .finally(() => { if (active) setAttempt(value => value + 1); });
    }, POLL_DELAYS[attempt]);
    return () => { active = false; window.clearTimeout(timer); };
  }, [polling, attempt, receipt, email]);

  async function checkNow() {
    setBusy(true); setError("");
    try { const next = await fetchReview(receipt, email); setReview(next); notify.current?.(next); }
    catch (failure) { setError(failure instanceof Error ? failure.message : "The status could not be loaded. Try again shortly."); }
    finally { setBusy(false); }
  }

  return <div className="space-y-3">
    <div role="status" aria-live="polite"><ReviewSummary review={review} /></div>
    {polling && <p className="text-xs text-zinc-400">This status updates by itself for about two minutes.</p>}
    {checking && !polling && <button type="button" disabled={busy} onClick={() => void checkNow()} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/20 px-5 py-2.5 text-sm text-zinc-200 disabled:opacity-60"><RefreshCw className="h-4 w-4" aria-hidden="true" />{busy ? "Checking…" : "Check status again"}</button>}
    {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
  </div>;
}

/** Look up an earlier submission with its receipt and email. */
export function CodeStatusForm() {
  const [review, setReview] = useState<Review>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function check(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    setBusy(true); setError(""); setReview(undefined);
    try { setReview(await fetchReview(String(data.get("receipt")).trim(), String(data.get("email")).trim())); }
    catch (failure) { setError(failure instanceof Error ? failure.message : "The status could not be loaded. Try again shortly."); }
    finally { setBusy(false); }
  }

  return <section aria-labelledby="check-submission-title" className="mt-10 space-y-4 rounded-2xl border border-white/10 bg-[#09090C] p-5 sm:p-6">
    <h2 id="check-submission-title" className="font-display text-lg font-bold text-white">Check a submission</h2>
    <form onSubmit={check} aria-busy={busy} className="grid items-end gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
      <label className="text-sm text-zinc-300" htmlFor="status-receipt">Receipt<input id="status-receipt" name="receipt" required maxLength={64} autoComplete="off" spellCheck={false} className={submitFieldClass} /></label>
      <label className="text-sm text-zinc-300" htmlFor="status-email">Email used to submit<input id="status-email" name="email" type="email" required maxLength={254} autoComplete="email" className={submitFieldClass} /></label>
      <button type="submit" disabled={busy} className="min-h-12 rounded-xl border border-white/20 px-5 py-3 text-sm text-zinc-200 disabled:opacity-60">{busy ? "Checking…" : "Check status"}</button>
    </form>
    <div role="status" aria-live="polite">{review && <ReviewSummary review={review} />}</div>
    {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
  </section>;
}
