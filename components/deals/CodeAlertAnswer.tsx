"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { apiRequest } from "@/lib/api-client";

type Answer = { state: "confirmed" | "stopped"; brand?: string; path?: string };

/** Runs in the browser, so a mail scanner that only opens the link does not confirm it. */
export function CodeAlertAnswer({ id, token, action }: { id: string; token: string; action: "confirm" | "stop" }) {
  const [answer, setAnswer] = useState<Answer>();
  const [error, setError] = useState("");
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    apiRequest<Answer>("/api/code-alerts", { id, token, action }).then(setAnswer).catch(reason => setError(reason instanceof Error ? reason.message : "This link could not be used."));
  }, [id, token, action]);
  return <div role="status" className="space-y-4 text-zinc-300">
    <h1 className="font-display text-3xl font-bold text-white">{error ? "That link did not work" : !answer ? "One moment…" : answer.state === "confirmed" ? "Your alert is on" : "Your alert is off"}</h1>
    <p>{error || (!answer ? "Checking your link." : answer.state === "confirmed" ? `We will email you once when ${answer.brand} has a code, then delete your address.` : "We deleted your address. You will not get an email about this brand.")}</p>
    <Link href={answer?.path || "/discounts"} className="inline-block text-[#C6FF3D] underline">{answer?.path ? `Back to ${answer.brand}` : "Browse all discounts"}</Link>
  </div>;
}
