"use client";

import Link from "next/link";
import { useState } from "react";
import { needs, ways } from "@/lib/finder";

export function CareFinder() {
  const [n, setN] = useState<number | null>(null);
  const [w, setW] = useState<number | null>(null);
  const need = n === null ? null : needs[n];
  const way = w === null ? null : ways[w];

  return (
    <section className="finder" id="start">
      <div className="wrap">
        <div>
          <h2>What would you like help with?</h2>
          <p>Two taps, and we will suggest a first step.</p>
          <p className="alarm"><b>Is it an emergency?</b> Chest pain, trouble breathing, sudden weakness or heavy bleeding needs a hospital straight away.</p>
        </div>
        <div>
          <fieldset>
            <legend>1. Choose the closest match</legend>
            {needs.map((x, i) => <button key={x.id} type="button" aria-pressed={i === n} onClick={() => setN(i)}>{x.label}</button>)}
          </fieldset>
          {need && <fieldset>
            <legend>2. How would you like to begin?</legend>
            {ways.map((x, i) => <button key={x.id} type="button" aria-pressed={i === w} onClick={() => setW(i)}>{x.label}</button>)}
          </fieldset>}
          <div aria-live="polite">
            {need && way && (
              <div className="found">
                <h3>Your first step</h3>
                <p>{need.say} {way.say}</p>
                <ul>{need.links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
                <Link className="btn gold" href={way.act[1]} data-lead={way.act[2]}>{way.act[0]}</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
