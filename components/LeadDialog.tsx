"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useFitPhone } from "@/lib/fit-phone";
import { programmes } from "@/lib/programmes";
import { EnquiryForm } from "./EnquiryForm";

/**
 * The pop-up booking form. Any link with `data-lead` opens it, and the value chooses the topic:
 * <a href="#book" data-lead="Online consultation">. Without JavaScript the link simply works as a link.
 */
export function LeadDialog() {
  const box = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  useFitPhone(box);
  const [lead, setLead] = useState<{ id: number; topic?: string } | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.<HTMLElement>("a[data-lead]");
      if (!link || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      setLead({ id: Date.now(), topic: link.dataset.lead || programmes.find((p) => p.href === path)?.topic });
      box.current?.showModal();
    };
    // Capture runs before Next's own link handling, which then sees that the click is taken.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [path]);
  useEffect(() => box.current?.close(), [path]);

  return (
    <dialog ref={box} className="lead-box" aria-labelledby="lead-title" onClick={(e) => e.target === e.currentTarget && box.current?.close()}>
      <div>
        <header>
          <h2 id="lead-title">Book your visit or call</h2>
          <button className="shut" onClick={() => box.current?.close()}>Close</button>
        </header>
        <p>Share your name and number, and we will arrange a time with you.</p>
        {lead && <EnquiryForm key={lead.id} topic={lead.topic} />}
      </div>
    </dialog>
  );
}
