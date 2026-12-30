"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { createLamp } from "@/lib/lamp";
import { doshaAt, doshas } from "@/lib/sanskrit";

/** The three doshas, shown as three ways a lamp can burn. */
export function DoshaLamp() {
  const [id, setId] = useState<(typeof doshas)[number]["id"]>("vata");
  const [hour, setHour] = useState<string | null>(null);
  const [balanced, setBalanced] = useState(false);
  const [lit, setLit] = useState(1);
  const [flat, setFlat] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const lamp = useRef<ReturnType<typeof createLamp> | null>(null);
  const mood = balanced ? "steady" : id;
  const wanted = useRef<typeof mood>(mood);
  const now = doshas.find((d) => d.id === id)!;

  useEffect(() => {
    const current = doshaAt(new Date().getHours());
    setId(current);
    setHour(current);
  }, []);

  useEffect(() => {
    // The 3D code is loaded only when the visitor gets close to the lamp.
    let gone = false;
    const near = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      try {
        const { createLamp } = await import("@/lib/lamp");
        if (gone || !host.current) return;
        lamp.current = createLamp(host.current, matchMedia("(prefers-reduced-motion: reduce)").matches, setLit);
        lamp.current.setMood(wanted.current);
      } catch {
        setFlat(true);
      }
    }, { rootMargin: "700px" });
    near.observe(host.current!);
    return () => { gone = true; near.disconnect(); lamp.current?.dispose(); lamp.current = null; };
  }, []);

  useEffect(() => { wanted.current = mood; lamp.current?.setMood(mood); }, [mood]);

  return (
    <section className={flat ? "doshas flat" : "doshas"}>
      <div className="wrap">
        <div className="stand">
          <div className="lamp" ref={host} role="img" aria-label="A brass nilavilakku, the standing oil lamp of Kerala" />
          <p>Drag to turn the lamp. Tap a wick to light it.</p>
          <button className="btn ghost" onClick={() => lamp.current?.light(lit < 5)}>{lit < 5 ? "Light all five wicks" : "Put out the lamp"}</button>
        </div>
        <div>
          <h2>Three doshas, one flame</h2>
          <div className="three" role="group" aria-label="Choose a dosha">
            {doshas.map((d) => (
              <button key={d.id} aria-pressed={d.id === id} onClick={() => { setId(d.id); setBalanced(false); }}>
                <span lang="sa">{d.sa}</span>{d.name}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <p className="lead">{balanced ? `Bring in the opposite of ${now.name}, and the flame stands steady.` : now.flame}</p>
            <dl className="made">
              <div><dt>Made of</dt><dd>{now.made}</dd></div>
              <div><dt>Its hours</dt><dd>{now.hours}{hour === id && <em>These hours, now</em>}</dd></div>
            </dl>
          </div>
          <ul className={balanced ? "pairs balanced" : "pairs"}>
            {now.pairs.map(([a, b]) => (
              <li key={a[0]}>
                {[a, b].map(([sa, iast, en]) => <span key={sa}><b lang="sa">{sa}</b><span><i lang="sa-Latn">{iast}</i> {en}</span></span>)}
              </li>
            ))}
          </ul>
          <button className="btn gold" aria-pressed={balanced} onClick={() => setBalanced(!balanced)}>{balanced ? `Back to ${now.name}` : "Bring it into balance"}</button>
          <Link className="btn ghost" href="/dosha-quiz/">Take the two-minute dosha quiz</Link>
          <p className="aside">This introduces a traditional idea and is not a diagnosis. The physician assesses your own constitution in a <Link href="/therapies/ayurvedic-consultation/">consultation</Link>.</p>
        </div>
      </div>
    </section>
  );
}
