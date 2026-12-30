// Source: the centre's treatment list. Durations are in minutes. Fees are deliberately not kept here:
// anything in this file reaches the visitor's browser.
export type Treatment = { name: string; minutes?: number };
export type Category = { id: string; title: string; items: Treatment[] };

export const categories: Category[] = [
  {
    id: "consultation-yoga",
    title: "Consultation & yoga",
    items: [
      { name: "OP registration & first consultation" },
      { name: "Follow-up consultation" },
      { name: "Online consultation" },
      { name: "Prakruthi assessment" },
      { name: "Diet & lifestyle counselling" },
      { name: "Group yoga session" },
      { name: "Individual therapeutic yoga" },
    ],
  },
  {
    id: "abhyanga-massage",
    title: "Abhyanga & massage",
    items: [
      { name: "Abhyanga, full body", minutes: 45 },
      { name: "Abhyanga, half body", minutes: 30 },
      { name: "Abhyanga, local", minutes: 15 },
      { name: "Shiro abhyanga, local", minutes: 15 },
      { name: "Face massage", minutes: 15 },
      { name: "Paada abhyangam", minutes: 15 },
      { name: "Deep tissue percussion therapy", minutes: 20 },
      { name: "Instrument assisted soft tissue therapy", minutes: 20 },
      { name: "Rejuvenation massage", minutes: 60 },
      { name: "Powder massage", minutes: 45 },
    ],
  },
  {
    id: "kizhi",
    title: "Kizhi therapies",
    items: [
      { name: "Elakizhi", minutes: 45 },
      { name: "Podi kizhi, dhanyamlam", minutes: 45 },
      { name: "Podi kizhi, oil", minutes: 45 },
      { name: "Naranga kizhi", minutes: 45 },
      { name: "Njavara kizhi", minutes: 45 },
      { name: "Manal kizhi", minutes: 30 },
      { name: "Manal kizhi, local", minutes: 15 },
      { name: "Mutta kizhi", minutes: 45 },
    ],
  },
  {
    id: "dhara",
    title: "Dhara therapies",
    items: [
      { name: "Shirodhara, oil", minutes: 45 },
      { name: "Takra dhara, head", minutes: 45 },
      { name: "Takra dhara, full body", minutes: 45 },
      { name: "Kashaya dhara, full body", minutes: 45 },
      { name: "Pizhichil", minutes: 45 },
    ],
  },
  {
    id: "vasthi",
    title: "Vasthi therapies",
    items: [
      { name: "Kati vasthi", minutes: 30 },
      { name: "Janu vasthi", minutes: 30 },
      { name: "Greeva vasthi", minutes: 30 },
      { name: "Uro vasthi", minutes: 30 },
      { name: "Shiro vasthi", minutes: 30 },
    ],
  },
  {
    id: "head-eye-steam",
    title: "Head, eye, lepam & steam",
    items: [
      { name: "Nasyam", minutes: 20 },
      { name: "Thala pothichil", minutes: 30 },
      { name: "Tharpanam", minutes: 30 },
      { name: "Eye wash", minutes: 15 },
      { name: "Lepam", minutes: 30 },
      { name: "Pichu", minutes: 30 },
      { name: "Medicated steam bath", minutes: 15 },
    ],
  },
  {
    id: "facials",
    title: "Facials",
    items: [
      { name: "Herbal facial" },
      { name: "Fruit facial" },
      { name: "Vegetable facial" },
    ],
  },
];

export const notes = [
  "All treatments are subject to prior consultation and physician assessment.",
  "Treatment duration and suitability may vary depending on individual requirements.",
  "Panchakarma programmes are individually prescribed.",
  "Advance appointment booking is recommended.",
  "Combination treatments are subject to clinical suitability.",
];

// Source: the services panel of the trifold brochure.
export const services = [
  {
    title: "Ayurvedic consultation",
    items: ["General Ayurvedic consultation", "Personalised health assessment", "Chronic health condition management", "Diet and lifestyle guidance"],
    image: "herbs", alt: "Turmeric, cinnamon, long pepper and other herbs on a wooden table",
    href: "/therapies/ayurvedic-consultation/",
  },
  {
    title: "Ayurvedic therapies",
    items: ["Abhyanga", "Kizhi therapies", "Pizhichil", "Shirodhara", "Kati, janu and greeva vasthi", "Swedana (herbal steam)", "Nasya and basti"],
    image: "kizhi", alt: "Therapist pressing a warm herbal bundle along the back",
    href: "/therapies/",
  },
  {
    title: "Yoga & wellness",
    items: ["Group yoga classes", "Individual yoga therapy", "Online yoga sessions", "Therapeutic yoga programmes", "Pranayama and relaxation", "Flexibility and mobility training"],
    image: "yoga-sunrise", alt: "Person seated in a yoga pose on a rock by the sea at sunrise",
    href: "/therapies/therapeutic-yoga/",
  },
  {
    title: "Skin & hair wellness",
    items: ["Ayurvedic skin wellness consultation", "Hair and scalp wellness guidance", "Natural beauty and lifestyle care"],
    image: "oils", alt: "Herbal oils, dried flowers and powders in wooden bowls",
    href: "/therapies/facials/",
  },
  {
    title: "Ayurvedic pharmacy",
    items: ["Ayurvedic medicines", "Traditional wellness products", "Prescribed healthcare support"],
    image: "pharmacy", alt: "White mortar and pestle with fresh green leaves",
    href: "/contact/",
  },
];
