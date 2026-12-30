// Contact details and business facts. Change them here and the whole site follows.
type Address = { street: string | null; town: string; city: string; state: string; pin: string | null };

export const site = {
  name: "Ancient Health Care",
  descriptor: "Ayurveda & Yoga Wellness Centre",
  tagline: "Ancient Wisdom. Natural Healing. Healthier Living.",
  url: "https://ancienthealthcare.in",
  phone: { label: "+91 75580 88858", href: "tel:+917558088858" },
  email: "ancienthealthcare.ahc@gmail.com",
  // Link behind the WhatsApp QR code in the printed brochure.
  whatsappLink: "https://wa.me/message/CMGZXDLREUGJL1",
  // The number that receives the enquiry form. Digits only, with country code.
  whatsappNumber: "917558088858",
  // Web app link from google-sheet/leads.gs. Until it is set, enquiries go to WhatsApp or email only.
  leadSheet: null as string | null,
  instagram: {
    label: "@ancient_health_care",
    href: "https://www.instagram.com/ancient_health_care/",
  },
  doctor: {
    name: "Dr Amal BJ",
    qualifications: "B.A.M.S., RYT",
    path: "/dr-amal-bj/",
    // India's telemedicine guidelines for Ayurveda ask for the registration number on the doctor's website.
    registration: null as string | null, // council and number
    experience: null as string | null, // e.g. "12 years in practice"
    languages: null as string | null, // e.g. "Malayalam, English and Hindi"
    photo: null as string | null, // file name in public/images, without the size
    instagram: { label: "@dr.amal.b.j", href: "https://www.instagram.com/dr.amal.b.j/" },
  },

  // Add the street and PIN code when you have them. Google needs the full address for local results.
  address: { street: null, town: "Neyyattinkara", city: "Thiruvananthapuram", state: "Kerala", pin: null } as Address,

  // Not supplied yet. The contact page shows a placeholder for the hours.
  mapsLink: null as string | null,
  hours: null as { label: string; schema: string[] } | null, // e.g. { label: "Mon to Sat, 9 am to 6 pm", schema: ["Mo-Sa 09:00-18:00"] }
  googleReviewLink: null as string | null,
  googleVerification: null as string | null, // code from Google Search Console
};

export const inCity = ` in ${site.address.town}, ${site.address.city}`;

export const nav = [
  { href: "/programmes/", label: "Programmes" },
  { href: "/therapies/", label: "Therapies" },
  { href: "/guides/", label: "Guides" },
  { href: "/about/", label: "About us" },
  { href: "/contact/", label: "Contact" },
];
