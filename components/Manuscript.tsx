"use client";

import { useRef, useState } from "react";
import { inMalayalam, verses } from "@/lib/sanskrit";

/** Palm leaves on a cord. Turn a leaf for the next verse, tap a word for its meaning. */
export function Manuscript() {
  const [leaf, setLeaf] = useState(0);
  const [word, setWord] = useState<number | null>(null);
  const [malayalam, setMalayalam] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const verse = verses[leaf];
  const picked = word === null ? null : verse.words[word];

  const turn = (n: number) => { setLeaf(n); setWord(null); };
  const tilt = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !stage.current) return;
    const r = stage.current.getBoundingClientRect();
    stage.current.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`);
    stage.current.style.setProperty("--rx", `${11 - ((e.clientY - r.top) / r.height - 0.5) * 9}deg`);
  };
  const level = () => { stage.current?.style.removeProperty("--rx"); stage.current?.style.removeProperty("--ry"); };

  return (
    <section className="grantha">
      <div className="wrap">
        <h2>The answers are written on palm leaf</h2>
        <p>Kerala’s physicians copied their Sanskrit texts onto palm leaves. Tap any word to see what it means.</p>
        <div className="asks" role="group" aria-label="Choose a verse">
          {verses.map((v, n) => <button key={v.ask} aria-pressed={n === leaf} onClick={() => turn(n)}>{v.ask}</button>)}
        </div>
        <div className="leaves" ref={stage} onPointerMove={tilt} onPointerLeave={level}>
          <div>
            {verses.map((v, n) => (
              <div key={v.ask} className={n < leaf ? "leaf turned" : "leaf"} inert={n !== leaf} style={{ "--n": n - leaf, zIndex: verses.length - n } as React.CSSProperties}>
                <p lang={malayalam ? "sa-Mlym" : "sa"}>
                  {v.words.map((w, k) => (
                    <button key={w.iast} aria-pressed={n === leaf && k === word} onClick={() => setWord(k === word ? null : k)}>
                      {malayalam ? inMalayalam(w.sa) : w.sa}
                    </button>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="gloss" aria-live="polite">
          {picked ? <><b lang="sa-Latn">{picked.iast}</b><p>{picked.en}</p></> : <><p>{verse.en}</p><cite>{verse.source}</cite></>}
        </div>
        <div className="turn">
          <button className="btn ghost" onClick={() => setMalayalam(!malayalam)}>
            {malayalam ? "Show in Devanagari letters" : "Show in Malayalam letters"}
          </button>
          <button className="btn gold" onClick={() => turn((leaf + 1) % verses.length)}>Turn the leaf</button>
        </div>
      </div>
    </section>
  );
}
