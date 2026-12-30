import type { Metadata } from "next";
import Link from "next/link";
import { DoshaQuiz } from "@/components/DoshaQuiz";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: "Dosha quiz: are you vata, pitta or kapha? | Ancient Health Care" },
  description: "A free two-minute dosha quiz with eight simple questions. See which of vata, pitta and kapha your answers lean towards, and what that means in Ayurveda.",
  alternates: { canonical: "/dosha-quiz/" },
};

const faq = [
  ["Is an online dosha quiz accurate?", "No quiz can confirm your constitution. It can introduce the idea and help you notice your habits. A physician looks at far more, including your history, pulse, build, digestion and present health."],
  ["Can I have more than one dosha?", "Yes. Ayurveda says everyone has all three. Many people find that two of them stand out."],
  ["Does my dosha change?", "Tradition says your natural constitution, prakriti, stays the same. Your present state, vikriti, can shift with season, food, sleep, age and illness."],
  ["Should I change my diet after this quiz?", "Do not cut out foods or stop medicines because of a quiz. Speak to a physician first, especially if you are pregnant or have a health condition."],
];

export default function Quiz() {
  return (
    <>
      <section className="title"><div className="wrap"><h1>Dosha quiz: vata, pitta or kapha?</h1><p>Eight quick questions. Choose what has been true for most of your life, not only this week.</p></div></section>
      <section className="quizzed"><div className="wrap"><DoshaQuiz /></div></section>
      <section className="story">
        <div className="wrap">
          <h2>What your result means</h2>
          <div>
            <p>Ayurveda uses three doshas to describe how the body works. Vata stands for movement, pitta for heat and kapha for steadiness. The mix you were born with is called prakriti.</p>
            <p><Link href="/guides/vata-pitta-kapha-explained/">Read vata, pitta and kapha explained simply</Link></p>
          </div>
        </div>
      </section>
      <Faq items={faq} />
      <JsonLd data={breadcrumbs(["Home", "/"], ["Dosha quiz", "/dosha-quiz/"])} />
    </>
  );
}
