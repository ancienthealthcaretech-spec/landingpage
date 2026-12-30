"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { seasonOn, seasons } from "@/lib/seasons";

// One petal of the wheel, pointing up. The others are turned copies.
const petal = "M0 -62C-58 -92 -66 -150 0 -192C66 -150 58 -92 0 -62Z";

export function SeasonWheel() {
  const [i, setI] = useState(5);
  const [today, setToday] = useState<number | null>(null);
  // The page is built ahead of time, so the present season is worked out in the browser.
  useEffect(() => { const s = seasonOn(new Date()); setToday(s); setI(s); }, []);
  const now = seasons[i];

  return (
    <section className="ritu">
      <div className="wrap">
        <div className="wheel">
          <svg viewBox="-200 -200 400 400" aria-hidden>
            <g style={{ transform: `rotate(${-60 * i}deg)` }}>
              {seasons.map((s, n) => <path key={s.name} d={petal} transform={`rotate(${60 * n})`} fill={s.tone} className={n === i ? "on" : undefined} onClick={() => setI(n)} />)}
            </g>
          </svg>
          <span lang="sa">{now.sa}</span>
        </div>
        <div>
          <h2>Ritucharya, living with the seasons</h2>
          <div className="picks six" role="group" aria-label="Season">
            {seasons.map((s, n) => <button key={s.name} aria-pressed={n === i} onClick={() => setI(n)}>{s.means}</button>)}
          </div>
          <div aria-live="polite">
            <h3>{now.name}, {now.means.toLowerCase()}</h3>
            <p className="when">{now.when}{today === i && <b>Now</b>}</p>
            <dl><div><dt>Eat</dt><dd>{now.eat}</dd></div><div><dt>Live</dt><dd>{now.live}</dd></div></dl>
            {"link" in now && <Link href={now.link[0]}>{now.link[1]}</Link>}
          </div>
          <p className="hint">The six seasons come from the classical texts. Kerala’s weather does not match them exactly, so ask the physician what suits you.</p>
        </div>
      </div>
    </section>
  );
}
