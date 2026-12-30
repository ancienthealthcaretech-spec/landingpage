import { JsonLd } from "./JsonLd";

export function Faq({ items, title = "Questions people ask us" }: { items: string[][]; title?: string }) {
  const data = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <section className="faq">
      <div className="wrap">
        <h2>{title}</h2>
        <div>{items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div>
      <JsonLd data={data} />
    </section>
  );
}
