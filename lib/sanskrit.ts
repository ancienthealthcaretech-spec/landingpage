// Verses, word by word. Texts checked against published editions; verse numbers differ
// between editions, so only the chapter is given. Have the physician read the translations.
export type Word = { sa: string; iast: string; en: string };
export type Verse = { ask: string; words: Word[]; en: string; source: string };

export const verses: Verse[] = [
  {
    ask: "What is Ayurveda?",
    words: [
      { sa: "हिताहितं", iast: "hitāhitaṃ", en: "wholesome and unwholesome" },
      { sa: "सुखं", iast: "sukhaṃ", en: "happy" },
      { sa: "दुःखमायुस्तस्य", iast: "duḥkham āyus tasya", en: "and unhappy life; and, for that life," },
      { sa: "हिताहितम् ।", iast: "hitāhitam", en: "what helps it and what harms it" },
      { sa: "मानं च", iast: "mānaṃ ca", en: "and its measure" },
      { sa: "तच्च", iast: "tac ca", en: "and life itself" },
      { sa: "यत्रोक्तमायुर्वेदः", iast: "yatroktam āyurvedaḥ", en: "where these are taught: Ayurveda" },
      { sa: "स", iast: "sa", en: "that" },
      { sa: "उच्यते ॥", iast: "ucyate", en: "is called" },
    ],
    en: "The good life and the harmful, the happy and the unhappy, what helps life and what hurts it, its measure and its nature: the knowledge that teaches these is called Ayurveda.",
    source: "Charaka Samhita, Sutrasthana 1",
  },
  {
    ask: "What is health?",
    words: [
      { sa: "समदोषः", iast: "samadoṣaḥ", en: "one whose doshas are in balance" },
      { sa: "समाग्निश्च", iast: "samāgniś ca", en: "whose digestive fire is steady" },
      { sa: "समधातुमलक्रियः ।", iast: "samadhātumalakriyaḥ", en: "whose tissues and eliminations work evenly" },
      { sa: "प्रसन्नात्मेन्द्रियमनाः", iast: "prasannātmendriyamanāḥ", en: "whose self, senses and mind are at ease" },
      { sa: "स्वस्थ", iast: "svastha", en: "healthy; literally, settled in oneself" },
      { sa: "इत्यभिधीयते ॥", iast: "ity abhidhīyate", en: "is the name given" },
    ],
    en: "Balanced doshas, a steady digestive fire, a body working evenly, and a self, senses and mind at ease: such a person is called healthy.",
    source: "Sushruta Samhita, Sutrasthana 15",
  },
  {
    ask: "When should I wake?",
    words: [
      { sa: "ब्राह्मे", iast: "brāhme", en: "in the one sacred to Brahma" },
      { sa: "मुहूर्त", iast: "muhūrta", en: "the hour before dawn" },
      { sa: "उत्तिष्ठेत्", iast: "uttiṣṭhet", en: "should rise" },
      { sa: "स्वस्थो", iast: "svastho", en: "a healthy person" },
      { sa: "रक्षार्थमायुषः ।", iast: "rakṣārtham āyuṣaḥ", en: "to protect life" },
    ],
    en: "To protect life, a healthy person should rise in the quiet hour before dawn.",
    source: "Ashtanga Hridaya, Sutrasthana 2",
  },
  {
    ask: "How does balance work?",
    words: [
      { sa: "वृद्धिः", iast: "vṛddhiḥ", en: "increase" },
      { sa: "समानैः", iast: "samānaiḥ", en: "comes from things that are alike" },
      { sa: "सर्वेषां", iast: "sarveṣāṃ", en: "for everything in the body" },
      { sa: "विपरीतैर्विपर्ययः ।", iast: "viparītair viparyayaḥ", en: "and from opposites, the reverse" },
    ],
    en: "Like increases like, and opposites bring it down.",
    source: "Ashtanga Hridaya, Sutrasthana 1",
  },
];

/** Kerala's manuscripts carry Sanskrit in Malayalam letters. The two scripts share one Unicode layout. */
export const inMalayalam = (sa: string) =>
  sa
    .replace(/र्(?=[क-ह])(?!र्य)/g, "\u0D7C")
    .replace(/[\u0901-\u0963]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x400));

// Qualities from Ashtanga Hridaya, Sutrasthana 1, each with its opposite from the twenty gunas.
type Quality = [sa: string, iast: string, en: string];
export type Dosha = {
  id: "vata" | "pitta" | "kapha"; name: string; sa: string; made: string; flame: string;
  hours: string; pairs: [Quality, Quality][];
};

export const doshas: Dosha[] = [
  {
    id: "vata", name: "Vata", sa: "वात", made: "Air and space",
    flame: "Vata is movement. Too much of it is like wind at the lamp.",
    hours: "2 to 6, afternoon and before dawn",
    pairs: [
      [["रूक्ष", "rūkṣa", "dry"], ["स्निग्ध", "snigdha", "oily"]],
      [["लघु", "laghu", "light"], ["गुरु", "guru", "heavy"]],
      [["शीत", "śīta", "cold"], ["उष्ण", "uṣṇa", "warm"]],
      [["खर", "khara", "rough"], ["श्लक्ष्ण", "ślakṣṇa", "smooth"]],
      [["चल", "cala", "moving"], ["स्थिर", "sthira", "steady"]],
    ],
  },
  {
    id: "pitta", name: "Pitta", sa: "पित्त", made: "Fire",
    flame: "Pitta is heat and change. Too much of it is a flame that burns too tall.",
    hours: "10 to 2, midday and midnight",
    pairs: [
      [["तीक्ष्ण", "tīkṣṇa", "sharp"], ["मन्द", "manda", "gentle"]],
      [["उष्ण", "uṣṇa", "hot"], ["शीत", "śīta", "cool"]],
      [["लघु", "laghu", "light"], ["गुरु", "guru", "heavy"]],
      [["सर", "sara", "flowing"], ["स्थिर", "sthira", "steady"]],
      [["द्रव", "drava", "liquid"], ["सान्द्र", "sāndra", "dense"]],
    ],
  },
  {
    id: "kapha", name: "Kapha", sa: "कफ", made: "Water and earth",
    flame: "Kapha is substance, like the oil. Too much of it and the flame sits low.",
    hours: "6 to 10, morning and evening",
    pairs: [
      [["स्निग्ध", "snigdha", "oily"], ["रूक्ष", "rūkṣa", "dry"]],
      [["शीत", "śīta", "cold"], ["उष्ण", "uṣṇa", "warm"]],
      [["गुरु", "guru", "heavy"], ["लघु", "laghu", "light"]],
      [["मन्द", "manda", "slow"], ["तीक्ष्ण", "tīkṣṇa", "sharp"]],
      [["स्थिर", "sthira", "still"], ["चल", "cala", "moving"]],
    ],
  },
];

/** Day and night are each shared out in three parts: Kapha, then Pitta, then Vata. */
export const doshaAt = (hour: number): Dosha["id"] => (["kapha", "pitta", "vata"] as const)[Math.floor(((hour + 6) % 12) / 4)];
