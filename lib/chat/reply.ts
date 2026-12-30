import { site } from "../site";
import { library, type Entry } from "./library";
import { queryTerms, search } from "./search";

export type Reply = Partial<Entry> & {
  text: string[];
  kind?: "urgent" | "book"; // urgent: red card. book: start taking the person's name and number.
  call?: (readonly [label: string, href: string])[];
  next?: string[]; // questions to offer as buttons
};
/** What the last answer was about, so that "how long does it take?" makes sense on its own. */
export type Context = { title?: string; group?: string };

const has = (q: string, r: RegExp) => r.test(q);
const starters = ["Which therapy suits back pain?", "What happens at a first visit?", "Weight management programme", "Care after delivery"];

const harm = /suicid|kill (my|him|her)?self|end my life|want to die|don'?t want to live|self[- ]?harm|hurt(ing)? myself|cut(ting)? myself|harm(ing)? (myself|my baby|the baby)|marikkan|aathmahathya|atmahatya|ആത്മഹത്യ|आत्महत्या/i;
const urgent = /chest (pain|tight)|heart attack|can'?t breathe|cannot breathe|(trouble|difficult\w*|short\w*|hard) (of |in |with |to )?breath|breathless|\bstroke\b|face (is )?droop|slurred|(sudden|one side)[\w ]*(weak|numb|paraly)|(weak|numb|paraly)\w*[\w ]*one side|(sudden|worst)[\w ]*headache|headache[\w ]*(stiff neck|confus|vision)|unconscious|faint(ed|ing)|passed out|seizure|convulsion|\bfits?\b(?! (in|into|my|for|to))|(heavy|severe|lot of|won'?t stop|non ?stop)[\w ]*bleed|bleeding (heavily|a lot)|poison|overdose|snake ?bite|vomiting blood|blood in (my )?vomit|(can'?t|cannot|lost|loss of|no) [\w ]*(bladder|bowel|urine) control|numb\w*[\w ]*(groin|between (my )?legs|saddle)|baby[\w ]*(not (feeding|breathing|waking|drinking)|blue|limp|fever)|severe allerg|throat (is )?(closing|swelling)|swollen (tongue|throat)/i;
const dose = /(stop|leave|quit|avoid|reduce|skip|replace)[\w ]*(insulin|tablet|medicine|medication|pill|drug|steroid)|(how much|how many|dose|dosage|quantity|mg\b|ml\b)[\w ]*(take|medicine|drink|ashwagandha|turmeric|kashayam|arishtam|lehyam|triphala|gulika|churna|powder|tablet)|\b(dose|dosage)\b|which medicine|what medicine|suggest (a |some )?medicine|prescri(be|ption) (me|for)/i;
const cure = /\bcures?\b|guarantee|100 ?%|permanent(ly)?|completely heal|will (it|this|ayurveda) (heal|fix)|cancer|tumou?r|diabet|sugar (patient|disease|level)|\bpcos\b|\bpcod\b|thyroid|infertil|kidney|liver disease|\bhiv\b|epilep|psoria|blood pressure|\bbp\b|asthma|paralys/i;
const price = /price|cost|\bfees?\b|charge|how much (is|does|for|do|are|will)|\brate\b|rates|expensive|cheap|discount|offer price|\brs\b|rupee|₹|ethra|kitna|paisa|package amount|insurance/i;
const book = /\b(book|booking|appointment|schedule|reserve|call me|contact me|call back|callback|talk to|speak to|meet the doctor|consult now|human|real person|staff|join|enrol+)\b/i;
const greet = /^\s*(hi+|hello+|hey+|namask\w*|namaste|good (morning|afternoon|evening)|hai|start)\b[\s!.]*$/i;
const thanks = /^\s*(thanks?( you)?|thank u|ok(ay)?|great|good|nice|nanni|super|got it|dhanyavaad)\b[\s\w!.]{0,20}$/i;
const you = /are you (a |an )?(real|human|robot|bot|ai|doctor)|who are you|what are you|what can you do|chat ?bot/i;
const bye = /^\s*(bye|goodbye|see you)\b/i;
const vague = /^(tell me more|more|go on|continue|explain( more)?|and then|next|details?|more details?|yes|ok tell me)[\s.!?]*$/i;
const who = /who[\w ]*(doctor|physician|vaidya)|(about|your|the) (doctor|physician)\b(?!\S)|amal/i;
const now = /weather|climate|\bseason\b|this month|today.{0,12}(eat|food)|(eat|food).{0,12}(now|today)/i;

const expecting = /pregnan|expecting a baby|\bmonths? along|trying for a baby|breast ?feed|garbh/i;
const callUs = ["Call the centre", site.phone.href] as const;

export function answer(question: string, was: Context, seasonTitle: string): Reply {
  const q = question.replace(/’/g, "'").trim();

  if (has(q, harm)) return {
    kind: "urgent", title: "I am really glad you said this",
    text: ["You deserve support from a person right now. Tele MANAS is India’s free mental health helpline, and you can call it from any phone. If you or anyone else is in danger, call 112 or go to the nearest hospital.", "If you can, tell someone near you how you are feeling and stay with them."],
    call: [["Call Tele MANAS, 14416", "tel:14416"], ["Call 112", "tel:112"]],
  };
  if (has(q, urgent)) return {
    kind: "urgent", title: "This needs medical help now",
    text: ["What you describe can be serious. Please call 112 or go to the nearest hospital straight away. Do not wait for an Ayurvedic appointment or for a reply here."],
    call: [["Call 112", "tel:112"]],
  };
  if (has(q, greet)) return { title: "Namaskaram", text: ["Ask me about therapies, yoga, food, seasons, care after delivery or your first visit. I answer from this website’s own guides."], next: starters };
  if (has(q, you)) return { title: "I am the website’s assistant", text: ["I am an automated helper, not a doctor or a person. I look through the guides, therapy pages and research notes on this website and show you what fits. I cannot diagnose or prescribe.", "For advice about your own health, I can pass your name and number to the centre."], next: ["Book a consultation", ...starters.slice(0, 2)] };
  if (has(q, bye)) return { text: ["Take care. You can come back to this chat any time while this tab is open."] };
  if (has(q, thanks)) return { text: ["You are welcome. Would you like to know anything else?"], next: ["Book a consultation", "What happens at a first visit?"] };
  if (!was.title && has(q, vague)) return { text: ["What would you like to know about?"], next: starters };
  if (has(q, dose)) return {
    title: "Medicines need a physician", text: ["I cannot suggest a medicine or a dose, because it depends on your health, other medicines and age. Please do not stop or change a prescribed medicine without speaking to the doctor who prescribed it.", "A physician at the centre can look at everything you take, in person or online."],
    link: ["How to read a medicine label", "/guides/are-ayurvedic-medicines-safe/"], next: ["Book a consultation", "Is ashwagandha safe?"],
  };
  if (has(q, price)) return {
    title: "Fees", text: ["Your plan depends on your assessment, so the centre shares fees with you directly. You can ask before you decide on anything."],
    call: [callUs], next: ["Ask the centre about fees", "What happens at a first visit?"],
  };
  if (has(q, book)) return { kind: "book", text: ["Happy to help. I only need your name and phone number."] };
  if (has(q, cure)) return {
    title: "This needs a proper assessment", text: ["Nobody can honestly promise a cure, and I cannot tell you what will work for your condition. A physician can look at your reports and explain what Ayurveda may and may not offer alongside your present care.", "Please continue the treatment your doctor has given you."],
    link: ["Your first consultation", "/guides/first-ayurvedic-consultation/"], next: ["Book a consultation", "What should I bring?"],
  };

  // A short follow-up such as "how long does it take?" leans on the last answer.
  const words = queryTerms(q);
  const leans = was.title && (vague.test(q) || /\b(it|this|that|they|its)\b/i.test(q) || words.length < 2);
  let found = has(q, now) ? search(`${seasonTitle} season`, "seasons").filter((e) => e.title === seasonTitle) : [];
  if (has(q, who)) found = library.filter((e) => e.title === `About ${site.doctor.name}`);
  if (!found.length && leans && was.group) {
    const page = library.filter((e) => e.group === was.group);
    if (vague.test(q)) found = page.slice(page.findIndex((e) => e.title === was.title) + 1);
    else {
      const onPage = search(q, was.group).filter((e) => e.group === was.group && e.title !== was.title);
      found = onPage.length ? onPage : search(`${q} ${was.title}`).filter((e) => e.title !== was.title);
    }
  }
  if (!found.length && !vague.test(q)) found = search(q);

  const [best, ...rest] = found;
  if (!best) return {
    title: "I do not have a good answer to that", text: ["I would rather say so than guess. The centre can answer you directly, or you can ask me in other words."],
    call: [callUs], next: ["Ask the centre to call me", ...starters.slice(0, 2)],
  };
  const next = rest.filter((e, i) => !e.part && e.title !== best.title && rest.findIndex((x) => x.title === e.title) === i).slice(0, 2).map((e) => e.title);
  const care = has(q, expecting) ? ["You mentioned pregnancy or breastfeeding. Please do not start a therapy or take a herb until the doctor looking after you has agreed."] : [];
  return { ...best, text: [...care, ...best.text], next: [...next, "Book a consultation"] };
}
