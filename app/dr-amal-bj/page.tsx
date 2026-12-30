import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Booking } from "@/components/Booking";
import { Faq } from "@/components/Faq";
import { GuideCards } from "@/components/GuideCards";
import { JsonLd } from "@/components/JsonLd";
import { guide } from "@/lib/guides";
import { breadcrumbs, doctor as person } from "@/lib/schema";
import { inCity, site } from "@/lib/site";

// Only confirmed facts belong here. Add the registration number, photo and experience in lib/site.ts.
const { doctor } = site;

export const metadata: Metadata = {
  title: { absolute: `${doctor.name}, Ayurvedic doctor in Trivandrum, Kerala | AHC` },
  description: `Meet ${doctor.name}, ${doctor.qualifications}, Ayurvedic doctor and yoga teacher at Ancient Health Care${inCity}. Consult at the centre or online.`,
  alternates: { canonical: doctor.path },
};

const consult = [
  ["You talk first", "Your main concern, health history, medicines, sleep, food and daily routine all matter. Take the time you need."],
  ["Then an assessment", "Your constitution and present condition are considered together, along with any reports you bring."],
  ["A plan you understand", "You hear what is suggested and why, whether that is food, routine, yoga, medicine or a therapy."],
  ["Follow-up", "Your plan is reviewed as you progress, at the centre or online."],
];

const topics = [
  ["Ayurvedic consultation and prakriti assessment", "/therapies/ayurvedic-consultation/"],
  ["Therapeutic yoga", "/therapies/therapeutic-yoga/"],
  ["150-day weight management", "/ayurvedic-weight-management-programme/"],
  ["Postnatal care for mothers", "/ayurvedic-postnatal-care/"],
  ["Classical therapies and which one may suit you", "/therapies/"],
];

const faq = [
  [`How do I book a consultation with ${doctor.name}?`, `Call or message ${site.phone.label}, or use the form on this page. Mention the doctor’s name and we will confirm the appointment with you.`],
  [`Can I consult ${doctor.name} online from another state or country?`, `Yes, we welcome both domestic and international clients for online consultations${doctor.languages ? ` in ${doctor.languages}` : ""}. Therapies need a visit to the centre, and the doctor will tell you if you should be examined in person.`],
  ["What does B.A.M.S. mean?", "Bachelor of Ayurvedic Medicine and Surgery. It is India’s undergraduate degree in Ayurveda, and it takes five and a half years including the internship."],
  ["What does RYT mean?", "Registered Yoga Teacher, a credential from Yoga Alliance for teachers who have completed training of at least 200 hours at a registered school."],
  ["What should I bring?", "Recent test reports, prescriptions and a list of everything you take, including supplements. Please do not stop a prescribed medicine before you come."],
];

export default function DoctorPage() {
  return (
    <>
      <section className="therapy local">
        <div className="wrap">
          <div>
            <h1>{doctor.name}, Ayurvedic doctor in Trivandrum</h1>
            <p className="lead">An Ayurvedic doctor and yoga teacher at Ancient Health Care, Neyyattinkara{doctor.experience ? `, with ${doctor.experience}` : ""}.</p>
            <div className="acts">
              <a className="btn gold" href="#book" data-lead="">Book a consultation</a>
              <a className="btn ghost" href={site.phone.href}>Call {site.phone.label}</a>
            </div>
          </div>
          {doctor.photo
            ? <div className="arch"><Image src={doctor.photo} alt={doctor.name} fill preload sizes="(max-width: 760px) 48vw, 480px" /></div>
            : (
              <div className="arch plate">
                <img src="/logo.webp" alt="" width={327} height={480} />
                <span className="native" lang="sa">आयुर्वेदः</span>
                <b>{doctor.name}</b>
                <span>{doctor.qualifications}</span>
              </div>
            )}
        </div>
      </section>

      <section className="focus">
        <div className="wrap">
          <h2>About {doctor.name}</h2>
          <div>
            <p className="lead">
              {doctor.name} brings together two sides of one tradition: Ayurveda for understanding the body, and yoga for keeping it moving well.
            </p>
            <dl className="routes creds">
              <div><dt>B.A.M.S.</dt><dd>Bachelor of Ayurvedic Medicine and Surgery, India’s five-and-a-half-year degree in Ayurveda.</dd></div>
              <div><dt>RYT</dt><dd>Registered Yoga Teacher, a Yoga Alliance teaching credential.</dd></div>
              <div><dt>Registration number</dt><dd>{doctor.registration ?? <mark>Placeholder: council and number</mark>}</dd></div>
              {doctor.experience && <div><dt>Experience</dt><dd>{doctor.experience}</dd></div>}
              {doctor.languages && <div><dt>Languages</dt><dd>{doctor.languages}</dd></div>}
            </dl>
            <p>It is always fine to check a doctor’s details before you book. <Link href="/guides/check-ayurvedic-doctor-registration/">See how to check a registration</Link></p>
          </div>
        </div>
      </section>

      <section className="visit">
        <div className="wrap">
          <h2>What to expect in your consultation</h2>
          <ol className="four">{consult.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div>
      </section>

      <section className="focus">
        <div className="wrap">
          <h2>What you can ask about</h2>
          <ul className="linklist">{topics.map(([t, href]) => <li key={href}><Link href={href}>{t}</Link></li>)}</ul>
        </div>
      </section>

      <section className="daily">
        <div className="wrap">
          <h2>A little Ayurveda every day</h2>
          <div>
            <p>{doctor.name} shares something new on Instagram every day.</p>
            <div className="acts"><a className="btn green" href={doctor.instagram.href}>Follow {doctor.instagram.label}</a></div>
          </div>
        </div>
      </section>

      <section className="more"><div className="wrap"><h2>Read before your first visit</h2><GuideCards list={["first-ayurvedic-consultation", "check-ayurvedic-doctor-registration", "vata-pitta-kapha-explained"].map(guide)} /></div></section>
      <Faq items={faq} title="Questions about consulting" />
      <Booking title={`Consult ${doctor.name}`} text="Tell us what you need help with and whether you would like to come to the centre or talk online." />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfilePage", url: site.url + doctor.path, mainEntity: person }} />
      <JsonLd data={breadcrumbs(["Home", "/"], ["About us", "/about/"], [doctor.name, doctor.path])} />
    </>
  );
}
