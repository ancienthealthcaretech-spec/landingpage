"use client";

import type { Treatment } from "@/lib/treatments";
import { toggle, useVisit } from "@/lib/visit";

export function TreatmentRow({ t }: { t: Treatment }) {
  const on = useVisit().some((v) => v.name === t.name);
  return (
    <li className="row">
      <span>{t.name}{t.minutes ? <small> {t.minutes === 60 ? "1 hour" : `${t.minutes} min`}</small> : null}</span>
      <button aria-pressed={on} aria-label={`${on ? "Remove" : "Add"} ${t.name} ${on ? "from" : "to"} your visit`} onClick={() => toggle(t.name)}>
        {on ? "Added" : "Add"}
      </button>
    </li>
  );
}
