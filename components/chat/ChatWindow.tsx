"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, Bell, Check, Copy, Maximize2, Minimize2, RotateCcw, SendHorizontal, Sparkles, Square, X } from "lucide-react";
import { BrandAvatar } from "@/components/brand/BrandAvatar";
import { CodeAlertForm } from "@/components/deals/CodeAlertForm";
import { countOwn, trackProductEvent } from "@/lib/client-analytics";
import { MAX_MESSAGE, type ChatAnswer, type ChatBrand, type ChatCompare, type ChatTurn } from "@/lib/chat/types";

type Message = ChatTurn & { id: number; answer?: ChatAnswer; failed?: boolean; question?: string };
const SAVED = "saasfolio.chat.v2", KEEP = 24;
const IDEAS = ["Best tested coupon codes", "Compare Zapier and Make", "I need newsletters and a booking tool", "Savings of 50% or more"];
const PAGE_IDEAS = ["Is there a code?", "Is yearly worth it?", "What are the alternatives?", "Is there a student discount?"];

function welcome(page?: string): Message {
  return { id: 0, role: "assistant",
    content: page ? "Hi! 👋 Ask me about the brand on this page, or about any other software."
      : "Hi! 👋 Name a brand, compare two tools, or tell me what you need. I answer from the codes and savings we have checked.",
    answer: { reply: "", brands: [], links: [], suggestions: page ? PAGE_IDEAS : IDEAS } };
}
/** The conversation lives in this tab only and ends when the tab is closed. */
function restore(): Message[] {
  try {
    const saved = JSON.parse(sessionStorage.getItem(SAVED) || "[]") as Message[];
    return Array.isArray(saved) ? saved.filter(item => item && typeof item.id === "number" && typeof item.content === "string" && (item.role === "user" || Array.isArray(item.answer?.brands))) : [];
  } catch { return []; }
}

function CodeButton({ code, slug }: { code: string; slug: string }) {
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle");
  async function copy() {
    try { await navigator.clipboard.writeText(code); setState("copied"); trackProductEvent("coupon_copy", { result: "copied" }); countOwn("code_copy", slug); }
    catch { setState("manual"); trackProductEvent("coupon_copy", { result: "manual" }); }
    setTimeout(() => setState("idle"), 2500);
  }
  return <button type="button" className="chat-code" onClick={copy} aria-label={`Copy code ${code}`}>
    <code>{code}</code>{state === "copied" ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
    <span role="status">{state === "copied" ? "Copied" : state === "manual" ? "Select and copy" : ""}</span>
  </button>;
}

function BrandCard({ brand, onOpen }: { brand: ChatBrand; onOpen: () => void }) {
  const [alert, setAlert] = useState(false);
  return <article className="chat-card">
    {brand.why && <p className="chat-why">For {brand.why}</p>}
    <header><BrandAvatar name={brand.name} slug={brand.slug} className="brand-avatar-sm" />
      <div><strong>{brand.name}</strong><small>{brand.headline || brand.category}</small></div></header>
    {brand.codes.length > 0 && <ul>{brand.codes.slice(0, 3).map(item => <li key={item.code}><div><CodeButton code={item.code} slug={brand.slug} /><span>{item.saving}</span></div>{item.tested && <small>{item.tested}</small>}</li>)}</ul>}
    {brand.codes.length === 0 && brand.savings.length > 0 && <ul>{brand.savings.map(saving => <li key={saving}><small>{saving}</small></li>)}</ul>}
    <div className="chat-actions">
      <a href={brand.buy} target="_blank" rel="sponsored nofollow noopener noreferrer" className="chat-buy">Open {brand.name} <ArrowUpRight size={14} aria-hidden="true" /></a>
      <Link href={brand.href} prefetch={false} onClick={onOpen}>Terms and renewal <ArrowRight size={13} aria-hidden="true" /></Link>
      {brand.codes.length === 0 && !alert && <button type="button" onClick={() => setAlert(true)}><Bell size={13} aria-hidden="true" /> Tell me when it has a code</button>}
    </div>
    {alert && <CodeAlertForm brand={brand.name} slug={brand.slug} />}
    {brand.partner && <small className="chat-partner">Partner: we may earn a commission, at no extra cost to you.</small>}
  </article>;
}

function CompareCard({ compare, onOpen }: { compare: ChatCompare; onOpen: () => void }) {
  return <div className="chat-compare" tabIndex={0} role="region" aria-label={`${compare.brands.map(brand => brand.name).join(" and ")} compared`}>
    <table>
      <thead><tr><th scope="col"><span className="sr-only">Saving</span></th>{compare.brands.map(brand => <th key={brand.slug} scope="col"><Link href={brand.href} prefetch={false} onClick={onOpen}>{brand.name}</Link></th>)}</tr></thead>
      <tbody>{compare.rows.map(row => <tr key={row.label}><th scope="row">{row.label}</th>{row.values.map((value, index) => <td key={compare.brands[index].slug}>{value}</td>)}</tr>)}</tbody>
    </table>
  </div>;
}

let brandNames: Promise<string[]> | undefined;
/** Loaded once, when someone first types. */
const loadBrandNames = () => brandNames ??= fetch("/chat-brands.json").then(response => response.ok ? response.json() as Promise<string[]> : Promise.reject(new Error())).catch(() => { brandNames = undefined; return []; });

export function ChatWindow({ open, onClose }: { open: boolean; onClose: () => void }) {
  const path = usePathname();
  const page = path?.match(/^\/(?:discounts|tools)\/([a-z0-9-]+)$/)?.[1];
  const [messages, setMessages] = useState<Message[]>(() => { const saved = restore(); return saved.length ? saved : [welcome(page)]; });
  const [draft, setDraft] = useState(""), [waiting, setWaiting] = useState(false), [wide, setWide] = useState(false);
  const [names, setNames] = useState<string[]>([]), [picked, setPicked] = useState(-1);
  const log = useRef<HTMLDivElement>(null), input = useRef<HTMLInputElement>(null), active = useRef<AbortController | null>(null);
  const next = useRef(Math.max(0, ...messages.map(item => item.id)) + 1);
  const lastId = messages.at(-1)?.id;
  // A fresh chat follows the page; a conversation that has started is left alone.
  const shown = messages.length === 1 && messages[0].id === 0 ? [welcome(page)] : messages;

  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  useEffect(() => () => active.current?.abort(), []);
  useEffect(() => {
    try { if (messages.length > 1) sessionStorage.setItem(SAVED, JSON.stringify(messages.slice(-KEEP))); else sessionStorage.removeItem(SAVED); } catch { /* storage can be blocked */ }
  }, [messages]);
  // Show the start of a new answer, not the end of a long list of cards.
  useEffect(() => {
    const box = log.current, last = box?.querySelector<HTMLElement>("[data-last]");
    if (box && last) box.scrollTo({ top: last.dataset.role === "assistant" ? Math.max(0, last.offsetTop - 70) : box.scrollHeight });
  }, [lastId, waiting, open]);

  const matches = useMemo(() => {
    const typed = draft.trim().toLowerCase();
    if (typed.length < 2 || typed.length > 30) return [];
    const starts = names.filter(name => name.toLowerCase().startsWith(typed)), inside = names.filter(name => !starts.includes(name) && name.toLowerCase().includes(` ${typed}`));
    return [...starts, ...inside].filter(name => name.toLowerCase() !== typed).slice(0, 4);
  }, [draft, names]);

  async function ask(question: string) {
    const content = question.trim().slice(0, MAX_MESSAGE);
    if (!content || waiting) return;
    const past = messages.filter(item => item.id && !item.failed);
    const last = past.findLast(item => item.answer?.brands.length || item.answer?.compare)?.answer;
    setMessages(current => [...current, { id: next.current++, role: "user", content }]); setDraft(""); setPicked(-1); setWaiting(true);
    const controller = active.current = new AbortController(), timer = setTimeout(() => controller.abort("timeout"), 15_000);
    const id = next.current++;
    let received = false;
    try {
      const response = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, signal: controller.signal,
        body: JSON.stringify({ message: content, page, history: past.slice(-6).map(({ role, content: words }) => ({ role, content: words.slice(0, 600) })), brands: (last?.brands.length ? last.brands : last?.compare?.brands || []).map(brand => brand.slug) }) });
      if (!response.ok || !response.body) throw new Error();
      // First line: the checked answer. Second line, when there is one: the same answer in better words.
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      let rest = "";
      const take = (line: string) => {
        if (!line.trim() || active.current !== controller) return;
        const data = JSON.parse(line) as ChatAnswer & { more?: boolean };
        if (!received) { received = true; setMessages(current => [...current, { id, role: "assistant", content: data.reply, answer: data, question: content }]); setWaiting(Boolean(data.more)); }
        else setMessages(current => current.map(item => item.id === id ? { ...item, content: data.reply } : item));
      };
      while (true) {
        const { done, value } = await reader.read();
        rest += value || "";
        const lines = rest.split("\n");
        rest = done ? "" : lines.pop() || "";
        lines.forEach(take);
        if (done) break;
      }
      if (!received) throw new Error();
    } catch {
      if (controller.signal.aborted && controller.signal.reason !== "timeout") return;
      // The checked answer already arrived, so a lost second line changes nothing.
      if (!received && active.current === controller) setMessages(current => [...current, { id, role: "assistant", failed: true, content: "Sorry, I couldn't answer just now. Please try again, or browse all codes below.",
        answer: { reply: "", brands: [], links: [{ label: "All coupon codes", href: "/coupon-codes" }], suggestions: [content.slice(0, 60)] } }]);
    } finally { clearTimeout(timer); }
    if (active.current !== controller) return;
    setWaiting(false); input.current?.focus();
  }
  function stop() { active.current?.abort(); active.current = null; setWaiting(false); input.current?.focus(); }
  function restart() { stop(); setMessages([welcome(page)]); setDraft(""); }
  const openPage = () => { if (matchMedia("(max-width: 640px)").matches) onClose(); };
  function keys(event: KeyboardEvent<HTMLInputElement>) {
    if (matches.length && (event.key === "ArrowDown" || event.key === "ArrowUp")) { event.preventDefault(); setPicked(value => (value + (event.key === "ArrowDown" ? 1 : matches.length + (value < 0 ? 1 : 0) - 1)) % matches.length); }
    else if (matches.length && event.key === "Enter" && picked >= 0 && matches[picked]) { event.preventDefault(); void ask(`${matches[picked]} code`); }
    else if (!draft && event.key === "ArrowUp") { const mine = messages.findLast(item => item.role === "user"); if (mine) { event.preventDefault(); setDraft(mine.content); } }
  }

  return <section id="chat-window" className="chat-window" data-wide={wide || undefined} role="dialog" aria-label="SaaSFolio assistant" onKeyDown={event => { if (event.key === "Escape") { event.stopPropagation(); onClose(); } }}>
    <header className="chat-head">
      <span className="chat-mark" aria-hidden="true"><Sparkles size={17} /></span>
      <div><h2>SaaSFolio assistant</h2><p>Codes and comparisons</p></div>
      <button type="button" className="chat-widen" onClick={() => setWide(value => !value)} aria-pressed={wide} aria-label={wide ? "Make the chat smaller" : "Make the chat larger"}>{wide ? <Minimize2 size={17} aria-hidden="true" /> : <Maximize2 size={17} aria-hidden="true" />}</button>
      <button type="button" onClick={restart} aria-label="Start a new chat"><RotateCcw size={17} aria-hidden="true" /></button>
      <button type="button" onClick={onClose} aria-label="Close the assistant"><X size={19} aria-hidden="true" /></button>
    </header>
    <div ref={log} className="chat-log" role="log" aria-live="polite" aria-busy={waiting} data-lenis-prevent="">
      {shown.map((item, index) => <div key={item.id} className={`chat-turn chat-${item.role}`} data-role={item.role} data-last={index === shown.length - 1 ? "" : undefined}>
        <p className="chat-bubble">{item.content}</p>
        {item.answer && <>
          {item.answer.compare && <CompareCard compare={item.answer.compare} onOpen={openPage} />}
          {item.answer.brands.map(brand => <BrandCard key={brand.slug} brand={brand} onOpen={openPage} />)}
          {item.answer.links.length > 0 && <div className="chat-links">{item.answer.links.map(link => <Link key={link.href} href={link.href} prefetch={false} onClick={openPage}>{link.label} <ArrowRight size={13} aria-hidden="true" /></Link>)}</div>}
          {index === shown.length - 1 && <div className="chat-ideas">{item.answer.suggestions.map(idea => <button key={idea} type="button" disabled={waiting} onClick={() => ask(idea)}>{idea}</button>)}</div>}
        </>}
      </div>)}
      {waiting && shown.at(-1)?.role === "user" && <p className="chat-bubble chat-waiting" aria-label="Looking it up"><i /><i /><i /></p>}
    </div>
    {matches.length > 0 && <ul id="chat-matches" className="chat-matches" role="listbox" aria-label="Matching brands">{matches.map((name, index) => <li key={name} id={`chat-match-${index}`} role="option" aria-selected={index === picked}>
      <button type="button" tabIndex={-1} onClick={() => ask(`${name} code`)}>{name}</button></li>)}</ul>}
    <form className="chat-form" onSubmit={event => { event.preventDefault(); void ask(draft); }}>
      <label className="sr-only" htmlFor="chat-input">Ask about a brand or discount</label>
      <input ref={input} id="chat-input" role="combobox" aria-expanded={matches.length > 0} aria-controls="chat-matches" aria-autocomplete="list" aria-activedescendant={picked >= 0 && matches[picked] ? `chat-match-${picked}` : undefined}
        value={draft} onChange={event => { setDraft(event.target.value); setPicked(-1); if (!names.length) void loadBrandNames().then(setNames); }} onKeyDown={keys}
        maxLength={MAX_MESSAGE} placeholder="Brand, comparison or need" autoComplete="off" enterKeyHint="send" />
      {waiting ? <button type="button" onClick={stop} aria-label="Stop"><Square size={15} aria-hidden="true" /></button>
        : <button type="submit" disabled={!draft.trim()} aria-label="Send"><SendHorizontal size={18} aria-hidden="true" /></button>}
    </form>
    <p className="chat-note">AI can make mistakes, so check the final price. <Link href="/privacy" prefetch={false} onClick={openPage}>Privacy</Link></p>
  </section>;
}
