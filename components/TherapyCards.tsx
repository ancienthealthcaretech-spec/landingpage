import Image from "next/image";
import Link from "next/link";
import type { Therapy } from "@/lib/therapies";
import { Native } from "./Native";

export function TherapyCards({ list, level: Title = "h3" }: { list: Therapy[]; level?: "h2" | "h3" }) {
  return (
    <div className="cards">
      {list.map((t) => (
        <Link key={t.slug} href={`/therapies/${t.slug}/`}>
          <span className="arch"><Image src={t.image} alt="" fill sizes="(max-width: 760px) 46vw, 360px" style={{ objectPosition: t.focus }} /></span>
          <Title>{t.name}<Native of={t.native} /></Title>
          <p>{t.summary}</p>
          <b>What to expect</b>
        </Link>
      ))}
    </div>
  );
}
