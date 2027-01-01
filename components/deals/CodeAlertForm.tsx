"use client";

import { useId, useState, type FormEvent } from "react";
import { Bell } from "lucide-react";
import { apiRequest } from "@/lib/api-client";

/** Asks for one email when this brand gets a code. */
export function CodeAlertForm({ brand, slug }: { brand: string; slug: string }) {
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState("");
  const field = useId();
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setState("busy"); setError("");
    try {
      await apiRequest("/api/code-alerts", { email: form.get("email"), brand: slug, companyWebsite: form.get("companyWebsite") });
      setState("done");
    } catch (reason) { setError(reason instanceof Error ? reason.message : "That did not work. Please try again."); setState("idle"); }
  }
  if (state === "done") return <p role="status" className="code-alert code-alert-done">Check your inbox and press the link to switch the alert on. If it is not there in a few minutes, look in spam.</p>;
  return <form onSubmit={submit} className="code-alert" data-code-alert="">
    <label htmlFor={field}><Bell size={15} aria-hidden="true" /> Email me when {brand} has a code</label>
    <input name="companyWebsite" aria-label="Leave this field empty" tabIndex={-1} autoComplete="off" className="hidden" />
    <div>
      <input id={field} name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" />
      <button type="submit" disabled={state === "busy"} className="market-button market-button-secondary">{state === "busy" ? "Sending…" : "Tell me"}</button>
    </div>
    <small>One email, then we delete your address.</small>
    {error && <p role="alert">{error}</p>}
  </form>;
}
