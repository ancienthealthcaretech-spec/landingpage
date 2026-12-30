// General education. No claims of cure or of being better than others.
// Have the physician approve these before the site goes live.
import { moreGuides } from "./guides-more";

export const topics = {
  choosing: "Choosing care",
  therapies: "Therapies",
  "daily-life": "Daily life",
  seasons: "Seasons",
  "mother-baby": "Mother and baby",
} as const;
export type Topic = keyof typeof topics;

export type Guide = {
  slug: string; topic: Topic; title: string; summary: string; image: string; focus?: string; updated: string;
  sections: { heading: string; text?: string[]; list?: string[]; ordered?: boolean }[];
  sources?: [string, string][]; // name, link
  see?: [string, string]; // a page that follows on from the guide: label, link
  related: string[]; // therapy slugs
};

export const guides: Guide[] = [
  {
    slug: "how-to-choose-an-ayurvedic-doctor-or-clinic", topic: "choosing",
    title: "How to choose the best Ayurvedic doctor or clinic for you",
    summary: "What to check before you book, the questions to ask, and the promises that should make you walk away.",
    image: "herbs", updated: "2026-12-26",
    sections: [
      { heading: "Start with the doctor’s registration", text: [
        "In India, an Ayurvedic doctor normally holds a B.A.M.S. degree and is registered with a state council or the national register for Indian systems of medicine. Ask for the registration number. A genuine doctor will not mind.",
      ] },
      { heading: "Look for a consultation before any treatment", text: [
        "Good care starts with questions about your health history, medicines, sleep, food and daily routine. Be careful with any place that sells you a package before a doctor has assessed you.",
      ] },
      { heading: "Questions worth asking", list: [
        "Who will assess me, and what are their qualifications?",
        "Why do you suggest this treatment for me, and what are the alternatives?",
        "What will it cost in total, and are medicines included?",
        "Who carries out the therapy, and how are they trained?",
        "What is in the medicines, and could they interact with what I already take?",
        "What should I do if I feel unwell afterwards?",
      ] },
      { heading: "Signs to walk away", list: [
        "A promise of a guaranteed or complete cure.",
        "Advice to stop prescribed medicines without speaking to the doctor who prescribed them.",
        "Medicines with no label, ingredient list or manufacturer.",
        "Pressure to pay for a long course on the first day.",
      ] },
      { heading: "The best clinic is the one that suits you", text: [
        "Distance, language, timing and how well the doctor listens all matter, because Ayurvedic care often involves more than one visit. Read recent reviews for detail, not only the star rating, and trust how the first consultation feels.",
      ] },
    ],
    related: ["ayurvedic-consultation"],
  },
  {
    slug: "ayurvedic-hospital-clinic-or-wellness-centre", topic: "choosing",
    title: "Ayurvedic hospital, clinic or wellness centre: which do you need?",
    summary: "How the three differ, and how to decide where to go first.",
    image: "pharmacy", updated: "2026-12-26",
    sections: [
      { heading: "Ayurvedic hospital", text: ["A hospital can admit you. It suits people whose doctor recommends supervised treatment over several days, or who need nursing care during it."] },
      { heading: "Ayurvedic clinic", text: ["At a clinic you see the doctor and go home the same day. It suits a first opinion, follow-up visits and treatments that take an hour or less."] },
      { heading: "Wellness centre", text: ["A wellness centre focuses on therapies, yoga and healthy routine. Check that a qualified physician assesses you before treatment, as the word “wellness” alone does not tell you that."] },
      { heading: "Where Ancient Health Care fits", text: ["We are an Ayurveda and yoga wellness centre with physician consultations and day treatments. If you need admission or emergency care, please go to a hospital."] },
      { heading: "When to go to a hospital straight away", list: ["Chest pain or trouble breathing.", "Sudden weakness, confusion or loss of speech.", "Heavy bleeding, a serious injury or a high fever that does not settle.", "Any symptom that is severe or getting worse quickly."] },
    ],
    related: ["ayurvedic-consultation", "therapeutic-yoga"],
  },
  {
    slug: "first-ayurvedic-consultation", topic: "choosing",
    title: "Your first Ayurvedic consultation: what happens",
    summary: "What the physician asks, what to bring and what you should leave with.",
    image: "herbal-tea", updated: "2026-12-26",
    sections: [
      { heading: "What the physician will ask", text: ["Expect questions that may feel unrelated to your concern: appetite, digestion, sleep, energy, stress, work and family history. Ayurveda looks for patterns across all of these."] },
      { heading: "The assessment", text: ["The physician may check your pulse, tongue, skin and general build. A prakruthi assessment looks at your natural constitution, described through vata, pitta and kapha."] },
      { heading: "What to bring", list: ["Recent test results and prescriptions.", "Names and doses of all medicines and supplements.", "A note of allergies, surgeries and long-term conditions.", "Your main concern in one or two sentences, and when it began."] },
      { heading: "What you should leave with", list: ["A clear explanation in plain words.", "Advice on food and daily routine.", "Any suggested treatments, with the reason for each.", "A date to review how you are doing."] },
    ],
    related: ["ayurvedic-consultation"],
  },
  {
    slug: "what-is-panchakarma", topic: "therapies",
    title: "What is Panchakarma?",
    summary: "The five procedures, the preparation before them and why they need a physician.",
    image: "oils", updated: "2026-12-26",
    sections: [
      { heading: "The five procedures", text: ["Panchakarma means “five actions”. The classical texts describe a set of cleansing procedures, chosen for the individual. Most people are not advised to have all five."], list: ["Vamana, therapeutic vomiting.", "Virechana, purgation.", "Basti, medicated enema.", "Nasya, medicine given through the nose.", "Raktamokshana, bloodletting."] },
      { heading: "Preparation comes first", text: ["The main procedure follows a preparation stage, often with oil and gentle heat. Abhyanga and steam are common parts of it."] },
      { heading: "Recovery matters too", text: ["Afterwards, food and activity return to normal in steps. Leave time for this when you plan your dates."] },
      { heading: "Who should be careful", text: ["Panchakarma is not suitable for everyone. Pregnancy, frailty, heart or kidney conditions and some medicines can rule it out. It should only be done after assessment and under a physician’s supervision."] },
    ],
    related: ["head-therapies", "abhyanga", "lepam-powder-steam"],
  },
  {
    slug: "abhyanga-shirodhara-kizhi-pizhichil-compared", topic: "therapies",
    title: "Abhyanga, shirodhara, kizhi and pizhichil compared",
    summary: "Four well-known Kerala therapies side by side, so you know what each one feels like.",
    image: "kizhi", updated: "2026-12-26",
    sections: [
      { heading: "Abhyanga: warm oil and long strokes", text: ["An oil massage with steady strokes over the whole body or one area. You can expect gentle to medium pressure."] },
      { heading: "Shirodhara: stillness", text: ["A thin stream of warm oil moves across the forehead while you lie still. There is little touch or pressure."] },
      { heading: "Kizhi: warmth and pressure", text: ["Heated cloth bundles of leaves, powder, rice or sand are pressed along the body. It is the warmest of the four and can feel firm."] },
      { heading: "Pizhichil: a continuous flow", text: ["Warm oil is poured over the body while the therapist massages it in. It uses the most oil, so allow time to bathe afterwards."] },
      { heading: "Which one is right?", text: ["That depends on your health and constitution, so the physician decides with you. Tell them if you dislike heat, find it hard to lie still or are sensitive to certain oils or foods."] },
    ],
    related: ["abhyanga", "shirodhara", "kizhi", "pizhichil-dhara"],
  },
  {
    slug: "online-ayurvedic-consultation", topic: "choosing",
    title: "Online Ayurvedic consultation: when it works and when to visit",
    summary: "What can be done on a call, what cannot, and how to prepare.",
    image: "yoga-sunrise", focus: "28% 32%", updated: "2026-12-26",
    sections: [
      { heading: "What works well online", list: ["Talking through your history and concerns.", "Advice on food, sleep and daily routine.", "Follow-up after a visit.", "Deciding whether a trip to the centre is worthwhile."] },
      { heading: "What needs a visit", list: ["Any hands-on therapy.", "A physical examination.", "New, severe or fast-changing symptoms, which may need a hospital."] },
      { heading: "Prepare for the call", list: ["Find a quiet, well-lit place.", "Keep reports, prescriptions and medicine names beside you.", "Write down your three most important questions."] },
    ],
    related: ["ayurvedic-consultation", "therapeutic-yoga"],
  },
  ...moreGuides,
];

export function guide(slug: string): Guide {
  const found = guides.find((g) => g.slug === slug);
  if (!found) throw new Error(`Unknown guide: ${slug}`);
  return found;
}

/** Reading time in minutes, at 200 words a minute. */
export function minutes(g: Guide): number {
  const words = g.sections.flatMap((s) => [s.heading, ...(s.text ?? []), ...(s.list ?? [])]).join(" ").split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

/** The next guides to read: same topic first, then the rest. */
export function nextGuides(g: Guide, count: number): Guide[] {
  const at = guides.indexOf(g);
  const others = [...guides.slice(at + 1), ...guides.slice(0, at)];
  return [...others.filter((o) => o.topic === g.topic), ...others.filter((o) => o.topic !== g.topic)].slice(0, count);
}

/** Guides that mention a therapy page as related. */
export const guidesAbout = (therapy: string) => guides.filter((g) => g.related.includes(therapy));
