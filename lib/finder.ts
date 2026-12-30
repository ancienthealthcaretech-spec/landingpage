// Points visitors to a first step. It never names a condition or promises a result.
export const needs = [
  { id: "ache", label: "Aches or stiffness", say: "Start with an examination, so the physician can see what is behind it.", links: [["Desk work, back and neck pain", "/guides/back-and-neck-pain-desk-work/"], ["Vasthi", "/therapies/vasthi/"], ["Kizhi", "/therapies/kizhi/"], ["Therapeutic yoga", "/therapies/therapeutic-yoga/"]] },
  { id: "rest", label: "Stress or poor sleep", say: "Begin with your routine. The physician will ask about your days as well as your nights.", links: [["An evening routine for better sleep", "/guides/better-sleep-evening-routine/"], ["Shirodhara", "/therapies/shirodhara/"], ["Abhyanga", "/therapies/abhyanga/"], ["Therapeutic yoga", "/therapies/therapeutic-yoga/"]] },
  { id: "weight", label: "Weight and daily habits", say: "AHC Roopantara is a 150-day personal programme with regular reviews.", links: [["See AHC Roopantara", "/ayurvedic-weight-management-programme/"], ["Healthy weight habits that last", "/guides/healthy-weight-habits-that-last/"], ["Eating well with Kerala food", "/guides/ayurvedic-eating-with-kerala-food/"]] },
  { id: "mother", label: "Care after a birth", say: "Sutika Care is planned around your delivery and recovery.", links: [["See Sutika Care", "/ayurvedic-postnatal-care/"], ["The first 40 days after delivery", "/guides/first-40-days-after-delivery/"], ["Vethu kuli, done safely", "/guides/vethu-kuli-postnatal-bath/"]] },
  { id: "skin", label: "Skin or hair", say: "A consultation comes first, because skin and hair changes can have many causes.", links: [["Hair oiling the Kerala way", "/guides/hair-oiling-the-kerala-way/"], ["Facials", "/therapies/facials/"], ["Head therapies", "/therapies/head-therapies/"]] },
  { id: "well", label: "General wellbeing", say: "A first consultation gives you a clear picture and simple changes to try.", links: [["Your first consultation", "/guides/first-ayurvedic-consultation/"], ["A daily routine that fits", "/guides/dinacharya-daily-routine/"], ["Take the dosha quiz", "/dosha-quiz/"]] },
] as const;

export const ways = [
  { id: "visit", label: "Visit the centre", say: "We will arrange a time for you to meet the physician in Neyyattinkara.", act: ["Book a visit", "/contact/", ""] },
  { id: "online", label: "Talk online", say: "You can speak to the physician from home. Hands-on therapies and physical examinations need a visit.", act: ["Ask for an online consultation", "/contact/", "Online consultation"] },
  { id: "read", label: "Read first", say: "Take your time. The guides below are a good place to begin.", act: ["Browse all guides", "/guides/"] },
] as const;
