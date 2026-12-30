import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Booking } from "@/components/Booking";
import { Faq } from "@/components/Faq";
import { JoinFrom } from "@/components/JoinFrom";
import { Journey } from "@/components/Journey";
import { GuideCards } from "@/components/GuideCards";
import { JsonLd } from "@/components/JsonLd";
import { roopantara as programme } from "@/lib/programmes";
import { guide } from "@/lib/guides";
import { breadcrumbs, service } from "@/lib/schema";
import { site } from "@/lib/site";

// Keep the wording on weight management. Obesity is a scheduled condition under the
// Drugs and Magic Remedies Act, so the page must not offer to treat or cure it.
const description =
  "AHC Roopantara is a 150-day personalised Ayurvedic weight management programme in Trivandrum, Kerala, with diet planning and regular reviews. Start online.";

export const metadata: Metadata = {
  title: { absolute: "Ayurvedic Weight Management Programme in Kerala, 150 Days | AHC" },
  description,
  alternates: { canonical: programme.href },
};

// One photo beside the first and last group.
const photos: Record<string, [string, string]> = {
  "Every day": ["kerala-meal", "Kerala meal with red rice, vegetables and dal on a banana leaf"],
  "Made for you": ["herbs", "Ayurvedic herbs, roots and spices"],
};

const rhythm = [
  ["Every day", [
    ["Reminders and guidance", "Stay connected with your journey through daily reminders, encouragement and guidance to keep you consistent."],
    ["Daily health tasks", "Simple, achievable activities to improve food habits, physical activity, hydration, sleep and overall lifestyle."],
  ]],
  ["Every week", [
    ["Progress review", "A regular review to spot challenges, check consistency and make the adjustments your plan needs."],
  ]],
  ["Every month", [
    ["Health assessment", "A fresh assessment to evaluate progress, review health parameters and modify the programme for you."],
  ]],
  ["Made for you", [
    ["Personal health plan", "Based on your Ayurvedic assessment, medical history, lifestyle, health requirements and personal goals."],
    ["Diet planning", "Practical food recommendations that suit your health needs, preferences and everyday life."],
    ["Ayurvedic therapies", "Chosen for your constitution, clinical assessment and suitability, not from a common protocol."],
  ]],
] as const;

const faq = [
  ["Will I get the same diet chart as everyone else?", "No. Your food plan follows your own assessment, preferences and routine, and it changes as you progress."],
  ["How much weight will I lose?", "We do not promise a number. Results vary between individuals. The programme focuses on understanding your body and building healthier habits."],
  ["Why does it take 150 days?", "The programme moves through five stages, from understanding your body to sustaining new habits. Each month brings a fresh assessment and a chance to refine your plan."],
  ["Can I join if I have a medical condition or take medicines?", "Tell the physician at your initial consultation and bring your reports. Every recommendation is subject to individual medical assessment. Do not stop prescribed medicines without speaking to the doctor who prescribed them."],
  ["Are Ayurvedic therapies included for everyone?", "Therapies are selected for each person according to constitution, clinical assessment and suitability, so plans differ."],
  ["How do I start?", "Book an initial consultation by phone, WhatsApp or the form on this page. The physician assesses your health before any plan is made."],
];

export default function WeightManagement() {
  return (
    <>
      <section className="lp lp-weight">
        <div className="wrap">
          <p className="lp-name">AHC Roopantara</p>
          <h1>Ayurvedic weight management in Trivandrum, Kerala, personal to you for 150 days</h1>
          <p>One guided journey that brings together Ayurveda, personalised nutrition, lifestyle change and steady individual support.</p>
          <div className="acts">
            <a className="btn gold" href="#book" data-lead="">Book your initial consultation</a>
            <a className="btn ghost" href={site.phone.href}>Call {site.phone.label}</a>
          </div>
          <h2>Your 150-day journey</h2>
          <Journey />
        </div>
      </section>

      <section className="story">
        <div className="wrap">
          <h2>No common diet charts, no identical plans</h2>
          <div>
            <p>Every individual is different. Body constitution, metabolism, food habits, lifestyle, physical activity and health conditions all influence weight management.</p>
            <p>So we begin by understanding your body, assessing your health and identifying what you need. From that we develop a personal plan that evolves with your progress throughout the 150 days.</p>
          </div>
          <div className="pill wide"><Image src="yoga-sunrise" alt="Yoga beside the sea at sunrise" fill sizes="(max-width: 760px) 48vw, (max-width: 1240px) 92vw, 1160px" /></div>
        </div>
      </section>

      <section className="rhythm">
        <div className="wrap">
          <h2>How we support you</h2>
          {rhythm.map(([when, items]) => (
            <div key={when}>
              <div>
                <h3>{when}</h3>
                {photos[when] && <div className="pill"><Image src={photos[when][0]} alt={photos[when][1]} fill sizes="(max-width: 760px) 48vw, 380px" /></div>}
              </div>
              <dl>{items.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
            </div>
          ))}
        </div>
      </section>

      <section className="promise">
        <div className="wrap">
          <h2>Our promise</h2>
          <p>We don’t promise overnight weight loss or unrealistic transformations. We promise to understand your body, guide your choices and help you build healthier habits.</p>
          <p>Healthy transformation is not about following someone else’s plan. It’s about finding what works for your body.</p>
        </div>
      </section>

      <JoinFrom note="If you live far away, ask before you enrol which reviews and assessments can be done online." />
      <section className="more"><div className="wrap"><h2>Helpful reading</h2><GuideCards list={["healthy-weight-habits-that-last", "ayurvedic-eating-with-kerala-food", "starting-yoga-when-you-feel-stiff"].map(guide)} /></div></section>

      <Faq items={faq} title="Before you begin" />
      <Booking title="Begin your 150 days" text="Let us understand your body and plan your journey with you. Send your details and we will arrange your initial consultation." topic={programme.topic} />
      <section className="fine">
        <div className="wrap">
          <p>Programme recommendations and therapies are subject to individual medical assessment. Results vary between individuals.</p>
          <p>Related: <Link href="/therapies/ayurvedic-consultation/">Ayurvedic consultation</Link>, <Link href="/therapies/therapeutic-yoga/">therapeutic yoga</Link>, <Link href="/therapies/abhyanga/">abhyanga</Link></p>
        </div>
      </section>
      <JsonLd data={service("AHC Roopantara: 150-day personalised weight management programme", description, programme.href)} />
      <JsonLd data={breadcrumbs(["Home", "/"], ["Programmes", "/programmes/"], ["Weight management", programme.href])} />
    </>
  );
}
