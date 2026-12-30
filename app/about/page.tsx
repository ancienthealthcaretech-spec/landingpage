import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Booking } from "@/components/Booking";
import { DailyPosts } from "@/components/DailyPosts";
import { Manuscript } from "@/components/Manuscript";
import { services } from "@/lib/treatments";

export const metadata: Metadata = {
  title: "About us",
  description: "Ancient Health Care brings traditional Ayurvedic knowledge and yoga together with personalised, responsible care.",
  alternates: { canonical: "/about/" },
};

const approach = [
  "Understanding individual health needs and lifestyle.",
  "Promoting balance through Ayurvedic principles.",
  "Supporting well-being through therapeutic yoga.",
  "Encouraging natural and sustainable health practices.",
  "Creating awareness about preventive healthcare.",
  "Nurturing physical, mental and emotional well-being.",
];

export default function About() {
  return (
    <>
      <section className="title">
        <div className="wrap">
          <h1>A journey towards natural healing, balance and well-being</h1>
        </div>
      </section>
      <section className="origin">
        <div className="wrap">
          <div className="arch">
            <Image src="shirodhara-portrait" alt="Oil flowing from a brass vessel over the forehead during shirodhara" fill preload sizes="(max-width: 800px) 48vw, 460px" />
          </div>
          <div>
            <p className="lead">
              Ancient Health Care was born from a shared dream of a team of healthcare professionals who believe that
              true health goes beyond the absence of disease.
            </p>
            <p>
              It is about understanding the body, nurturing the mind, living in harmony with nature and discovering the
              body’s incredible potential for healing.
            </p>
            <p>
              We believe that the human body is naturally designed with remarkable abilities to maintain balance, recover
              and renew itself. Sometimes, all it needs is the right guidance, care and environment to rediscover that balance.
            </p>
            <p>
              Inspired by the timeless wisdom of Ayurveda and the holistic principles of yoga, we bring together
              traditional healing knowledge and a thoughtful approach to modern wellness.
            </p>
          </div>
        </div>
      </section>
      <section className="services">
        <div className="wrap">
          <h2>What we do</h2>
          {services.map((s) => (
            <Link key={s.title} href={s.href}>
              <span className="pill"><Image src={s.image} alt={s.alt} fill sizes="(max-width: 800px) 48vw, 360px" /></span>
              <h3>{s.title}</h3>
              <p>{s.items.join(" · ")}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="approach">
        <div className="wrap">
          <div>
            <h2>Our philosophy</h2>
            <p>
              We believe in the healing connection between body, mind and nature. Rather than looking at symptoms alone,
              we believe in understanding the individual as a whole.
            </p>
          </div>
          <ul>{approach.map((a) => <li key={a}>{a}</li>)}</ul>
        </div>
      </section>
      <section className="aims">
        <div className="wrap">
          <div>
            <h2>Our vision</h2>
            <p className="lead">To inspire people to reconnect with their natural potential for health and well-being.</p>
            <p>
              We envision a world where people understand their bodies better, respect the power of nature, embrace
              preventive healthcare and take an active role in their own wellness journey.
            </p>
          </div>
          <div>
            <h2>Our mission</h2>
            <p className="lead">
              To make authentic Ayurvedic knowledge and holistic wellness practices accessible through compassionate
              healthcare, personalised attention, traditional therapies and therapeutic yoga.
            </p>
            <p>We aim to create a welcoming space where every individual feels heard, understood, respected and cared for.</p>
          </div>
        </div>
      </section>
      <Manuscript />
      <section className="belief">
        <Image src="oil-therapy" alt="Warm oil being poured into a dough ring on the upper back" fill sizes="100vw" />
        <div className="wrap">
          <p>Health is not just about living longer. It is about living better, feeling better and finding balance within yourself and with nature.</p>
        </div>
      </section>
      <DailyPosts />
      <Booking />
    </>
  );
}
