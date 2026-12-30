import type { Metadata } from "next";
import Link from "next/link";
import { Arcade } from "@/components/Arcade";
import { Booking } from "@/components/Booking";
import { CareFinder } from "@/components/CareFinder";
import { DailyPosts } from "@/components/DailyPosts";
import { DoshaLamp } from "@/components/DoshaLamp";
import { Faq } from "@/components/Faq";
import { ProgrammePanels } from "@/components/ProgrammePanels";
import { TherapyCards } from "@/components/TherapyCards";
import { generalFaq } from "@/lib/faq";
import { inCity, site } from "@/lib/site";
import { therapy } from "@/lib/therapies";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// The order answers a new visitor's questions one at a time: what is this place, what do I need,
// what happens next, what do you offer, who will I see, and how do I book. Each section has one clear next step.
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>Rediscover the natural way to health</h1>
          <p>An Ayurvedic clinic and yoga centre{inCity}, where a physician gets to know you before any treatment begins.</p>
          <div className="acts">
            <Link className="btn gold" href="/contact/" data-lead="">Book a consultation</Link>
            <a className="btn ghost" href="#start">Find what suits you</a>
          </div>
        </div>
        <Arcade />
      </section>

      <section className="facts">
        <ul className="wrap">
          <li>Physician consultation before every treatment</li>
          <li>Visit the centre or consult online</li>
          <li><Link href="/ayurvedic-clinic-in-trivandrum/">{site.address.town}, about 18 km from Trivandrum city</Link></li>
        </ul>
      </section>

      <CareFinder />

      <section className="visit">
        <div className="wrap">
          <h2>What happens next</h2>
          <ol>
            <li><h3>Send your name and number</h3><p>It takes less than a minute. We reply to arrange a time.</p></li>
            <li><h3>Meet the physician</h3><p>Talk through your health at the centre or on an online call.</p></li>
            <li><h3>Get a plan that suits you</h3><p>Every treatment follows an assessment, so what you receive fits your needs.</p></li>
          </ol>
          <Link className="btn green" href="/contact/" data-lead="">Book a consultation</Link>
        </div>
      </section>

      <section className="more programmes">
        <div className="wrap">
          <h2>Want longer support? Two guided programmes</h2>
          <ProgrammePanels />
          <Link className="btn line" href="/programmes/">Compare the programmes</Link>
        </div>
      </section>

      <section className="more">
        <div className="wrap">
          <h2>Curious about a therapy? See what happens</h2>
          <TherapyCards list={["shirodhara", "kizhi", "vasthi"].map(therapy)} />
          <Link className="btn line" href="/therapies/">See all therapies</Link>
        </div>
      </section>

      <DailyPosts />
      <DoshaLamp />
      <Faq items={generalFaq} />
      <Booking />
    </>
  );
}
