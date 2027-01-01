"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { usePathname } from "next/navigation";
import { MessageCircle, X } from "lucide-react";
import "./chat.css";

// Few visitors open the chat, so its window loads on the first click.
const ChatWindow = dynamic(() => import("@/components/chat/ChatWindow").then(module => module.ChatWindow), {
  ssr: false, loading: () => <div className="chat-window chat-window-loading" role="status">Opening the assistant…</div>,
});

export function ChatLauncher() {
  const [open, setOpen] = useState(false), [started, setStarted] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  if (path?.startsWith("/admin")) return null;
  // On phones the button is hidden while the chat is open, so focus it after the update.
  const close = () => { flushSync(() => setOpen(false)); button.current?.focus(); };
  return <div className="chat" data-open={open}>
    {/* Stays mounted after the first opening, so closing it keeps the conversation. */}
    {started && <div hidden={!open}><ChatWindow open={open} onClose={close} /></div>}
    <button ref={button} type="button" className="chat-launcher" aria-expanded={open} aria-controls="chat-window"
      onClick={() => { setStarted(true); setOpen(value => !value); }}>
      {open ? <X size={22} aria-hidden="true" /> : <MessageCircle size={22} aria-hidden="true" />}
      <span className="chat-launcher-text">{open ? "Close" : "Ask for a code"}</span>
    </button>
  </div>;
}
