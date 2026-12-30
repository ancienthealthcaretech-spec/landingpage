import type { Metadata } from "next";
import Link from "next/link";
import { Booking } from "@/components/Booking";
import { Faq } from "@/components/Faq";
import { GuideCards } from "@/components/GuideCards";
import { JoinFrom } from "@/components/JoinFrom";
import { JsonLd } from "@/components/JsonLd";
import { ProgrammePanels } from "@/components/ProgrammePanels";
import { guide } from "@/lib/guides";
import { programmes, roopantara, sutika } from "@/lib/programmes";
import { breadcrumbs, service } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Ayurvedic packages in Kerala: weight and postnatal care | AHC" },
  description: "Compare Ayurvedic packages in Trivandrum, Kerala: 150-day weight management, postnatal care and individually planned therapies. Start online from anywhere in India.",
  alternates: { canonical: "/programmes/" },
};

// Wording follows the centre's own programme text.
const compare = [
  ["Made for", "Adults who want steady support to build healthier habits", "Mothers after a normal delivery or a C-section, with guidance for the newborn"],
  ["Length", "150 days, in five stages", "No fixed schedule. It follows your delivery and recovery"],
  ["Food", "Personal diet planning that suits your everyday life", "Physician-guided food advice that considers digestion and lactation"],
  ["Therapies", "Chosen for your constitution and suitability", "Vethu Kuli, gentle oil therapies and others, when appropriate"],
  ["Support", "Daily guidance, weekly reviews and a monthly assessment", "Recovery, breastfeeding and newborn care guidance"],
  ["Begins with", "An initial consultation and health assessment", "A detailed postnatal consultation"],
];

const included = [
  ["Panchakarma", "Prescribed individually after your consultation. It is not sold as a ready-made package, because preparation, treatment and aftercare depend on you."],
  ["Therapies for a single concern", "A physician may suggest several sessions of one therapy, such as abhyanga, kizhi or vasthi."],
  ["Therapeutic yoga", "Group sessions, or individual sessions planned around how you move and feel."],
  ["Skin and hair wellness", "A consultation first, followed by care that suits your skin, hair and routine."],
];

const faq = [
  ["What is included in an Ayurvedic package at AHC?", "Each programme includes a consultation, a plan made for you and regular guidance. Therapies and medicines are added only when the physician finds them suitable. Ask for the details in writing before you begin."],
  ["How much do the packages cost?", "Your plan depends on your assessment, so we discuss fees with you directly. Call or message us before you decide."],
  ["Can I join from outside Kerala?", "You can start with an online consultation from any state in India. Therapies are given only at the centre in Neyyattinkara, Thiruvananthapuram."],
  ["How many days should I stay for Ayurvedic treatment in Kerala?", "It depends on what the physician recommends, so please consult before you book tickets. One session usually takes 15 to 60 minutes, and a course of therapy takes several visits."],
  ["Do you provide accommodation?", "Our therapies are day treatments. If you are travelling from far away, plan to stay nearby and talk to us before you book."],
  ["Which programme is right for me?", "Tell us your main concern. If neither programme fits, the physician can plan individual consultations and therapies instead."],
];

export default function Programmes() {
  return (
    <>
      <section className="title">
        <div className="wrap">
          <h1>Ayurvedic packages and programmes in Kerala</h1>
          <p>Planned around you by a physician, and reviewed as you go.</p>
        </div>
      </section>
      <section className="more"><div className="wrap"><ProgrammePanels level="h2" first /></div></section>

      <section className="compare">
        <div className="wrap">
          <h2>Compare the two programmes</h2>
          <table>
            <thead><tr><td /><th scope="col">{roopantara.name}</th><th scope="col">{sutika.name}</th></tr></thead>
            <tbody>
              {compare.map(([row, a, b]) => (
                <tr key={row}><th scope="row">{row}</th><td data-for={roopantara.name}>{a}</td><td data-for={sutika.name}>{b}</td></tr>
              ))}
            </tbody>
          </table>
          <div className="acts">{programmes.map((p) => <Link key={p.href} className="btn line" href={p.href}>{p.name} in detail</Link>)}</div>
        </div>
      </section>

      <section className="care">
        <div className="wrap">
          <h2>Need something else?</h2>
          <dl>{included.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
          <p>
            Read about <Link href="/guides/what-is-panchakarma/">Panchakarma</Link>, see <Link href="/therapies/">our therapies</Link>, or <Link href="/treatments/">choose
            treatments and send us the list</Link>.
          </p>
        </div>
      </section>

      <JoinFrom />
      <section className="more"><div className="wrap"><h2>Read before you choose a package</h2><GuideCards list={["before-and-after-ayurvedic-treatment", "how-to-choose-an-ayurvedic-doctor-or-clinic", "are-ayurvedic-medicines-safe"].map(guide)} /></div></section>
      <Faq items={faq} title="Questions about packages" />
      <Booking title="Ask about a programme" text="Tell us where you live and what you need. We will help you choose a first step." topic="Not sure yet" />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: programmes.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: service(`${p.name}: ${p.title}`, p.summary, p.href, true) })) }} />
      <JsonLd data={breadcrumbs(["Home", "/"], ["Programmes", "/programmes/"])} />
    </>
  );
}
