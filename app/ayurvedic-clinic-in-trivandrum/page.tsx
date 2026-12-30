import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Booking } from "@/components/Booking";
import { Faq } from "@/components/Faq";
import { GuideCards } from "@/components/GuideCards";
import { JsonLd } from "@/components/JsonLd";
import { guide } from "@/lib/guides";
import { breadcrumbs } from "@/lib/schema";
import { site } from "@/lib/site";

// The one page for people searching by city. Keep it to one: near-identical pages per village count as spam with Google.
const path = "/ayurvedic-clinic-in-trivandrum/";

export const metadata: Metadata = {
  title: { absolute: "Ayurvedic clinic in Trivandrum: visit us in Neyyattinkara | AHC" },
  description: "Looking for an Ayurvedic clinic in Trivandrum? Ancient Health Care is in Neyyattinkara, about 18 km away. See how to reach us and how a visit works.",
  alternates: { canonical: path },
};

const checks = [
  "The doctor’s name and registration number are easy to find.",
  "A physician assesses you before anyone suggests a package.",
  "You are told why a treatment is suggested, and what the alternatives are.",
  "You know who will carry out the therapy.",
  "Medicines come with a proper label.",
  "Nobody promises a guaranteed cure.",
];

const visit = [
  ["Before you travel", "Book by phone or WhatsApp. Tell us your main concern and any medicines you take."],
  ["When you arrive", "The physician talks through your health and carries out an assessment. Bring recent reports and prescriptions."],
  ["If a therapy suits you", "Most sessions last between 15 and 45 minutes. Keep some time free to rest and wash before you travel home."],
  ["Afterwards", "You leave with advice on food and routine. Many follow-ups can be done online, which saves you the trip."],
];

const faq = [
  ["How far is Neyyattinkara from Trivandrum city?", "About 18 km. By train, Neyyattinkara is a short ride from Thiruvananthapuram Central. Travel time by road depends on traffic."],
  ["Is Trivandrum the same as Thiruvananthapuram?", "Yes. Thiruvananthapuram is the official name of the city, and Trivandrum is the older name that many people still use."],
  ["Can I be admitted?", "We are a wellness centre with consultations and day treatments. If you need admission or emergency care, please go to a hospital."],
  ["Can I speak to the physician before I travel?", "Yes. You can ask for an online consultation first, then decide with the physician whether a visit makes sense."],
  ["Do I need to book?", "We recommend it, so that the physician and therapist are free when you arrive."],
];

export default function ClinicInTrivandrum() {
  return (
    <>
      <section className="therapy local">
        <div className="wrap">
          <div>
            <span className="native" lang="ml">നെയ്യാറ്റിൻകര</span>
            <h1>An Ayurvedic clinic near Trivandrum city, in Neyyattinkara</h1>
            <p className="lead">See a physician, have day treatments and practise yoga, about 18 km south of the city.</p>
            <div className="acts">
              <a className="btn gold" href="#book" data-lead="">Book a visit</a>
              <a className="btn ghost" href={site.phone.href}>Call {site.phone.label}</a>
            </div>
          </div>
          <div className="arch"><Image src="shirodhara-portrait" alt="Oil flowing from a brass vessel over the forehead during shirodhara" fill preload sizes="(max-width: 760px) 48vw, 480px" /></div>
        </div>
      </section>

      <section className="focus">
        <div className="wrap">
          <h2>Getting here</h2>
          <div>
            <dl className="routes">
              <div><dt>By train</dt><dd>Neyyattinkara station is on the line between Thiruvananthapuram and Kanyakumari. Trains from Thiruvananthapuram Central take roughly 15 to 30 minutes.</dd></div>
              <div><dt>By bus</dt><dd>KSRTC buses link Neyyattinkara with the city and with Nagercoil and Kanyakumari.</dd></div>
              <div><dt>By car</dt><dd>Allow extra time in the morning and evening. Call us for directions and parking before you set out.</dd></div>
              <div><dt>From the airport</dt><dd>Thiruvananthapuram International Airport is about 22 km away.</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="visit">
        <div className="wrap">
          <h2>How a visit works</h2>
          <ol className="four">{visit.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div>
      </section>

      <section className="focus">
        <div className="wrap">
          <h2>What to check at any Ayurvedic clinic</h2>
          <div>
            <ul className="ticks">{checks.map((c) => <li key={c}>{c}</li>)}</ul>
            <p>Use this list with us too. <Link href="/guides/check-ayurvedic-doctor-registration/">How to check a doctor’s registration</Link></p>
          </div>
        </div>
      </section>

      <section className="story">
        <div className="wrap">
          <h2>What you can come for</h2>
          <div>
            <p>
              Start with an <Link href="/therapies/ayurvedic-consultation/">Ayurvedic consultation</Link>. Depending on your assessment, the physician may
              suggest therapies such as <Link href="/therapies/abhyanga/">abhyanga</Link>, <Link href="/therapies/shirodhara/">shirodhara</Link>, <Link href="/therapies/kizhi/">kizhi</Link> or <Link href="/therapies/vasthi/">vasthi</Link>.
            </p>
            <p>
              We also run a <Link href="/ayurvedic-weight-management-programme/">150-day weight management programme</Link>, <Link href="/ayurvedic-postnatal-care/">postnatal care for mothers</Link> and <Link href="/therapies/therapeutic-yoga/">therapeutic yoga</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="more"><div className="wrap"><h2>Read before you choose</h2><GuideCards list={["how-to-choose-an-ayurvedic-doctor-or-clinic", "first-ayurvedic-consultation", "are-ayurvedic-medicines-safe"].map(guide)} /></div></section>
      <Faq items={faq} title="Visiting from the city" />
      <Booking title="Plan your visit" text="Tell us where you are coming from and what you need. We will confirm a time with you directly." />
      <JsonLd data={breadcrumbs(["Home", "/"], ["Ayurvedic clinic in Trivandrum", path])} />
    </>
  );
}
