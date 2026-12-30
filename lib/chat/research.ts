import type { Entry } from "./library";

// Short, plain summaries of what published research says, including where it is weak. Read 28 December 2026.
// Have the physician approve these. Never turn a finding into a promise about treatment at the centre.
export const research: Entry[] = [
  {
    title: "Yoga for back and neck pain", keys: "yoga back neck pain spine research evidence study exercise",
    text: ["Research suggests a modest benefit. In reviews of studies, yoga eased long-lasting low-back pain slightly more than no exercise, and about as well as other exercise. A 2019 review of 10 studies also found less neck pain and better movement."],
    list: ["Learn with a qualified teacher and start gently.", "See a doctor first for a recent injury, numbness, weakness or pain that keeps getting worse."],
    source: ["NCCIH, Yoga: Effectiveness and Safety", "https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety"],
    link: ["Therapeutic yoga at AHC", "/therapies/therapeutic-yoga/"],
  },
  {
    title: "Yoga for stress and sleep", keys: "yoga stress anxiety sleep insomnia relax research evidence study mind",
    text: ["This is one of yoga’s better-studied uses. A 2020 review of 12 studies found lower perceived stress in all of them, and several studies report better sleep, including in older adults. The studies vary in quality, so treat it as a helpful habit and not a cure."],
    source: ["NCCIH, Yoga: Effectiveness and Safety", "https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety"],
    link: ["An evening routine for better sleep", "/guides/better-sleep-evening-routine/"],
  },
  {
    title: "Yoga for weight management", keys: "yoga weight fat slim bmi research evidence study",
    text: ["Reviews have found gradual, moderate changes in weight with regular yoga. Programmes did better when they lasted three months or more, included home practice and also looked at food."],
    source: ["NCCIH, Yoga: Effectiveness and Safety", "https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety"],
    link: ["See the 150-day programme", "/ayurvedic-weight-management-programme/"],
  },
  {
    title: "Who should take care with yoga", keys: "yoga safe safety risk pregnant pregnancy glaucoma blood pressure older knee injury careful",
    text: ["Yoga is generally safe for healthy people with a qualified teacher. Sprains and strains are the most common injuries, and serious ones are rare. Speak to your doctor and tell your teacher first if any of these apply:"],
    list: ["You are pregnant.", "You have very high blood pressure, glaucoma or balance problems.", "You have a knee, hip or spine problem.", "You are new to yoga: leave headstands, shoulder stands and forceful breathing for later."],
    source: ["NCCIH, Yoga: Effectiveness and Safety", "https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety"],
    link: ["Starting yoga when you feel stiff", "/guides/starting-yoga-when-you-feel-stiff/"],
  },
  {
    title: "What research says about massage for pain", keys: "massage abhyanga oil pain back neck knee arthritis research evidence study does it work",
    text: ["Massage may bring short-term relief for neck, shoulder and low-back pain, but the evidence is weak and the effect often fades. For knee osteoarthritis there are only a few small studies. The risk of harm appears low. Most of this research is on massage in general, not on abhyanga."],
    list: ["Older adults and people with cancer may need lighter pressure.", "Do not use massage in place of a medical check for a new or severe pain."],
    source: ["NCCIH, Massage Therapy: What You Need To Know", "https://www.nccih.nih.gov/health/massage-therapy-what-you-need-to-know"],
    link: ["What happens in abhyanga", "/therapies/abhyanga/"],
  },
  {
    title: "What research says about shirodhara and sleep", keys: "shirodhara sleep insomnia research evidence study trial does it work oil forehead",
    text: ["The research is early. In one small randomised trial of 22 adults who slept poorly, oil shirodhara improved self-rated sleep a little more than warm water did after two weeks. Sleep monitors showed no difference, and the authors noted that the change may be too small to matter in daily life. Larger studies are needed."],
    source: ["Randomised crossover pilot study, PMC4739344", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4739344/"],
    link: ["What happens in shirodhara", "/therapies/shirodhara/"],
  },
  {
    title: "Ashwagandha: use and safety", keys: "ashwagandha aswagandha amukkuram herb supplement stress sleep liver thyroid testosterone powder",
    text: ["Some preparations may help with stress and poor sleep, but studies are small and products differ. It may be safe for up to about three months. Long-term safety is not known, and rare cases of liver injury have been reported."],
    list: ["Avoid it during pregnancy and breastfeeding.", "Avoid it before surgery, or if you have a thyroid or autoimmune condition, unless your doctor agrees.", "It can interact with medicines for diabetes, blood pressure, thyroid, seizures and sleep."],
    source: ["NCCIH, Ashwagandha: Usefulness and Safety", "https://www.nccih.nih.gov/health/ashwagandha"],
    link: ["Are Ayurvedic medicines safe?", "/guides/are-ayurvedic-medicines-safe/"],
  },
  {
    title: "Turmeric: use and safety", keys: "turmeric curcumin manjal haldi supplement knee joint arthritis liver inflammation",
    text: ["Turmeric in food is part of everyday Kerala cooking. As a supplement, early studies suggest it may ease knee osteoarthritis pain, but better studies are needed. Some highly absorbable curcumin products have been linked to liver damage."],
    list: ["Turmeric supplements may be unsafe in pregnancy.", "Stop a supplement and see a doctor if you notice dark urine, yellow eyes or unusual tiredness.", "Tell your doctor about any supplement you take."],
    source: ["NCCIH, Turmeric: Usefulness and Safety", "https://www.nccih.nih.gov/health/turmeric"],
    link: ["Are Ayurvedic medicines safe?", "/guides/are-ayurvedic-medicines-safe/"],
  },
];
