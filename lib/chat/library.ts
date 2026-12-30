import { generalFaq } from "../faq";
import { guides } from "../guides";
import { doshas } from "../sanskrit";
import { results } from "../doshas-quiz";
import { seasons } from "../seasons";
import { site } from "../site";
import { therapies } from "../therapies";
import { categories, notes } from "../treatments";
import { concerns } from "./concerns";
import { research } from "./research";

/** One thing the assistant can explain. Everything it says comes from this library, so it cannot make things up. */
export type Entry = {
  title: string; text: string[]; list?: string[]; ordered?: boolean;
  keys?: string; // extra words people may use, never shown
  link?: readonly [string, string]; source?: readonly [string, string];
  part?: string; // the guide this section belongs to
  first?: boolean; // shown ahead of close matches, for everyday concerns
  group?: string; // entries from one page share a group, so follow-up questions can move through it
};

const minutes = new Map(categories.flatMap((c) => c.items).map((t) => [t.name, t.minutes]));
const weight = "/ayurvedic-weight-management-programme/", mother = "/ayurvedic-postnatal-care/";

const programmes: Entry[] = [
  {
    title: "AHC Roopantara, 150-day weight management", group: weight, keys: "weight loss lose fat slim obesity overweight belly programme package roopantara diet plan",
    text: ["Roopantara is a guided 150-day journey that brings together Ayurveda, personal nutrition, lifestyle change and steady support. It begins with an assessment, and your plan changes with your progress."],
    list: ["Daily reminders and simple health tasks.", "A progress review every week.", "A fresh health assessment every month.", "Diet planning around your own food and routine.", "Therapies only when they suit you."],
    link: ["See the 150-day journey", weight],
  },
  { title: "How much weight can I lose?", group: weight, keys: "weight loss result kilos kg guarantee how fast", text: ["We do not promise a number, because results vary from person to person. The programme focuses on understanding your body and building habits you can keep."], link: ["Healthy weight habits that last", "/guides/healthy-weight-habits-that-last/"] },
  {
    title: "Sutika Care, for mother and baby", group: mother, keys: "delivery postnatal postpartum pregnancy after birth mother baby newborn sutika prasava raksha package csection cesarean caesarean",
    text: ["Sutika Care is Ayurvedic postnatal care planned around your delivery and recovery. It can include vethu kuli, gentle oil therapies, food advice, prescribed medicines where suitable, and guidance on feeding and newborn care."],
    list: ["There is no fixed schedule. It follows how you are healing.", "Nothing is applied over a wound until it has healed and your medical team agrees.", "Your baby’s checks and vaccinations continue with a paediatrician."],
    link: ["See postnatal care", mother],
  },
  { title: "Care after a C-section", group: mother, keys: "c-section csection cesarean caesarean operation surgery wound scar stitches when start massage", text: ["A consultation can look at your recovery at any stage. Abdominal massage, anything applied over the incision and heat-based procedures wait until the wound has healed and your treating medical team has approved them."], link: ["See postnatal care", mother] },
];

const centre: Entry[] = [
  { title: `About ${site.doctor.name}`, keys: "doctor dr amal bj physician vaidyan vaidya who qualification bams ryt experience registration tcmc language malayalam english international", text: [`${site.doctor.name}, ${site.doctor.qualifications}, is an Ayurvedic doctor and yoga teacher at Ancient Health Care in Neyyattinkara.${site.doctor.experience ? ` He has ${site.doctor.experience}.` : ""}${site.doctor.registration ? ` Registration: ${site.doctor.registration}.` : ""}${site.doctor.languages ? ` Consultations are available in ${site.doctor.languages}, at the centre or online.` : " You can ask for a consultation at the centre or online."}`], link: [`Meet ${site.doctor.name}`, site.doctor.path] },
  { title: "How to reach us", keys: "where location address reach direction map route bus train airport distance place situated neyyattinkara trivandrum puthanambalam 695123", text: [`We are at ${site.address.street ? `${site.address.street}, ` : ""}${site.address.town}${site.address.pin ? ` ${site.address.pin}` : ""}, about 18 km from Trivandrum city and about 22 km from the airport. Neyyattinkara has its own railway station and KSRTC buses.`, `Call ${site.phone.label} for directions before you set out.`], link: ["Plan your visit", "/ayurvedic-clinic-in-trivandrum/"] },
  { title: "Are the therapies safe for me?", keys: "safe safety risk therapy therapies treatment kizhi abhyanga shirodhara vasthi pizhichil dhara steam massage", text: ["That depends on your health, which is why a physician assesses you before any therapy. Tell us about these before you book:"], list: ["Pregnancy, or a delivery or surgery in recent months", "Heart trouble, very high blood pressure, epilepsy or fever", "Skin wounds, infection, or allergy to oils, foods or plants", "Any medicine you take"], link: ["Your first consultation", "/guides/first-ayurvedic-consultation/"] },
  { title: "Opening hours", keys: "open close closed time timing hours sunday today holiday when", text: [site.hours ? `We are open ${site.hours.label}.` : `Please call or message ${site.phone.label} to check today’s timing. It is best to book before you come.`], link: ["Contact us", "/contact/"] },
  { title: "Joining from another state or country", keys: "other state outside kerala abroad international overseas nri far travel stay accommodation hotel bangalore chennai mumbai delhi hyderabad tamil nadu india online", text: [`Both domestic and international clients can start with an online consultation${site.doctor.languages ? ` in ${site.doctor.languages}` : ""}. The doctor will tell you whether a visit makes sense. Therapies are given only at the centre and are day treatments, so you would arrange a place to stay nearby.`], link: ["Compare the programmes", "/programmes/"] },
  { title: "Parking and facilities", keys: "parking car park bike facility wheelchair lift toilet accessible", text: [`I do not have those details here. Please call ${site.phone.label} before you come, and mention any help you need, such as step-free access.`], link: ["Plan your visit", "/ayurvedic-clinic-in-trivandrum/"] },
  { title: "Our services", keys: "service offer provide do treatment list what", text: ["Everything begins with a consultation. After that, the physician may suggest one or more of these:"], list: ["Traditional therapies such as abhyanga, kizhi, shirodhara and vasthi", "Therapeutic yoga, in a group or one to one", "Skin and hair wellness", "Weight management and postnatal programmes", "Ayurvedic medicines, when prescribed"], link: ["See all treatments", "/treatments/"] },
  ...generalFaq.map(([title, text]) => ({ title, text: [text] })),
  { title: "Good to know before a treatment", keys: "rules note before treatment", text: ["A few things to know:"], list: [...notes], link: ["See all treatments", "/treatments/"] },
];

const treatments: Entry[] = therapies.flatMap((t) => {
  const group = `/therapies/${t.slug}/`, link = ["What to expect, step by step", group] as const;
  const times = t.treatments.flatMap((n) => (minutes.get(n) ? [`${n}: about ${minutes.get(n)} minutes`] : []));
  return [
    { title: t.name, group, keys: `${t.treatments.join(" ")} what is`, text: [t.about], link },
    { title: `What happens in ${t.name.toLowerCase()}`, group, keys: "session steps procedure how done during", text: ["Here is how a session usually goes:"], list: t.session, ordered: true, link },
    { title: `How to prepare for ${t.name.toLowerCase()}`, group, keys: "before prepare wear eat bring", text: [t.prepare], link },
    ...(times.length ? [{ title: `How long ${t.name.toLowerCase()} takes`, group, keys: "duration time minutes long", text: ["These are the usual session lengths. Yours may vary."], list: times, link }] : []),
  ];
});

const reading: Entry[] = guides.flatMap((g) => {
  const group = `/guides/${g.slug}/`, link = ["Read the full guide", group] as const;
  return [
    { title: g.title, group, text: [g.summary], list: g.sections.slice(0, 5).map((s) => s.heading), link },
    ...g.sections.map((s) => ({ title: s.heading, part: g.title, keys: g.title, group, text: s.text ?? [], list: s.list, ordered: s.ordered, link, source: g.sources?.[0] })),
  ];
});

const nature: Entry[] = [
  { title: "Find your dosha", group: "doshas", keys: "my dosha type prakriti quiz test which am i constitution", text: ["Ayurveda describes three doshas: vata for movement, pitta for heat and kapha for steadiness. Everyone has all three in a different mix. The quiz has eight questions and shows which way your answers lean. Only a physician can assess your constitution properly."], link: ["Take the dosha quiz", "/dosha-quiz/"] },
  ...doshas.map((d) => ({
    title: `${d.name} dosha`, group: "doshas", keys: `${d.name} dosha food diet eat type body constitution prakriti ${d.pairs.map(([a]) => a[2]).join(" ")}`,
    text: [results[d.id].text, `Tradition links it with ${d.made.toLowerCase()}. It is a way of describing people, not a diagnosis.`], list: results[d.id].tips, link: ["Take the dosha quiz", "/dosha-quiz/"] as const,
  })),
  ...seasons.map((s) => ({
    title: `${s.name}, ${s.means.toLowerCase()}`, group: "seasons", keys: `season weather climate ritucharya ${s.means} food eat ${s.name === "Varsha" ? "rain rainy monsoon karkidakam" : s.name === "Grishma" ? "summer hot heat" : /inter|Shishira/.test(s.means + s.name) ? "winter cold" : ""}`,
    text: [`${s.when}. Classical texts suggest these habits for the season:`], list: [s.eat, s.live], link: ["Turn the wheel of six seasons", "/guides/"] as const,
    source: ["Review of ritucharya, PMC3361919", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3361919"] as const,
  })),
];

export const library: Entry[] = [...centre, ...programmes, ...concerns.map((c) => ({ ...c, first: true })), ...treatments, ...research, ...nature, ...reading];
