"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, RotateCcw, SendHorizontal, Sparkles, X } from "lucide-react";
import { BrandAvatar } from "@/components/brand/BrandAvatar";
import { trackProductEvent } from "@/lib/client-analytics";
import { MAX_MESSAGE, type ChatAnswer, type ChatBrand, type ChatTurn } from "@/lib/chat/types";

type Message = ChatTurn & { id: number; answer?: ChatAnswer; failed?: boolean };
const WELCOME: Message = {
  id: 0, role: "assistant",
  content: "Hi! 👋 I'm the SaaSFolio assistant. Type a software brand and I'll show you the codes and savings we have checked.",
  answer: { reply: "", brands: [], links: [], suggestions: ["Best tested coupon codes", "Hostinger code", "Student discounts", "Hosting deals"] },
};

function CodeButton({ code }: { code: string }) {
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle");
  async function copy() {
    try { await navigator.clipboard.writeText(code); setState("copied"); trackProductEvent("coupon_copy", { result: "copied" }); }
    catch { setState("manual"); trackProductEvent("coupon_copy", { result: "manual" }); }
    setTimeout(() => setState("idle"), 2500);
  }
  return <button type="button" className="chat-code" onClick={copy} aria-label={`Copy code ${code}`}>
    <code>{code}</code>{state === "copied" ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
    <span role="status">{state === "copied" ? "Copied" : state === "manual" ? "Select and copy" : ""}</span>
  </button>;
}

function BrandCard({ brand, onOpen }: { brand: ChatBrand; onOpen: () => void }) {
  return <article className="chat-card">
    <header><BrandAvatar name={brand.name} slug={brand.slug} className="brand-avatar-sm" />
      <div><strong>{brand.name}</strong><small>{brand.headline || brand.category}</small></div></header>
    {brand.codes.length > 0 && <ul>{brand.codes.map(item => <li key={item.code}><div><CodeButton code={item.code} /><span>{item.saving}</span></div>{item.tested && <small>{item.tested}</small>}</li>)}</ul>}
    {brand.codes.length === 0 && brand.savings.length > 0 && <ul>{brand.savings.map(saving => <li key={saving}><small>{saving}</small></li>)}</ul>}
    <Link href={brand.href} prefetch={false} onClick={onOpen}>{brand.moreCodes ? `See ${brand.moreCodes} more codes and terms` : "Terms, renewal and how to use it"} <ArrowRight size={14} aria-hidden="true" /></Link>
  </article>;
}

export function ChatWindow({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [draft, setDraft] = useState(""), [waiting, setWaiting] = useState(false);
  const log = useRef<HTMLDivElement>(null), input = useRef<HTMLInputElement>(null), next = useRef(1), active = useRef<AbortController | null>(null);

  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  useEffect(() => () => active.current?.abort(), []);
  // Show the start of a new answer, not the end of a long list of cards.
  useEffect(() => {
    const box = log.current, last = box?.querySelector<HTMLElement>("[data-last]");
    if (box && last) box.scrollTo({ top: last.dataset.role === "assistant" ? Math.max(0, last.offsetTop - 70) : box.scrollHeight });
  }, [messages, waiting]);

  async function ask(question: string) {
    const content = question.trim().slice(0, MAX_MESSAGE);
    if (!content || waiting) return;
    const past = messages.filter(item => item.id && !item.failed);
    setMessages(current => [...current, { id: next.current++, role: "user", content }]); setDraft(""); setWaiting(true);
    const controller = active.current = new AbortController(), timer = setTimeout(() => controller.abort("timeout"), 12_000);
    let message: Message;
    try {
      const response = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, signal: controller.signal,
        body: JSON.stringify({ message: content, history: past.slice(-6).map(({ role, content: words }) => ({ role, content: words.slice(0, 600) })), brands: past.findLast(item => item.answer?.brands.length)?.answer?.brands.map(brand => brand.slug) || [] }) });
      if (!response.ok) throw new Error();
      const answer = await response.json() as ChatAnswer;
      message = { id: next.current++, role: "assistant", content: answer.reply, answer };
    } catch {
      if (controller.signal.aborted && controller.signal.reason !== "timeout") return;
      message = { id: next.current++, role: "assistant", failed: true, content: "Sorry, I couldn't answer just now. Please try again, or browse all codes below.",
        answer: { reply: "", brands: [], links: [{ label: "All coupon codes", href: "/coupon-codes" }], suggestions: [content.slice(0, 60)] } };
    } finally { clearTimeout(timer); }
    if (active.current !== controller) return;
    setMessages(current => [...current, message]); setWaiting(false); input.current?.focus();
  }
  function restart() { active.current?.abort(); active.current = null; setWaiting(false); setMessages([WELCOME]); setDraft(""); input.current?.focus(); }

  return <section id="chat-window" className="chat-window" role="dialog" aria-label="SaaSFolio assistant" onKeyDown={event => { if (event.key === "Escape") { event.stopPropagation(); onClose(); } }}>
    <header className="chat-head">
      <span className="chat-mark" aria-hidden="true"><Sparkles size={17} /></span>
      <div><h2>SaaSFolio assistant</h2><p>AI helper for discount codes</p></div>
      <button type="button" onClick={restart} aria-label="Start a new chat"><RotateCcw size={17} aria-hidden="true" /></button>
      <button type="button" onClick={onClose} aria-label="Close the assistant"><X size={19} aria-hidden="true" /></button>
    </header>
    <div ref={log} className="chat-log" role="log" aria-live="polite" aria-busy={waiting} data-lenis-prevent="">
      {messages.map((item, index) => <div key={item.id} className={`chat-turn chat-${item.role}`} data-role={item.role} data-last={index === messages.length - 1 ? "" : undefined}>
        <p className="chat-bubble">{item.content}</p>
        {item.answer && <>
          {item.answer.brands.map(brand => <BrandCard key={brand.slug} brand={brand} onOpen={() => { if (matchMedia("(max-width: 640px)").matches) onClose(); }} />)}
          {item.answer.links.length > 0 && <div className="chat-links">{item.answer.links.map(link => <Link key={link.href} href={link.href} prefetch={false}>{link.label} <ArrowRight size={13} aria-hidden="true" /></Link>)}</div>}
          {index === messages.length - 1 && !waiting && <div className="chat-ideas">{item.answer.suggestions.map(idea => <button key={idea} type="button" onClick={() => ask(idea)}>{idea}</button>)}</div>}
        </>}
      </div>)}
      {waiting && <p className="chat-bubble chat-waiting" aria-label="Looking it up"><i /><i /><i /></p>}
    </div>
    <form className="chat-form" onSubmit={event => { event.preventDefault(); void ask(draft); }}>
      <label className="sr-only" htmlFor="chat-input">Ask about a brand or discount</label>
      <input ref={input} id="chat-input" value={draft} onChange={event => setDraft(event.target.value)} maxLength={MAX_MESSAGE} placeholder="Type a brand, such as Notion" autoComplete="off" enterKeyHint="send" />
      <button type="submit" disabled={!draft.trim() || waiting} aria-label="Send"><SendHorizontal size={18} aria-hidden="true" /></button>
    </form>
    <p className="chat-note">AI can make mistakes, so check the final price. <Link href="/privacy" prefetch={false}>Privacy</Link></p>
  </section>;
}
