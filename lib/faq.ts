import { site } from "./site";

const fullAddress = `${site.address.street ? `${site.address.street}, ` : ""}${site.address.town}, ${site.address.city}, ${site.address.state}${site.address.pin ? ` ${site.address.pin}` : ""}`;

export const generalFaq = [
  ["Where are you?", `Ancient Health Care is at ${fullAddress}. Call or message us for directions.`],
  ...(site.hours ? [["What are your opening hours?", `We are open ${site.hours.label}.`]] : []),
  ["Do I need a consultation before a treatment?", "Yes. All treatments are subject to prior consultation and physician assessment."],
  ["Can I consult an Ayurvedic doctor online?", `Yes. We welcome both domestic and international clients for online consultations${site.doctor.languages ? ` in ${site.doctor.languages}` : ""}. Message us to arrange one.`],
  ["How long do treatments take?", "Most sessions last between 15 and 45 minutes, and the rejuvenation massage takes one hour. Your own session may vary."],
  ["How is Panchakarma planned?", "Panchakarma programmes are prescribed individually, after your consultation."],
  ["Can I have more than one treatment in a visit?", "Often, yes. Combination treatments depend on clinical suitability, which the physician will confirm."],
  ["Should I book in advance?", "We recommend it. Send a message on WhatsApp, call or use the booking form."],
];
