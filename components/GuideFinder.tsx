"use client";

import { useState } from "react";
import { guides, topics, type Topic } from "@/lib/guides";
import { GuideCards } from "./GuideCards";

const text = new Map(guides.map((g) => [g, [g.title, g.summary, topics[g.topic], ...g.sections.map((s) => s.heading)].join(" ").toLowerCase()]));

export function GuideFinder() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<Topic | null>(null);
  const [all, setAll] = useState(false);
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = guides.filter((g) => (!topic || g.topic === topic) && words.every((w) => text.get(g)!.includes(w)));

  // Everything is on the page for search engines, but only the first few show until someone asks for more.
  const short = !all && !topic && !words.length;

  return (
    <>
      <div className="find">
        <label htmlFor="find-guide">Search the guides</label>
        <input id="find-guide" type="search" placeholder="Try sleep, oil or delivery" value={query} onChange={(e) => setQuery(e.target.value)} />
        <p role="status">{shown.length} {shown.length === 1 ? "guide" : "guides"}</p>
      </div>
      <div className="picks topics" role="group" aria-label="Topic">
        <button aria-pressed={!topic} onClick={() => setTopic(null)}>All</button>
        {(Object.keys(topics) as Topic[]).map((t) => <button key={t} aria-pressed={t === topic} onClick={() => setTopic(t)}>{topics[t]}</button>)}
      </div>
      {shown.length ? <GuideCards list={shown} level="h2" show={short ? 6 : undefined} /> : (
        <p className="none">No guide matches yet. <button className="again" onClick={() => { setQuery(""); setTopic(null); }}>Show all guides</button></p>
      )}
      {short && <button className="btn line more-guides" onClick={() => setAll(true)}>Show all {guides.length} guides</button>}
    </>
  );
}
