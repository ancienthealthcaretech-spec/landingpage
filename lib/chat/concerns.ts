import type { Entry } from "./library";

// Everyday concerns people ask about. Self-care and warning signs follow NHS pages read on 28 December 2026.
// They say when to see a doctor and never promise that a therapy treats a condition. Have the physician approve them.
const nhs = (name: string, page: string) => [`NHS, ${name}`, `https://www.nhs.uk/${page}/`] as const;

export const concerns: Entry[] = [
  {
    title: "Back pain: where to begin", keys: "back pain spine lower sciatica disc therapy suits vasthi stiff ache",
    text: ["Begin with an examination, because back pain can have many causes. After that, a physician may consider therapies such as kati vasthi, kizhi or abhyanga, along with gentle yoga and changes at your desk. No therapy suits everyone."],
    list: ["Keep moving gently, if you can.", "See a doctor soon if pain follows an injury, spreads down the leg, comes with fever or keeps getting worse.", "Go to a hospital straight away if you have new numbness around the groin or trouble controlling your bladder or bowel."],
    link: ["Desk work, back and neck pain", "/guides/back-and-neck-pain-desk-work/"],
  },
  {
    title: "Knee and joint pain", keys: "knee joint pain stiff arthritis swelling walk stairs janu vasthi ache",
    text: ["For a sore knee, take some weight off it and use a wrapped ice pack for up to 20 minutes at a time. If you would like Ayurvedic care, a physician first examines the joint and may then consider janu vasthi, kizhi or oil therapy."],
    list: ["See a doctor if it does not improve within a few weeks.", "Get help quickly if the knee is badly swollen, changes shape, locks, gives way or cannot take your weight.", "Fever with a hot, red joint can mean an infection and needs care the same day."],
    source: nhs("Knee pain", "symptoms/knee-pain"), link: ["What happens in vasthi", "/therapies/vasthi/"],
  },
  {
    title: "Headache", keys: "headache head migraine pain temple",
    text: ["Drink water, rest your eyes from screens, eat on time and try to relax. If headaches keep coming back, have them checked before you try any therapy."],
    list: ["See a doctor if they are frequent, getting worse, or come with vomiting or eye trouble.", "Go to a hospital straight away for a sudden, extremely painful headache, or one with weakness, confusion, a stiff neck, a fit, or after a head injury."],
    source: nhs("Headaches", "symptoms/headaches"), link: ["Talk to a physician first", "/therapies/ayurvedic-consultation/"],
  },
  {
    title: "Constipation and digestion", keys: "constipation digestion digest stomach gas bloating acidity motion toilet gut",
    text: ["Small daily habits often help. Drink enough water, add fibre little by little, walk every day and do not put off going to the toilet. Ayurveda also gives a lot of weight to regular mealtimes and freshly cooked food."],
    list: ["See a doctor if it does not improve or keeps coming back.", "Blood in the stool, weight loss without trying, tummy pain or a sudden change in habit needs a check.", "Do not take strong purgatives on your own."],
    source: nhs("Constipation", "symptoms/constipation"), link: ["Eating well with Kerala food", "/guides/ayurvedic-eating-with-kerala-food/"],
  },
  {
    title: "Period pain", keys: "period menstrual menstruation cramp pain women monthly",
    text: ["A warm bath, a wrapped hot water bottle on the tummy and gentle movement such as walking or yoga can ease ordinary period pain."],
    list: ["See a doctor if your periods become more painful, heavier or irregular, or stop you doing daily activities.", "Bleeding between periods also needs a check.", "Get help quickly if the pain is severe or much worse than usual."],
    source: nhs("Period pain", "symptoms/period-pain"), link: ["Therapeutic yoga", "/therapies/therapeutic-yoga/"],
  },
  {
    title: "Cold and cough", keys: "cold cough flu throat nose sneeze fever jaladosham",
    text: ["Rest, drink plenty of warm fluids and eat simple, fresh food. Adults can gargle with warm salt water for a sore throat. Postpone oil massage and other therapies until you are well, and tell us if you have a booking."],
    list: ["See a doctor if a fever lasts more than three days, a cough lasts more than three weeks, or you are getting worse.", "Get medical help straight away if you are short of breath or have chest pain."],
    source: nhs("Common cold", "conditions/common-cold"), link: ["Karkidaka and monsoon habits", "/guides/karkidaka-chikitsa-monsoon-ayurveda/"],
  },
  {
    title: "Stress and poor sleep: where to begin", keys: "stress sleep insomnia tired tension relax anxiety cannot sleep",
    text: ["Start with your evenings: a fixed bedtime, a light dinner and less screen time. Yoga has fairly good research for everyday stress. Some people enjoy abhyanga or shirodhara as a quiet hour, though research on them is still limited."],
    list: ["See a doctor if poor sleep lasts for weeks or affects your work or driving.", "If you feel low most days, talk to a doctor or call Tele MANAS on 14416. It is free."],
    link: ["An evening routine for better sleep", "/guides/better-sleep-evening-routine/"],
  },
];
