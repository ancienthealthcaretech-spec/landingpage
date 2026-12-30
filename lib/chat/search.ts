import { library, type Entry } from "./library";

// Words people type, on the left, matched to words the library uses. Covers common Malayalam and Hindi
// words written in English letters, everyday spellings, and Malayalam and Hindi script for the main topics.
const same: Record<string, string> = {
  nadu: "back pain", naduvedana: "back pain", vedana: "pain", kazhuthu: "neck", muttu: "knee", muttuvedana: "knee pain", tala: "head", thala: "head", mudi: "hair", mudikozhichil: "hair", kozhichil: "hair fall",
  urakkam: "sleep", urakkamilla: "sleep insomnia", thadi: "weight", vannam: "weight", prasavam: "delivery postnatal", prasavaraksha: "postnatal delivery", raksha: "postnatal", kunju: "baby newborn", kuli: "bath", enna: "oil", ennatheppu: "oil massage abhyanga", uzhichil: "massage abhyanga", thirummal: "massage", marunnu: "medicine", bhakshanam: "food", mazha: "monsoon rain", chikitsa: "treatment", vaidyar: "doctor", vaidyan: "doctor", evide: "where location", samayam: "hours time",
  kamar: "back", dard: "pain", gardan: "neck", ghutna: "knee", ghutne: "knee", neend: "sleep", vajan: "weight", wajan: "weight", motapa: "weight", baal: "hair", tel: "oil", maalish: "massage abhyanga", malish: "massage abhyanga", dawai: "medicine", dawa: "medicine", khana: "food", kahan: "where location", garbhavastha: "pregnancy", barish: "monsoon rain", sardi: "winter",
  "നടുവേദന": "back pain", "കഴുത്തുവേദന": "neck pain", "മുട്ടുവേദന": "knee pain", "ഉറക്കം": "sleep", "മുടി": "hair", "തടി": "weight", "പ്രസവരക്ഷ": "postnatal delivery", "പ്രസവം": "delivery postnatal", "യോഗ": "yoga", "മരുന്ന്": "medicine", "ഡോക്ടർ": "doctor", "എവിടെ": "where location", "കർക്കിടകം": "karkidaka monsoon",
  "कमर": "back", "दर्द": "pain", "नींद": "sleep", "वजन": "weight", "वज़न": "weight", "बाल": "hair", "योग": "yoga", "दवा": "medicine", "डॉक्टर": "doctor", "कहाँ": "where location",
  slipdisc: "back pain", sciatica: "back pain", spondylitis: "neck pain", spondylosis: "neck pain", backache: "back pain", joint: "joint pain knee", joints: "joint pain knee", arthritis: "arthritis knee joint", headache: "headache", migraine: "head", insomnia: "sleep insomnia", sleepless: "sleep insomnia", tension: "stress", anxiety: "stress anxiety", dandruff: "hair scalp", baldness: "hair fall", acne: "skin", pimple: "skin", pimples: "skin", fat: "weight", obesity: "weight", slim: "weight", tummy: "weight belly", pregnant: "pregnancy", postpartum: "postnatal delivery", cesarean: "csection", caesarean: "csection", "c-section": "csection",
  sirodhara: "shirodhara", shirodara: "shirodhara", dhara: "shirodhara dhara", abhyangam: "abhyanga", abyanga: "abhyanga", kizhy: "kizhi", basti: "vasthi", vasti: "vasthi", vasthy: "vasthi", panchkarma: "panchakarma", panchakarmam: "panchakarma", nasya: "nasyam", karkadaka: "karkidaka", karkidakam: "karkidaka", dinacharya: "dinacharya routine", prakruthi: "prakriti", prakruti: "prakriti",
  side: "safe", effects: "safe", effect: "safe", safety: "safe", harmful: "safe", job: "work", office: "desk work", laptop: "desk work", timing: "hours", timings: "hours", veg: "food", diet: "diet food eating", eat: "food eating", rain: "monsoon rain", rainy: "monsoon rain", weather: "season weather", climate: "season weather", certificate: "registration", genuine: "registration", fake: "registration", license: "registration",
};
const small = new Set("a an the is are am was be been do does did i me my we you your it its of to in on at for from and or if so as by with about this that these those can could should would will shall may please tell give show want need know like get got have has had how what which who when why much many any some there here not no yes ok hi hello also very just more than then them they he she his her our us use used using help think really actually la aa oru undo anu aanu enthu enthanu hai ka ki ke kya mein se ko und undu entha enthu cheyya cheyyam njan enikku enik mujhe mera meri nahi nahin aati aata hota hoti ho raha rahi kare karu kaise hurt hurts hurting solution problem issue suffer good best".split(" "));

const stem = (w: string) => (/^[a-z]+$/.test(w) && w.length > 4 ? w.replace(/(ies)$/, "y").replace(/(ing|ed|es|s)$/, "") : w);
const split = (s: string) => s.toLowerCase().normalize("NFC").replace(/[’']/g, "").split(/[^\p{L}\p{M}\p{N}-]+/u).filter(Boolean);
const terms = (s: string) => split(s).filter((w) => !small.has(w)).map(stem);

export function queryTerms(q: string): string[] {
  const joined = q.toLowerCase().replace(/c[\s-]?section/g, "csection");
  return [...new Set(split(joined).flatMap((w) => (same[w] ? same[w].split(" ") : [w])).filter((w) => !small.has(w)).map(stem))];
}

type Doc = { entry: Entry; count: Map<string, number>; size: number };
const docs: Doc[] = library.map((entry) => {
  const count = new Map<string, number>();
  const add = (s: string, weight: number) => terms(s).forEach((w) => count.set(w, (count.get(w) ?? 0) + weight));
  add(entry.title, 5); add(entry.keys ?? "", 2.5); entry.text.forEach((t) => add(t, 1)); entry.list?.forEach((t) => add(t, 1));
  return { entry, count, size: [...count.values()].reduce((a, b) => a + b, 0) };
});
const average = docs.reduce((n, d) => n + d.size, 0) / docs.length;
const inDocs = new Map<string, number>();
docs.forEach((d) => d.count.forEach((_, w) => inDocs.set(w, (inDocs.get(w) ?? 0) + 1)));
const vocabulary = [...inDocs.keys()];

/** True when two words differ by one letter: a slip, a missing letter or two letters swapped. */
function near(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const rest = (s: string, n: number) => s.slice(i + n);
  return rest(a, 1) === rest(b, 1) || rest(a, 1) === rest(b, 0) || rest(a, 0) === rest(b, 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && rest(a, 2) === rest(b, 2));
}
const known = (w: string): string[] => {
  if (inDocs.has(w)) return [w];
  const begins = w.length > 3 ? vocabulary.filter((v) => v.startsWith(w) && v.length - w.length < 4) : [];
  return begins.length ? begins.slice(0, 4) : w.length > 4 ? vocabulary.filter((v) => v.length > 3 && near(w, v)).slice(0, 3) : [];
};

/** Best matches first. An empty list means the library has no good answer, and the assistant should say so. */
export function search(q: string, group?: string): Entry[] {
  const wanted = queryTerms(q).map((w) => known(w));
  if (!wanted.length || !wanted.some((w) => w.length)) return [];
  const scored = docs.map((d) => {
    let score = 0, met = 0;
    for (const forms of wanted) {
      const best = Math.max(0, ...forms.map((w) => {
        const n = d.count.get(w);
        if (!n) return 0;
        const rare = Math.log(1 + (docs.length - inDocs.get(w)! + 0.5) / (inDocs.get(w)! + 0.5));
        return (rare * n * 2.2) / (n + 1.2 * (0.4 + (0.6 * d.size) / average));
      }));
      if (best) { score += best; met++; }
    }
    return { entry: d.entry, met, score: score * (met / wanted.length) * (d.entry.part ? 0.85 : d.entry.first ? 1.35 : 1) * (group && d.entry.group === group ? 1.5 : 1) };
  }).filter((s) => s.met / wanted.length >= 0.5 && s.score > 2.4).sort((a, b) => b.score - a.score);
  return scored.slice(0, 8).map((s) => s.entry);
}
