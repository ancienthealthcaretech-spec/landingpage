import Image from "next/image";
import Link from "next/link";
import { roopantara, sutika } from "@/lib/programmes";
import { Native } from "./Native";

export function ProgrammePanels({ level: Title = "h3", first = false }: { level?: "h2" | "h3"; first?: boolean }) {
  return (
    <div className="panels">
      <Link className="p-weight" href={roopantara.href}>
        <i className="arch"><Image src="kerala-meal" alt="" fill preload={first} sizes="(max-width: 760px) 48vw, 600px" /></i>
        <Title>{roopantara.name}<Native of={roopantara.native} /></Title>
        <b>{roopantara.title}</b>
        <p>{roopantara.summary}</p>
        <span>See the 150-day journey</span>
      </Link>
      <Link className="p-mother" href={sutika.href}>
        <i className="arch"><Image src="newborn-feet" alt="" fill sizes="(max-width: 760px) 48vw, 600px" /></i>
        <Title>{sutika.name}<Native of={sutika.native} /></Title>
        <b>{sutika.title}</b>
        <p>{sutika.summary}</p>
        <span>See postnatal care</span>
      </Link>
    </div>
  );
}
