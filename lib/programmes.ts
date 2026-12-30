// Source: the centre's own programme text, supplied 27 December 2026.
export const programmes = [
  {
    href: "/ayurvedic-weight-management-programme/",
    name: "AHC Roopantara",
    native: ["रूपान्तर", "sa"],
    title: "150-day personalised weight management",
    summary: "A guided journey with a personal plan, daily support, weekly reviews and a fresh assessment every month.",
    topic: "AHC Roopantara, 150-day weight management",
  },
  {
    href: "/ayurvedic-postnatal-care/",
    name: "Sutika Care",
    native: ["सूतिका परिचर्या", "sa"],
    title: "Ayurvedic postnatal care for mother and baby",
    summary: "Kerala’s postnatal traditions, planned around your delivery, your recovery and your medical needs.",
    topic: "Sutika Care, postnatal care",
  },
] as const;

export const [roopantara, sutika] = programmes;
