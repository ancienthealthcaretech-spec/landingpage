"use client";

import { useState } from "react";
import { categories } from "@/lib/treatments";
import { TreatmentRow } from "./TreatmentRow";

export function TreatmentList() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = categories
    .map((c) => ({ ...c, items: c.title.toLowerCase().includes(q) ? c.items : c.items.filter((t) => t.name.toLowerCase().includes(q)) }))
    .filter((c) => c.items.length);
  const count = shown.reduce((n, c) => n + c.items.length, 0);

  return (
    <>
      <div className="find">
        <label htmlFor="find">Find a treatment</label>
        <input id="find" type="search" placeholder="Try kizhi, dhara or yoga" value={query} onChange={(e) => setQuery(e.target.value)} />
        <p role="status">{q ? `${count} ${count === 1 ? "match" : "matches"}` : ""}</p>
      </div>
      {!q && (
        <nav className="jump" aria-label="Treatment groups">
          {categories.map((c) => <a key={c.id} href={`#${c.id}`}>{c.title}</a>)}
        </nav>
      )}
      {count === 0 && <p className="none">Nothing on our treatment list matches “{query}”. Message us and we will tell you if we can help.</p>}
      <div className="lists">
        {shown.map((c) => (
          <section key={c.id} id={c.id}>
            <h2>{c.title}</h2>
            <ul>{c.items.map((t) => <TreatmentRow key={t.name} t={t} />)}</ul>
          </section>
        ))}
      </div>
    </>
  );
}
