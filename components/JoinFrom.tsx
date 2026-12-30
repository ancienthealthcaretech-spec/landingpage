"use client";

import Link from "next/link";
import { useState } from "react";
import { online } from "@/lib/enquiry";
import { site } from "@/lib/site";

const places = [
  { label: "Trivandrum district", steps: [
    ["Come and see us", "Your first consultation can be at the centre in Neyyattinkara, about 18 km from the city."],
    ["Therapies on the days you choose", "Sessions are day visits, so you go home afterwards."],
    ["Reviews at the centre or online", "Agree with the doctor which reviews need a visit."],
  ] },
  { label: "Elsewhere in Kerala", steps: [
    ["Start online", "Talk to the doctor from home, and send your reports before the call."],
    ["Group your visits", "If therapies are advised, ask us to place them on nearby days so that you travel less."],
    ["Continue from home", "Food, routine and yoga guidance can carry on between visits."],
  ] },
  { label: "Another state", steps: [
    ["Consult online before you book travel", "The doctor will tell you whether a visit makes sense for you."],
    ["Plan your stay", "Therapies are given only at the centre and are day treatments, so you would arrange a place to stay nearby. Thiruvananthapuram airport is about 22 km away, and Neyyattinkara has its own railway station."],
    ["Take your plan home", "Ask which parts you can follow at home, and how your reviews will happen."],
  ] },
];

export function JoinFrom({ note }: { note?: string }) {
  const [at, setAt] = useState(0);
  return (
    <section className="joinfrom">
      <div className="wrap">
        <div>
          <h2>Join from anywhere in India</h2>
          <p>Every programme begins with a consultation, at the centre or online. Where are you coming from?</p>
        </div>
        <div>
          <div className="picks">
            {places.map((p, i) => <button key={p.label} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{p.label}</button>)}
          </div>
          <div aria-live="polite">
            {places.map((p, i) => (
              <div key={p.label} hidden={i !== at}>
                <ol>{p.steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
              </div>
            ))}
          </div>
          {note && <p className="note">{note}</p>}
          <div className="acts">
            <a className="btn green" href="#book" data-lead={online}>Ask for an online consultation</a>
            <Link className="btn line" href={site.doctor.path}>Meet {site.doctor.name}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
