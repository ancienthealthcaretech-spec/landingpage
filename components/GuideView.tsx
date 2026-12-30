import Image from "next/image";
import Link from "next/link";
import { minutes, nextGuides, topics, type Guide } from "@/lib/guides";
import { site } from "@/lib/site";
import { therapy } from "@/lib/therapies";
import { GuideCards } from "./GuideCards";
import { Toc } from "./Toc";

const idOf = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function GuideView({ g }: { g: Guide }) {
  const updated = new Date(`${g.updated}T00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  const share = `https://wa.me/?text=${encodeURIComponent(`${g.title}\n${site.url}/guides/${g.slug}/`)}`;
  return (
    <>
      <div className="readbar" aria-hidden />
      <article className="guide">
        <header>
          <div className="wrap">
            <Link className="back" href="/guides/">All guides</Link>
            <h1>{g.title}</h1>
            <p className="lead">{g.summary}</p>
            <p className="by">{topics[g.topic]}, {minutes(g)} min read. By {site.name}, updated <time dateTime={g.updated}>{updated}</time></p>
          </div>
        </header>
        <div className="wrap body">
          <div className="pill"><Image src={g.image} alt="" fill preload sizes="(max-width: 760px) 48vw, (max-width: 1160px) 90vw, 1120px" style={{ objectPosition: g.focus }} /></div>
          <Toc items={g.sections.map((s) => ({ id: idOf(s.heading), label: s.heading }))} />
          <div>
            {g.sections.map((s) => {
              const List = s.ordered ? "ol" : "ul";
              return (
                <section key={s.heading} id={idOf(s.heading)}>
                  <h2>{s.heading}</h2>
                  {s.text?.map((t) => <p key={t}>{t}</p>)}
                  {s.list && <List>{s.list.map((l) => <li key={l}>{l}</li>)}</List>}
                </section>
              );
            })}
            {g.sources && (
              <section className="sources">
                <h2>Sources</h2>
                <ul>{g.sources.map(([name, href]) => <li key={href}><a href={href}>{name}</a></li>)}</ul>
              </section>
            )}
            <aside>
              <h2>Talk to us</h2>
              <p>This guide is general information. For advice about your own health, speak to a physician.</p>
              <p className="acts">
                {g.see && <Link className="btn green" href={g.see[1]}>{g.see[0]}</Link>}
                <Link className={g.see ? "btn line" : "btn green"} href="/contact/" data-lead="">Book a consultation</Link>
                <a className="btn line" href={share}>Share on WhatsApp</a>
              </p>
              <p className="also">Related therapies: {g.related.map((r, i) => <span key={r}>{i > 0 && ", "}<Link href={`/therapies/${r}/`}>{therapy(r).name}</Link></span>)}</p>
            </aside>
          </div>
        </div>
      </article>
      <section className="more"><div className="wrap"><h2>Read next</h2><GuideCards list={nextGuides(g, 3)} /></div></section>
    </>
  );
}
