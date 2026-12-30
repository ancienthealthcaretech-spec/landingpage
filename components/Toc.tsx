"use client";

import { useEffect, useState } from "react";

/** Links to the parts of a guide, with the one being read marked. */
export function Toc({ items }: { items: { id: string; label: string }[] }) {
  const [here, setHere] = useState(items[0]?.id);
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setHere(e.target.id)),
      { rootMargin: "-20% 0px -70% 0px" },
    );
    items.forEach(({ id }) => { const el = document.getElementById(id); if (el) seen.observe(el); });
    return () => seen.disconnect();
  }, [items]);

  return (
    <details className="toc" open>
      <summary>In this guide</summary>
      <ol>{items.map(({ id, label }) => <li key={id}><a href={`#${id}`} aria-current={id === here ? "location" : undefined}>{label}</a></li>)}</ol>
    </details>
  );
}
