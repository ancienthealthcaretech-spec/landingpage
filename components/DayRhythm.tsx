"use client";

import Link from "next/link";
import { useState } from "react";

const day = [
  { time: "Before sunrise", sa: "ब्राह्ममुहूर्त", means: "brāhma muhūrta, the hour before dawn", title: "Wake with the quiet", text: "Rise early, drink some warm water and clean the tongue before the day gets busy.", sky: ["#1b2b4b", "#c9846a"], sun: 4 },
  { time: "Early morning", sa: "अभ्यङ्ग", means: "abhyaṅga, oil massage", title: "Oil, then bathe", text: "Massage a little warm oil into the skin, leave it for a few minutes and bathe in warm water.", sky: ["#5b7fa6", "#f2c08a"], sun: 21, link: ["/therapies/abhyanga/", "About abhyanga"] },
  { time: "Morning", sa: "व्यायाम", means: "vyāyāma, exercise", title: "Move and breathe", text: "Practise yoga and pranayama on an empty stomach, then have a light, warm breakfast.", sky: ["#5fa3cf", "#dcecee"], sun: 38, link: ["/therapies/therapeutic-yoga/", "About therapeutic yoga"] },
  { time: "Midday", sa: "आहार", means: "āhāra, food", title: "Eat your main meal", text: "Have the largest meal around noon. Sit down for it, and eat without rushing.", sky: ["#3f93cf", "#cfe8f0"], sun: 52, link: ["/therapies/ayurvedic-consultation/", "Get diet guidance"] },
  { time: "Evening", sa: "सन्ध्या", means: "sandhyā, the meeting of day and night", title: "Slow down", text: "Take a gentle walk and finish a light dinner well before bed.", sky: ["#7a4b6b", "#f0a060"], sun: 82 },
  { time: "Night", sa: "निद्रा", means: "nidrā, sleep", title: "Settle into sleep", text: "Put screens away, rub a little oil into the soles of your feet and sleep at a regular hour.", sky: ["#0e1a33", "#2c4468"], sun: 97 },
] as const;

export function DayRhythm() {
  const [i, setI] = useState(2);
  const now = day[i];
  const night = i === 5;
  const angle = (now.sun / 100) * Math.PI;

  return (
    <section className="day" style={{ "--a": now.sky[0], "--b": now.sky[1] } as React.CSSProperties}>
      <div className="wrap">
        <h2>Dinacharya, a day in balance</h2>
        <div className="sky" aria-hidden>
          <svg viewBox="0 0 1200 300" preserveAspectRatio="none"><ellipse cx="600" cy="300" rx="560" ry="260" /></svg>
          <span className={night ? "orb moon" : "orb"} style={{ left: `${50 - 46.7 * Math.cos(angle)}%`, top: `${100 - 86.7 * Math.sin(angle)}%` }} />
        </div>
        <div className="now" aria-live="polite">
          <span className="native" lang="sa">{now.sa}</span>
          <small lang="sa-Latn">{now.means}</small>
          <h3>{now.title}</h3>
          <p>{now.text}</p>
          {"link" in now && <Link href={now.link[0]}>{now.link[1]}</Link>}
        </div>
        <div className="times" role="group" aria-label="Time of day">
          {day.map((d, n) => <button key={d.time} aria-pressed={n === i} onClick={() => setI(n)}>{d.time}</button>)}
        </div>
        <p className="aside">General guidance from the Ayurvedic tradition. Ask the physician what suits you.</p>
      </div>
    </section>
  );
}
