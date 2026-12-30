"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { order, questions, results, type Dosha } from "@/lib/doshas-quiz";

export function DoshaQuiz() {
  const [picks, setPicks] = useState<(Dosha | null)[]>(() => questions.map(() => null));
  const [at, setAt] = useState(0);
  const head = useRef<HTMLHeadingElement>(null);
  const done = at === questions.length;

  // Focus follows the question, so keyboard and screen reader users stay in place.
  const go = (n: number) => { setAt(n); requestAnimationFrame(() => head.current?.focus({ preventScroll: true })); };
  const pick = (d: Dosha) => { setPicks(picks.map((p, i) => (i === at ? d : p))); go(at + 1); };

  const count = (d: Dosha) => picks.filter((p) => p === d).length;
  const top = Math.max(...order.map(count));
  const leading = order.filter((d) => count(d) === top);

  return (
    <div className="quiz">
      <div className="beads" role="progressbar" aria-label="Questions answered" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={at}>
        {questions.map((q, i) => <i key={q.ask} className={i < at ? "past" : i === at ? "now-at" : undefined} />)}
      </div>
      {!done ? (
        <>
          <p className="step">Question {at + 1} of {questions.length}</p>
          <h2 ref={head} tabIndex={-1}>{questions[at].ask}</h2>
          <div className="picks">
            {questions[at].answers.map((a, i) => (
              <button key={a} aria-pressed={picks[at] === order[i]} onClick={() => pick(order[i])}>{a}</button>
            ))}
          </div>
          {at > 0 && <button className="again" onClick={() => go(at - 1)}>Back to the last question</button>}
        </>
      ) : (
        <>
          <p className="step">Your answers</p>
          <h2 ref={head} tabIndex={-1}>
            {leading.map((d) => results[d].name).join(" and ")}
            {leading.length === 1 && <span lang="sa">{results[leading[0]].sa}</span>}
          </h2>
          <dl className="mix">
            {order.map((d) => (
              <div key={d}>
                <dt>{results[d].name}</dt>
                <dd><i style={{ width: `${(count(d) / questions.length) * 100}%` }} /><b>{count(d)} of {questions.length}</b></dd>
              </div>
            ))}
          </dl>
          {leading.length === 3 ? <p>Your answers are spread evenly across all three doshas.</p> : leading.map((d) => (
            <div key={d} className="leans">
              <p><b>{results[d].lead}</b> {results[d].text}</p>
              <ul className="ticks">{results[d].tips.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          ))}
          <p className="hint">This is a light reflection based on tradition, not a diagnosis or a prakruthi assessment. Only a physician can do that. Your answers stay on this page and are not sent to us.</p>
          <div className="acts">
            <Link className="btn green" href="/contact/" data-lead="">Book a prakruthi assessment</Link>
            <button className="btn line" onClick={() => { setPicks(questions.map(() => null)); go(0); }}>Start again</button>
          </div>
        </>
      )}
    </div>
  );
}
