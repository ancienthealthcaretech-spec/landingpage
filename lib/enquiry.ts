export type Enquiry = { name: string; phone: string; topic: string };

export const online = "Online consultation";

/** Turns the form into the text the centre receives. `page` tells you which page brought the person in. */
export function enquiryText(e: Enquiry, visit: { name: string }[] = [], page = ""): string {
  return [
    "Hello Ancient Health Care, I would like to book.",
    "",
    `Name: ${e.name.trim()}`,
    `Phone: ${e.phone.trim()}`,
    `Interested in: ${e.topic}`,
    visit.length > 0 && ["Treatments:", ...visit.map((t) => `- ${t.name}`)].join("\n"),
    page && `Page: ${page}`,
  ].filter((line, i) => line || i === 1).join("\n");
}
