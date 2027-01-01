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
    registration: "Travancore-Cochin Medical Council, TCMC 23230" as string | null,
    experience: "5 years of experience, serving both domestic and international clients" as string | null,
    languages: "Malayalam and English" as string | null,
    photo: null as string | null, // file name in public/images, without the size
    instagram: { label: "@dr.amal.b.j", href: "https://www.instagram.com/dr.amal.b.j/" },
  },

  address: { street: "NMC 2 398(1), Puthanambalam", town: "Neyyattinkara", city: "Thiruvananthapuram", state: "Kerala", pin: "695123" } as Address,

  mapsLink: "https://www.google.com/maps/search/?api=1&query=8.41259392182824%2C77.06222329143249" as string | null,
  mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1662.5793041840693!2d77.06222329143249!3d8.41259392182824!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05afad9cbed0af%3A0x12a541fe8241d93a!2sAncient%20Health%20Care!5e0!3m2!1sen!2sin!4v1798800202126!5m2!1sen!2sin" as string | null,
  hours: { label: "Monday to Saturday, 9 am to 8 pm", schema: ["Mo-Sa 09:00-20:00"] } as { label: string; schema: string[] } | null,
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
