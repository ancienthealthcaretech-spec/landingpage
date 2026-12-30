import type { Metadata } from "next";
import Link from "next/link";
import { TherapyCards } from "@/components/TherapyCards";
import { therapies } from "@/lib/therapies";

export const metadata: Metadata = {
  title: { absolute: "Ayurvedic therapies in Thiruvananthapuram | Ancient Health Care" },
  description: "What happens in each Ayurvedic therapy, and how to prepare: abhyanga, shirodhara, kizhi, pizhichil, vasthi, yoga and more.",
  alternates: { canonical: "/therapies/" },
};

export default function Therapies() {
  return (
    <>
      <section className="title"><div className="wrap"><h1>Ayurvedic therapies</h1><p>See what happens in each one and how to prepare for it.</p></div></section>
      <section className="more"><div className="wrap"><TherapyCards list={therapies} level="h2" /><Link className="btn line" href="/treatments/">See the full treatment list</Link></div></section>
    </>
  );
}
