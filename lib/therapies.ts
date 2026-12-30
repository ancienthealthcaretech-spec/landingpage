import type { NativeName } from "@/components/Native";
import { categories, type Treatment } from "./treatments";

// Descriptions explain what happens in a session. They make no medical claims.
// Have the physician read them before the site goes live.
export type Therapy = {
  slug: string; name: string; native?: NativeName; summary: string; about: string; session: string[]; prepare: string;
  image: string; alt: string; focus?: string; treatments: string[];
};

export const therapies: Therapy[] = [
  {
    slug: "ayurvedic-consultation", name: "Ayurvedic consultation",
    summary: "Where every plan begins: your health, habits and constitution, looked at together.",
    about: "A physician takes time to understand your health history, daily routine, food, sleep and concerns. A prakruthi assessment looks at your natural constitution, which Ayurveda uses to shape advice around you as an individual.",
    session: ["You talk through your health, routine and what you would like help with.", "The physician carries out an assessment and answers your questions.", "You leave with advice on food, lifestyle and any suitable treatments."],
    prepare: "Bring recent medical reports and a list of any medicines you take.",
    image: "herbs", alt: "Turmeric, cinnamon and other herbs on a wooden table",
    treatments: ["OP registration & first consultation", "Follow-up consultation", "Online consultation", "Prakruthi assessment", "Diet & lifestyle counselling"],
  },
  {
    slug: "abhyanga", name: "Abhyanga", native: ["अभ्यङ्ग", "sa"],
    summary: "Rhythmic massage with warm oil, for the full body or one area.",
    about: "Abhyanga is the traditional Ayurvedic oil massage. Warm oil is applied with long, steady strokes that follow the shape of the limbs and joints. You can choose the full body, half body, or a shorter session for the head, face or feet.",
    session: ["Oil suited to you is warmed before you begin.", "The therapist works through the chosen area in long, even strokes.", "You rest briefly while the oil settles."],
    prepare: "Avoid a heavy meal beforehand and wear clothes you do not mind getting a little oily.",
    image: "abhyanga", alt: "Therapist massaging a leg with long strokes",
    treatments: ["Abhyanga, full body", "Abhyanga, half body", "Abhyanga, local", "Shiro abhyanga, local", "Face massage", "Paada abhyangam", "Rejuvenation massage"],
  },
  {
    slug: "shirodhara", name: "Shirodhara", native: ["शिरोधारा", "sa"],
    summary: "A fine, unbroken stream of warm oil poured across the forehead.",
    about: "In shirodhara you lie still while warm oil flows from a hanging vessel onto the forehead in a slow, steady stream. It is one of the quietest treatments in Ayurveda. Takra dhara for the head follows the same method with medicated buttermilk.",
    session: ["You lie down with your eyes covered and a band across the brow.", "The stream moves slowly from side to side across the forehead.", "The oil is wiped away and you rest before getting up."],
    prepare: "Your hair will be oily afterwards, so keep time free to wash it.",
    image: "shirodhara-portrait", alt: "Oil flowing from a brass vessel over the forehead", focus: "50% 40%",
    treatments: ["Shirodhara, oil", "Takra dhara, head"],
  },
  {
    slug: "kizhi", name: "Kizhi", native: ["കിഴി", "ml"],
    summary: "Warm cloth bundles of leaves, powders, rice or sand, pressed along the body.",
    about: "A kizhi is a cloth bundle filled with ingredients chosen for you, then warmed and pressed or rubbed over the body. Elakizhi uses leaves, podi kizhi uses herbal powders, naranga kizhi uses lemon, njavara kizhi uses a special rice, manal kizhi uses sand and mutta kizhi uses egg.",
    session: ["The bundles are prepared and warmed.", "The therapist tests the heat, then presses and glides them over the body.", "Bundles are swapped as they cool, so the warmth stays even."],
    prepare: "Tell the therapist straight away if a bundle feels too hot, and mention any allergy to food or plants.",
    image: "kizhi", alt: "Therapist pressing a warm herbal bundle along the back",
    treatments: ["Elakizhi", "Podi kizhi, dhanyamlam", "Podi kizhi, oil", "Naranga kizhi", "Njavara kizhi", "Manal kizhi", "Manal kizhi, local", "Mutta kizhi"],
  },
  {
    slug: "pizhichil-dhara", name: "Pizhichil & body dhara", native: ["പിഴിച്ചിൽ", "ml"],
    summary: "Warm oil, buttermilk or herbal decoction poured over the whole body.",
    about: "Pizhichil combines pouring and massage: warm oil is squeezed from cloths over the body while the therapist works it in by hand. In takra dhara the liquid is medicated buttermilk, and in kashaya dhara it is a herbal decoction.",
    session: ["You lie on a treatment table made to collect the liquid.", "It is poured in a steady flow at a comfortable warmth.", "The therapist spreads it with gentle strokes, then you rest."],
    prepare: "Avoid a heavy meal beforehand and allow time to bathe afterwards.",
    image: "herbal-tea", alt: "Amber herbal decoction in a glass bowl with cinnamon and mint",
    treatments: ["Pizhichil", "Takra dhara, full body", "Kashaya dhara, full body"],
  },
  {
    slug: "vasthi", name: "Vasthi", native: ["वस्ति", "sa"],
    summary: "Warm oil held in a dough ring over the back, knee, neck, chest or head.",
    about: "For these external vasthi treatments, a ring of dough is fixed to the skin and filled with warm medicated oil. Kati vasthi is for the lower back, janu vasthi the knee, greeva vasthi the neck and uro vasthi the chest. Shiro vasthi holds oil on the head within a tall cap.",
    session: ["A dough ring is shaped and sealed over the area.", "Warm oil is poured in and refreshed as it cools.", "The oil and ring are removed and the area is wiped clean."],
    prepare: "You will need to keep still for about half an hour, so tell us if lying in one position is difficult.",
    image: "kati-vasthi", alt: "Dough ring being shaped on the lower back",
    treatments: ["Kati vasthi", "Janu vasthi", "Greeva vasthi", "Uro vasthi", "Shiro vasthi"],
  },
  {
    slug: "head-therapies", name: "Nasyam & head therapies", native: ["नस्य", "sa"],
    summary: "Focused treatments for the head, from nasal drops to herbal packs.",
    about: "Nasyam places medicated drops in the nostrils after gentle warmth and massage of the face. Thala pothichil covers the scalp with a herbal paste wrapped in leaf. Pichu rests a cotton pad soaked in warm oil on the area being treated.",
    session: ["The physician confirms which treatment suits you.", "The face, scalp or treatment area is prepared.", "The drops, pack or pad are applied while you rest."],
    prepare: "Tell us if you have a cold, fever or sinus infection, as the treatment may need to wait.",
    image: "oils", alt: "Herbal oils and dried flowers in wooden bowls",
    treatments: ["Nasyam", "Thala pothichil", "Pichu"],
  },
  {
    slug: "tharpanam-eye-care", name: "Tharpanam & eye wash", native: ["तर्पण", "sa"],
    summary: "Medicated ghee held gently around the eyes, or a simple herbal wash.",
    about: "In tharpanam, a soft dough border is placed around the eyes and filled with warm medicated ghee while you lie still. Eye wash is a shorter treatment that rinses the eyes with a prepared herbal liquid.",
    session: ["The physician checks that the treatment is suitable.", "The dough border is placed and filled at a comfortable warmth.", "The ghee is removed and your eyes rest from bright light."],
    prepare: "Remove contact lenses and make-up. Tell us about any eye condition, eye surgery or eye drops.",
    image: "shirodhara", alt: "Warm liquid being poured inside a dough border around the eyes",
    treatments: ["Tharpanam", "Eye wash"],
  },
  {
    slug: "lepam-powder-steam", name: "Lepam, powder & steam", native: ["लेप", "sa"],
    summary: "Herbal paste, dry powder massage and medicated steam.",
    about: "Lepam is a herbal paste spread over a specific area. Powder massage uses dry herbal powder in brisk strokes instead of oil. The medicated steam bath surrounds the body with herb-infused steam.",
    session: ["The paste, powder or steam is prepared.", "It is applied for the time your physician advises.", "You cool down slowly and drink some water."],
    prepare: "Tell us about sensitive skin, pregnancy, blood pressure or heart conditions before steam.",
    image: "pharmacy", alt: "Mortar and pestle with fresh green leaves",
    treatments: ["Lepam", "Powder massage", "Medicated steam bath"],
  },
  {
    slug: "soft-tissue-therapy", name: "Deep tissue & soft tissue",
    summary: "Short, targeted sessions using percussion or hand-held instruments.",
    about: "These two sessions sit alongside the traditional therapies. Percussion therapy uses rapid pulses on the muscles. Instrument assisted therapy uses smooth, shaped tools to work along the soft tissue.",
    session: ["You point out where you feel tight.", "The therapist works on that area and adjusts pressure as you go.", "You finish with simple movement."],
    prepare: "Tell us about recent injuries, surgery or blood-thinning medicine.",
    image: "abhyanga", alt: "Therapist's hands working on the thigh muscles", focus: "20% 60%",
    treatments: ["Deep tissue percussion therapy", "Instrument assisted soft tissue therapy"],
  },
  {
    slug: "facials", name: "Facials",
    summary: "Herbal, fruit or vegetable facials for everyday skin care.",
    about: "Choose from three facials based on natural ingredients. Each one cleanses the skin, then uses a gentle massage and a pack made from herbs, fruit or vegetables.",
    session: ["Your skin is cleansed.", "The face is massaged with light strokes.", "The pack is applied, left to rest and rinsed away."],
    prepare: "Tell us about allergies or skin conditions so we can choose the right ingredients.",
    image: "oils", alt: "Bowls of herbal powder beside bottles of oil", focus: "80% 80%",
    treatments: ["Herbal facial", "Fruit facial", "Vegetable facial"],
  },
  {
    slug: "therapeutic-yoga", name: "Therapeutic yoga", native: ["योग", "sa"],
    summary: "Movement, breath and relaxation, in a group or one to one.",
    about: "Sessions bring together yoga postures, pranayama and relaxation. Group sessions suit people who enjoy practising with others. Individual sessions are planned around your body, mobility and pace.",
    session: ["You share any injuries, limits or goals.", "The teacher guides you through postures and breathing.", "The session closes with relaxation."],
    prepare: "Wear comfortable clothes and avoid eating just before the session.",
    image: "yoga-sunrise", alt: "Person seated in a yoga pose by the sea at sunrise", focus: "28% 50%",
    treatments: ["Group yoga session", "Individual therapeutic yoga"],
  },
];

export const therapyOf = (treatment: string) => therapies.find((t) => t.treatments.includes(treatment));

export function therapy(slug: string): Therapy {
  const found = therapies.find((t) => t.slug === slug);
  if (!found) throw new Error(`Unknown therapy: ${slug}`);
  return found;
}

const all: Treatment[] = categories.flatMap((c) => c.items);
export const treatmentsIn = (t: Therapy) => t.treatments.map((n) => {
  const found = all.find((x) => x.name === n);
  if (!found) throw new Error(`${t.name} lists an unknown treatment: ${n}`);
  return found;
});

// Fails the build if a treatment is left without a therapy page, or sits on two.
for (const x of all) {
  const pages = therapies.filter((t) => t.treatments.includes(x.name)).length;
  if (pages !== 1) throw new Error(`"${x.name}" appears on ${pages} therapy pages, expected 1`);
}
