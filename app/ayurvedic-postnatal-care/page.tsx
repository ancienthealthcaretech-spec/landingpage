import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Booking } from "@/components/Booking";
import { Faq } from "@/components/Faq";
import { GuideCards } from "@/components/GuideCards";
import { JoinFrom } from "@/components/JoinFrom";
import { JsonLd } from "@/components/JsonLd";
import { MotherAndBaby } from "@/components/MotherAndBaby";
import { sutika as programme } from "@/lib/programmes";
import { guide } from "@/lib/guides";
import { breadcrumbs, service } from "@/lib/schema";
import { site } from "@/lib/site";

const description =
  "Sutika Care is Ayurvedic postnatal care in Trivandrum, Kerala: Vethu Kuli, gentle therapies and diet after a normal delivery or C-section.";

export const metadata: Metadata = {
  title: { absolute: "Ayurvedic Postnatal Care in Trivandrum, Kerala | Sutika Care" },
  description,
  alternates: { canonical: programme.href },
};

const focus = [
  "Supporting physical recovery and rebuilding strength",
  "Nourishment to replenish nutritional requirements",
  "Digestive health and healthy bowel habits",
  "Relaxation and general well-being",
  "Breastfeeding and maternal nutrition",
  "Musculoskeletal discomfort from pregnancy and childcare",
  "Emotional support and adequate rest",
  "A gradual, healthy return to daily activities",
];

const therapies = [
  ["Abhyanga", "Gentle oil application or massage for relaxation and physical comfort."],
  ["Herbal bath (Vethu Kuli)", "Traditional herbal bathing with appropriately selected preparations."],
  ["Parisheka", "Gentle pouring of suitable warm herbal preparations, when indicated."],
  ["Udaraveshtana", "Traditional abdominal support, only when medically appropriate and after adequate healing."],
  ["Localised external care", "Selected applications for muscular discomfort, subject to physician assessment."],
];

const diet = [
  "Easily digestible, nourishing meals", "Adequate protein for tissue recovery", "Iron-rich, nutrient-dense foods",
  "Healthy fats in appropriate quantities", "Traditional Kerala postpartum foods", "Suitable fluids and hydration",
];

const normal = [
  "Appropriate external oil applications", "Gentle relaxation therapies", "Traditional herbal bathing practices",
  "Nutritional support and dietary guidance", "Pelvic and general recovery guidance", "Breastfeeding and newborn care support",
];

const csection = [
  "Surgical wound healing and infection precautions", "Nutritional support for tissue recovery",
  "Comfortable positioning and gentle mobility guidance", "External therapies kept away from the surgical wound",
  "Breastfeeding support and posture guidance", "Gradual return to activity after medical clearance",
];

const baby = [
  "Breastfeeding education and positioning", "Maternal nutrition during lactation", "Newborn hygiene and routine care",
  "Safe sleeping", "General feeding and well-being", "Recognising concerns that need a paediatrician",
];

const considered = [
  "Type of delivery, normal or C-section", "Days or weeks since delivery", "Physical condition and recovery",
  "Individual constitution (prakriti)", "Nutritional and digestive needs", "Breastfeeding status", "Medical conditions and current medicines",
];

// From WHO postnatal care recommendations (ncbi.nlm.nih.gov/books/NBK190090).
const urgent = [
  ["Mother", ["Sudden, heavy or increasing bleeding", "Faintness, dizziness or a racing heartbeat", "Fever, shivering, tummy pain or foul-smelling discharge", "Severe headache, blurred vision or a fit", "Chest pain, breathlessness or a painful, swollen calf", "Thoughts of harming yourself or your baby"]],
  ["Baby", ["Has stopped feeding well", "Fast or difficult breathing", "Fever, or feels unusually cold", "A fit, or very little movement", "Yellow skin in the first 24 hours, or yellow palms and soles at any age"]],
] as const;

const faq = [
  ["What is Sutika Paricharya?", "It is the Ayurvedic approach to caring for a woman after childbirth. It brings together external therapies, food, rest and, where suitable, medicines prescribed by a physician."],
  ["What is Vethu Kuli?", "Vethu Kuli, or Vethukuli, is a traditional Kerala postnatal practice associated with Prasava Raksha. It uses herbal preparations, warm-water bathing and external care. Practices differ between families and regions, so ours are selected for each mother."],
  ["When can I start after a C-section?", "Your consultation can look at your recovery at any stage. No abdominal massage, application over the incision or heat-based procedure is done until the wound has healed and your treating medical team has approved it."],
  ["Can I take Ayurvedic medicines while breastfeeding?", "Only as prescribed by the consulting physician, who first reviews your medical history, delivery details, current medication and breastfeeding status. No standard combination is given to every mother."],
  ["Is there a fixed treatment schedule?", "No. Your plan follows a detailed consultation and assessment, and depends on your delivery, recovery and medical needs."],
  ["Does this replace my baby’s doctor?", "No. Newborn medical care, vaccinations, growth monitoring and clinical assessments should continue with a qualified paediatric healthcare provider."],
];

const List = ({ items }: { items: readonly string[] }) => <ul className="ticks">{items.map((i) => <li key={i}>{i}</li>)}</ul>;

export default function PostnatalCare() {
  return (
    <>
      <section className="lp lp-mother">
        <div className="wrap">
          <div>
            <p className="lp-name">Sutika Care</p>
            <h1>Ayurvedic postnatal care for mother and baby in Trivandrum, Kerala</h1>
            <p>Honouring motherhood, restoring strength and nurturing new beginnings, after a normal delivery or a C-section.</p>
            <div className="acts">
              <a className="btn green" href="#book" data-lead="">Book a postnatal consultation</a>
              <a className="btn line" href={site.phone.href}>Call {site.phone.label}</a>
            </div>
          </div>
          <div className="arch"><Image src="newborn-feet" alt="A mother’s hands holding her newborn’s feet" fill preload sizes="(max-width: 760px) 48vw, 440px" /></div>
        </div>
      </section>

      <section className="story">
        <div className="wrap">
          <h2>Every mother deserves time, attention and proper care to recover</h2>
          <div>
            <p>Motherhood is a beautiful transformation, but childbirth also brings significant physical, nutritional and emotional changes.</p>
            <p>
              We follow Sutika Paricharya, the postnatal care described in Ayurveda, together with Kerala’s own Prasava Raksha
              tradition (<span lang="ml">പ്രസവരക്ഷ</span>). Your care combines external therapies, nourishing food, physician-prescribed
              medicines and support for you and your baby.
            </p>
          </div>
        </div>
      </section>

      <section className="focus"><div className="wrap"><h2>What postnatal care supports</h2><List items={focus} /></div></section>

      <section className="care">
        <div className="wrap">
          <h2>Our traditional approach</h2>
          <article>
            <div>
              <h3>Vethu Kuli</h3>
              <div className="pill"><Image src="herbal-bath" alt="Bronze vessel of warm water with medicinal leaves" fill sizes="(max-width: 760px) 48vw, 380px" /></div>
            </div>
            <div>
              <p>
                Vethu Kuli (<span lang="ml">വേതുകുളി</span>) is Kerala’s traditional postnatal bath, with herbal preparations, warm water and
                external care. We choose suitable preparations and bathing practices for your condition and stage of recovery.
              </p>
              <p>The aim is a comforting traditional experience that respects modern postnatal safety.</p>
            </div>
          </article>
          <article>
            <div>
              <h3>External therapies</h3>
              <div className="pill"><Image src="oils" alt="Herbal oils and warm compresses" fill sizes="(max-width: 760px) 48vw, 380px" /></div>
            </div>
            <div>
              <dl>{therapies.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
              <p>Abdominal massage, heat and pressure-based therapies are avoided over healing wounds and introduced only when appropriate.</p>
            </div>
          </article>
          <article>
            <h3>Personal diet plan</h3>
            <div>
              <p>Physician-guided food advice that considers your digestion, preferences and lactation, without unnecessary restrictions.</p>
              <List items={diet} />
            </div>
          </article>
          <article>
            <div>
              <h3>Prescribed medicines</h3>
              <div className="pill"><Image src="pharmacy" alt="Fresh herbs in a mortar and pestle" fill sizes="(max-width: 760px) 48vw, 380px" /></div>
            </div>
            <div>
              <p>
                Suitable internal medicines may be prescribed to support digestion, nourishment and general recovery. The physician decides
                the selection, dosage and duration after reviewing your history, delivery, current medication and breastfeeding status.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="delivery">
        <div className="wrap">
          <h2>Care that follows your delivery</h2>
          <div><h3>After a normal delivery</h3><p>Following an uncomplicated vaginal delivery, your programme may gradually include:</p><List items={normal} /></div>
          <div><h3>After a C-section</h3><p>A C-section is surgery, so your programme also considers:</p><List items={csection} /></div>
          <p className="guard">No abdominal massage, herbal application over the incision or heat-based procedure is done until the wound has healed and your treating medical team has approved it.</p>
        </div>
      </section>

      <section className="focus">
        <div className="wrap">
          <div><h2>Guidance for you and your newborn</h2><MotherAndBaby /></div>
          <div>
            <List items={baby} />
            <p>Newborn medical care, vaccinations, growth monitoring and clinical assessments should continue with a qualified paediatric healthcare provider.</p>
          </div>
        </div>
      </section>

      <section className="promise">
        <div className="wrap">
          <h2>Your recovery, your plan</h2>
          <p>We do not follow a fixed schedule for everyone. Your care begins with a detailed consultation that considers:</p>
          <ul className="chips">{considered.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      </section>

      <section className="urgent">
        <div className="wrap">
          <h2>Go to a hospital straight away if you notice</h2>
          {urgent.map(([who, signs]) => <div key={who}><h3>{who}</h3><List items={signs} /></div>)}
        </div>
      </section>

      <JoinFrom note="Please ask the team that looked after your delivery before you travel, especially after a C-section. An online consultation lets you stay at home with your baby." />
      <section className="more"><div className="wrap"><h2>Helpful reading</h2><GuideCards list={["first-40-days-after-delivery", "vethu-kuli-postnatal-bath", "abhyanga-at-home"].map(guide)} /></div></section>

      <Faq items={faq} title="Questions mothers ask" />
      <Booking title="Give yourself the care you deserve" text="You have spent months nurturing a new life. Tell us when you delivered and how you are feeling, and we will arrange your postnatal consultation." topic={programme.topic} />
      <section className="fine">
        <div className="wrap">
          <p>All therapies and medicines are subject to individual medical assessment.</p>
          <p>Related: <Link href="/therapies/abhyanga/">abhyanga</Link>, <Link href="/therapies/ayurvedic-consultation/">Ayurvedic consultation</Link>, <Link href="/therapies/therapeutic-yoga/">therapeutic yoga</Link></p>
        </div>
      </section>
      <JsonLd data={service("Sutika Care: Ayurvedic postnatal care for mother and baby", description, programme.href)} />
      <JsonLd data={breadcrumbs(["Home", "/"], ["Programmes", "/programmes/"], ["Postnatal care", programme.href])} />
    </>
  );
}
