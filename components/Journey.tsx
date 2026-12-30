"use client";

import { useState } from "react";
import { Mala } from "./Mala";

const months = [
  ["Month 1", "Understand & prepare", "Days 1 to 30", "Your consultation, health assessment and first personal plan."],
  ["Month 2", "Adapt & activate", "Days 31 to 60", "Daily tasks and weekly reviews help new habits settle into your routine."],
  ["Month 3", "Build & strengthen", "Days 61 to 90", "Your plan is refined around your progress as those habits grow stronger."],
  ["Month 4", "Improve & maintain", "Days 91 to 120", "We look at what is working, work through what is not, and keep you steady."],
  ["Final 30 days", "Sustain & transform", "Days 121 to 150", "The focus turns to habits you can carry on with after the programme ends."],
];

export function Journey() {
  const [m, setM] = useState(0);
  const [, title, days, text] = months[m];
  return (
    <div className="journey">
      <div className="string">
        <Mala month={m} />
        <div aria-live="polite">
          <h3>{title}</h3>
          <b>{days}</b>
          <p>{text}</p>
        </div>
      </div>
      <div className="times" role="group" aria-label="Stage of the programme">
        {months.map(([label], i) => <button key={label} aria-pressed={i === m} onClick={() => setM(i)}>{label}</button>)}
      </div>
    </div>
  );
}
