"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// The assistant and its library load only when someone opens it, so they never slow a page down.
const Chat = dynamic(() => import("./Chat").then((m) => m.Chat), { ssr: false });

export const openChat = "ahc-open-chat";

export function ChatLauncher() {
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false);
  const show = () => { setUsed(true); setOpen(true); };
  useEffect(() => {
    // On phones the button sits in the bottom bar, which lives in the header.
    addEventListener(openChat, show);
    return () => removeEventListener(openChat, show);
  }, []);
  return (
    <>
      <button className="ask" aria-haspopup="dialog" onClick={show}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 3c3 3.500 4 5.600 4 7.500a4 4 0 0 1-8 0C8 8.600 9 6.500 12 3ZM4 16h16c-1 3-4 5-8 5s-7-2-8-5Z" /></svg>
        Ask us
      </button>
      {used && <Chat open={open} onClose={() => setOpen(false)} />}
    </>
  );
}
