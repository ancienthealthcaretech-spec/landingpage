// The classical six seasons, as set out in the review of ritucharya at pmc.ncbi.nlm.nih.gov/articles/PMC3361919.
// `from` is the month, counted from 0, in which the season begins. Each begins around the middle of the month.
export const seasons = [
  { sa: "शिशिर", name: "Shishira", means: "Winter", when: "Mid January to mid March", from: 0, eat: "Warm, nourishing meals with wheat or rice, ginger, garlic and milk.", live: "Oil massage, lukewarm baths and time in the sun. Avoid late nights.", tone: "#8fb1c4" },
  { sa: "वसन्त", name: "Vasanta", means: "Spring", when: "Mid March to mid May", from: 2, eat: "Light, easy meals with barley, lentils and honey. Less that is heavy, sweet or cold.", live: "Regular exercise and warm baths. Avoid sleeping in the day.", tone: "#8fb86a" },
  { sa: "ग्रीष्म", name: "Grishma", means: "Summer", when: "Mid May to mid July", from: 4, eat: "Cooling, light food, plenty of water, buttermilk and fruit. Less salt, sourness and spice.", live: "Cool rooms, light clothes and gentler exercise.", tone: "#e2a13c" },
  { sa: "वर्षा", name: "Varsha", means: "Monsoon", when: "Mid July to mid September", from: 6, eat: "Freshly cooked, warm food with old rice and soups. Drink boiled water.", live: "Oil massage, dry clothes and less strain. Keep out of the rain and wind.", tone: "#4f8a80", link: ["/guides/karkidaka-chikitsa-monsoon-ayurveda/", "Read about Karkidaka chikitsa"] },
  { sa: "शरद्", name: "Sharad", means: "Autumn", when: "Mid September to mid November", from: 8, eat: "Light, cooling meals with wheat, green gram and pointed gourd. Less oil and curd.", live: "Eat only when hungry, and avoid strong sun and overeating.", tone: "#c97b4a" },
  { sa: "हेमन्त", name: "Hemanta", means: "Early winter", when: "Mid November to mid January", from: 10, eat: "Fuller meals with new rice, green gram, sesame and milk. Less that is cold or dry.", live: "Exercise, oil massage, warm water and warm clothes.", tone: "#a86a5b" },
] as const;

/** The season on a given day, taking the 15th as the turn. */
export function seasonOn(date: Date): number {
  const month = (date.getMonth() + (date.getDate() < 15 ? 11 : 0)) % 12;
  return Math.floor(month / 2);
}
