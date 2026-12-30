"use client";

import Link from "next/link";
import { useRef } from "react";
import { toggle, treatmentTime, useVisit } from "@/lib/visit";

export function VisitBar() {
  const visit = useVisit();
  const sheet = useRef<HTMLDialogElement>(null);
  const { time, untimed } = treatmentTime(visit);
  const close = () => sheet.current?.close();

  return (
    <>
      {visit.length > 0 && (
        <button className="visitbar" onClick={() => sheet.current?.showModal()}>
          <span>Your visit: {visit.length} {visit.length === 1 ? "treatment" : "treatments"}</span>
          <b>View</b>
        </button>
      )}
      <dialog ref={sheet} className="sheet" aria-labelledby="visit-title" onClick={(e) => e.target === e.currentTarget && close()}>
        <div>
          <header>
            <h2 id="visit-title">Your visit</h2>
            <button className="shut" onClick={close}>Close</button>
          </header>
          {visit.length === 0 ? <p>No treatments chosen yet.</p> : (
            <>
              <ul>
                {visit.map((t) => (
                  <li key={t.name}>
                    <span>{t.name}{t.minutes ? <small>{t.minutes} min</small> : null}</span>
                    <button aria-label={`Remove ${t.name}`} onClick={() => toggle(t.name)}>Remove</button>
                  </li>
                ))}
              </ul>
              {time && <dl><dt>Treatment time{untimed > 0 && " (timed items only)"}</dt><dd>{time}</dd></dl>}
              <p>The physician confirms what is suitable for you before any treatment, so your final plan may change.</p>
              <Link className="btn gold" href="/contact/" data-lead="" onClick={close}>Continue to booking</Link>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
