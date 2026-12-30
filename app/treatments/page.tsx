import type { Metadata } from "next";
import { TreatmentList } from "@/components/TreatmentList";
import { inCity, site } from "@/lib/site";
import { notes } from "@/lib/treatments";

export const metadata: Metadata = {
  title: { absolute: `Ayurvedic treatment list${inCity} | AHC` },
  description: "Full list of consultations, yoga, abhyanga, kizhi, dhara, vasthi, facials and other Ayurvedic therapies.",
  alternates: { canonical: "/treatments/" },
};

export default function Treatments() {
  return (
    <>
      <section className="title">
        <div className="wrap">
          <h1>All treatments</h1>
          <p>Add treatments to plan your visit, then send them to us in one message.</p>
        </div>
      </section>
      <section className="menu"><div className="wrap"><TreatmentList /></div></section>
      <section className="notes">
        <div className="wrap">
          <div>
            <h2>Good to know</h2>
            <a className="btn gold" href={site.whatsappLink}>Ask us on WhatsApp</a>
          </div>
          <ul>{notes.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
      </section>
    </>
  );
}
