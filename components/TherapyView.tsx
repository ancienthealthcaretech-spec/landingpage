import Image from "next/image";
import Link from "next/link";
import { treatmentsIn, therapies, type Therapy } from "@/lib/therapies";
import { guidesAbout } from "@/lib/guides";
import { GuideCards } from "./GuideCards";
import { Native } from "./Native";
import { TreatmentRow } from "./TreatmentRow";
import { TherapyCards } from "./TherapyCards";

export function TherapyView({ t }: { t: Therapy }) {
  const at = therapies.indexOf(t);
  const more = [1, 2, 3].map((n) => therapies[(at + n) % therapies.length]);
  const read = guidesAbout(t.slug).slice(0, 3);
  return (
    <>
      <section className="therapy">
        <div className="wrap">
          <div>
            <Link className="back" href="/therapies/">All therapies</Link>
            <Native of={t.native} />
            <h1>{t.name}</h1>
            <p className="lead">{t.summary}</p>
          </div>
          <div className="arch"><Image src={t.image} alt={t.alt} fill preload sizes="(max-width: 760px) 48vw, 520px" style={{ objectPosition: t.focus }} /></div>
        </div>
      </section>
      <section className="detail">
        <div className="wrap">
          <div>
            <h2>What it is</h2>
            <p>{t.about}</p>
            <h2>What to expect</h2>
            <ol>{t.session.map((s) => <li key={s}>{s}</li>)}</ol>
            <h2>Before you come</h2>
            <p>{t.prepare}</p>
          </div>
          <aside>
            <h2>Options</h2>
            <ul>{treatmentsIn(t).map((p) => <TreatmentRow key={p.name} t={p} />)}</ul>
            <p>Add what interests you, then send it to us as one request. The physician confirms what is suitable before any treatment.</p>
            <Link className="btn green" href="/contact/" data-lead="">Book a visit</Link>
          </aside>
        </div>
      </section>
      {read.length > 0 && <section className="more"><div className="wrap"><h2>Read before you book</h2><GuideCards list={read} /></div></section>}
      <section className="more"><div className="wrap"><h2>More therapies</h2><TherapyCards list={more} /></div></section>
    </>
  );
}
