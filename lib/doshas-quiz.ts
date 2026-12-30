// A light, educational self-reflection. It is not a prakruthi assessment. Have the physician approve the wording.
export type Dosha = "vata" | "pitta" | "kapha";
export const order: Dosha[] = ["vata", "pitta", "kapha"];

/** Answers are listed in the order vata, pitta, kapha. */
export const questions: { ask: string; answers: [string, string, string] }[] = [
  { ask: "How would you describe your build since your teens?", answers: ["Slim, and I find it hard to gain weight", "Medium, and my weight changes easily", "Broad or solid, and I gain weight easily"] },
  { ask: "How is your skin on most days?", answers: ["Dry or rough", "Warm, and it reddens easily", "Smooth, thick or oily"] },
  { ask: "What is your appetite like?", answers: ["It comes and goes", "Strong, and I get irritable if I miss a meal", "Steady, and I can skip a meal easily"] },
  { ask: "Which weather bothers you most?", answers: ["Cold and windy", "Hot and sunny", "Cool and damp"] },
  { ask: "How do you usually sleep?", answers: ["Lightly, and I wake often", "Soundly, for fewer hours", "Deeply, and I find it hard to get up"] },
  { ask: "How do you move and speak?", answers: ["Quickly, and I jump between things", "With purpose and to the point", "Slowly and calmly"] },
  { ask: "How do you learn something new?", answers: ["I pick it up fast and forget it fast", "I understand it quickly and question it", "I take my time, then remember it for years"] },
  { ask: "What happens when you are under stress?", answers: ["I worry and feel restless", "I get impatient or angry", "I go quiet and put things off"] },
];

export const results: Record<Dosha, { name: string; sa: string; lead: string; text: string; tips: string[] }> = {
  vata: {
    name: "Vata", sa: "वात", lead: "Your answers lean towards movement and change.",
    text: "In Ayurvedic tradition, vata is light, dry and cool. People with more of it are described as quick and creative, and easily unsettled by irregular days.",
    tips: ["Eat warm, freshly cooked meals at regular hours.", "Keep a steady bedtime.", "Choose slow, grounding yoga and rest between poses."],
  },
  pitta: {
    name: "Pitta", sa: "पित्त", lead: "Your answers lean towards heat and focus.",
    text: "In Ayurvedic tradition, pitta is hot, sharp and intense. People with more of it are described as focused and decisive, and quick to feel the heat.",
    tips: ["Avoid skipping meals, and go easy on very spicy or fried food.", "Stay out of the midday sun.", "Leave space in the day that has no goal."],
  },
  kapha: {
    name: "Kapha", sa: "कफ", lead: "Your answers lean towards steadiness and calm.",
    text: "In Ayurvedic tradition, kapha is heavy, cool and stable. People with more of it are described as patient and strong, and slower to get started.",
    tips: ["Move every day, and make it brisk if your health allows.", "Choose light, warm meals and fewer sweets.", "Get up at a regular time, even at weekends."],
  },
};
