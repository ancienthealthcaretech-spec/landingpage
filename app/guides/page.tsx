import type { Metadata } from "next";
import Image from "next/image";
import { DayRhythm } from "@/components/DayRhythm";
import { GuideFinder } from "@/components/GuideFinder";
import { JsonLd } from "@/components/JsonLd";
import { SeasonWheel } from "@/components/SeasonWheel";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

const habits = [
  ["Dinacharya", "Healthy daily routines that support wellbeing."],
  ["Ritucharya", "Seasonal lifestyle practices aligned with changes in nature."],
  ["Ahara & Vihara", "Mindful nutrition and healthy lifestyle habits."],
  ["Yoga & Pranayama", "Movement, breathing practices, relaxation and stress management."],
];

export const metadata: Metadata = {
  title: "Ayurveda guides from Kerala",
  description: "Plain-language Ayurveda guides from Kerala: choosing a doctor, monsoon care, postnatal care, home oil massage, sleep, food, yoga and more.",
  alternates: { canonical: "/guides/" },
};

export default function Guides() {
  return (
    <>
      <section className="title"><div className="wrap"><h1>Ayurveda guides</h1><p>Straight answers to help you choose care with confidence and look after yourself at home.</p></div></section>
      <section className="library"><div className="wrap"><GuideFinder /></div></section>
      <SeasonWheel />
      <DayRhythm />
      <section className="habits">
        <Image src="yoga-sunrise" alt="Person seated in a yoga pose on a rock by the sea at sunrise" fill sizes="(max-width: 760px) 48vw, 100vw" />
        <div className="wrap">
          <div>
            <h2>Health starts with prevention</h2>
            <dl>{habits.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
          </div>
        </div>
      </section>

      <JsonLd data={{
        "@context": "https://schema.org", "@type": "ItemList",
        itemListElement: guides.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.title, url: `${site.url}/guides/${g.slug}/` })),
      }} />
    </>
  );
}
