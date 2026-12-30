"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { library } from "@/lib/chat/library";
import { answer, type Context, type Reply } from "@/lib/chat/reply";
import { enquiryText } from "@/lib/enquiry";
import { useFitPhone } from "@/lib/fit-phone";
import { phoneOk, privacy, saveLead } from "@/lib/leads";
import { seasonOn, seasons } from "@/lib/seasons";
import { site } from "@/lib/site";

type Turn = { you: string } | { bot: Reply };
type Step = "talk" | "name" | "phone";
type State = { turns: Turn[]; about: Context; step: Step; name: string; good: number };

const KEY = "ahc-chat";
const first: State = {
  turns: [{ bot: {
    title: "Namaskaram. How can I help?",
    text: ["I am this website’s assistant. I can explain therapies, yoga, food and seasons, or help you book. I am not a doctor."],
    next: ["Which therapy suits back pain?", "What should I eat this season?", "Care after delivery", "Book a consultation"],
  } }],
  about: {}, step: "talk", name: "", good: 0,
};
const askName: Reply = { text: ["What is your name?"] };

function saved(): State {
  try { return JSON.parse(sessionStorage.getItem(KEY) ?? "") as State; } catch { return first; }
}

export function Chat({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [s, setS] = useState<State>(saved);
  const [text, setText] = useState("");
  const box = useRef<HTMLDialogElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const path = usePathname();
  const was = useRef(path);
  useFitPhone(box);

  useEffect(() => { if (open) box.current?.showModal(); else box.current?.close(); }, [open]);
  useEffect(() => {
    // Close after following a link, but not on the first run.
    if (was.current !== path) { was.current = path; onClose(); }
  }, [path, onClose]);
  useEffect(() => {
    // Kept for this tab only, so the chat survives a change of page and is gone when the tab closes.
    try { sessionStorage.setItem(KEY, JSON.stringify(s)); } catch { /* private mode */ }
    const last = log.current?.querySelector<HTMLElement>(":scope > ol > li:last-child");
    if (open && last) log.current!.scrollTo({ top: s.turns.length < 2 ? 0 : last.offsetTop - 72, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [s, open]);

  function send(said: string) {
    const you = said.trim().slice(0, 300);
    if (!you) return;
    setText("");
    const then = next(s, you);
    setS(then);
    // On a phone, put the keyboard away so the answer can be read. Keep it while taking a name or number.
    if (then.step === "talk" && matchMedia("(pointer: coarse)").matches) (document.activeElement as HTMLElement | null)?.blur();
  }

  function next(was: State, you: string): State {
    const say = (bot: Reply, change: Partial<State> = {}): State => ({ ...was, ...change, turns: [...was.turns, { you }, { bot }].slice(-60) });
    const season = seasons[seasonOn(new Date())];
    const reply = answer(you, was.about, `${season.name}, ${season.means.toLowerCase()}`);
    if (reply.kind === "urgent") return say(reply, { step: "talk" });

    if (was.step !== "talk" && /^(cancel|no|stop|not now|later|never ?mind)\b/i.test(you)) return say({ text: ["No problem. Ask me anything else."] }, { step: "talk" });
    if (was.step === "name") {
      // A question typed here is a question, not a name.
      if (/\?|\d/.test(you) || you.split(/\s+/).length > 5) return say({ ...reply, next: ["Continue booking"] }, { step: "talk" });
      const name = you.replace(/^(my name is|i am|i'm|this is|name is)\s+/i, "").slice(0, 80);
      return say({ text: [`Thank you, ${name}. Which phone number should we call?`] }, { step: "phone", name });
    }
    if (was.step === "phone") {
      if (!phoneOk(you)) return say({ text: ["That number looks too short. Please type at least 10 digits, or type “cancel”."] });
      const topic = (library.find((e) => e.group && e.group === was.about.group) ?? was.about).title ?? "Ayurvedic consultation";
      const phone = you.replace(/[^\d+ -]/g, "").trim();
      const message = enquiryText({ name: was.name, phone, topic }, [], location.pathname);
      setTimeout(() => saveLead({ name: was.name, phone, topic, from: "chat" }));
      return say({
        title: "One last step",
        text: [`Tap the button and press send in WhatsApp, so that the centre receives your details, ${was.name}.`, `Your message says you are interested in: ${topic}.`],
        call: [["Send on WhatsApp", `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`], ["Call instead", site.phone.href]],
      }, { step: "talk" });
    }
    if (reply.kind === "book" || /^(continue booking|ask the centre)/i.test(you)) {
      return say({ ...askName, text: [privacy, askName.text[0]] }, { step: "name" });
    }
    const useful = Boolean(reply.link);
    return say(reply, useful ? { about: { title: reply.title, group: reply.group }, good: was.good + 1 } : {});
  }

  const hint = s.step === "name" ? "Type your name" : s.step === "phone" ? "Type your phone number" : "Type your question";
  return (
    <dialog ref={box} className="chat-box" aria-labelledby="chat-title" onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div>
        <header>
          <div><h2 id="chat-title">Ask AHC</h2><small>Automated help</small></div>
          {s.turns.length > 1 && <button className="shut" onClick={() => setS(first)}>Start again</button>}
          <button className="shut" onClick={onClose}>Close</button>
        </header>
        <div className="log" ref={log} tabIndex={0} role="log" aria-label="Conversation">
          <ol>
            {s.turns.map((t, i) => ("you" in t
              ? <li key={i} className="you">{t.you}</li>
              : <li key={i} className={t.bot.kind === "urgent" ? "bot urgent-reply" : "bot"}><Answer r={t.bot} last={i === s.turns.length - 1} send={send} /></li>
            ))}
          </ol>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); send(text); }}>
          <label className="unseen" htmlFor="chat-text">{hint}</label>
          <input key={s.step} id="chat-text" value={text} onChange={(e) => setText(e.target.value)} placeholder={hint} maxLength={300}
            type={s.step === "phone" ? "tel" : "text"} autoComplete={s.step === "name" ? "name" : s.step === "phone" ? "tel" : "off"} enterKeyHint="send" autoFocus={s.step !== "talk"} />
          <button className="btn green">Send</button>
        </form>
      </div>
    </dialog>
  );
}

function Answer({ r, last, send }: { r: Reply; last: boolean; send: (q: string) => void }) {
  const List = r.ordered ? "ol" : "ul";
  return (
    <>
      {r.part && <small className="part">From: {r.part}</small>}
      {r.title && <h3>{r.title}</h3>}
      {r.text.map((p) => <p key={p}>{p}</p>)}
      {r.list && r.list.length > 0 && <List>{r.list.map((l) => <li key={l}>{l}</li>)}</List>}
      {r.link && <Link className="on" href={r.link[1]}>{r.link[0]}</Link>}
      {r.source && <p className="src">Source: <a href={r.source[1]} target="_blank" rel="noopener">{r.source[0]}</a></p>}
      {r.call && <div className="acts">{r.call.map(([label, href], i) => <a key={href} className={i ? "btn line" : "btn green"} href={href} {...(href.startsWith("https") && { target: "_blank", rel: "noopener" })}>{label}</a>)}</div>}
      {last && r.next && <div className="chips-next">{r.next.map((n) => <button key={n} onClick={() => send(n)}>{n}</button>)}</div>}
    </>
  );
}
