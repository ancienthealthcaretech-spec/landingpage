import Image from "next/image";
import Link from "next/link";
import { minutes, topics, type Guide } from "@/lib/guides";

export function GuideCards({ list, level: Title = "h3", show = Infinity }: { list: Guide[]; level?: "h2" | "h3"; show?: number }) {
  return (
    <div className="guides">
      {list.map((g, i) => (
        <Link key={g.slug} hidden={i >= show} href={`/guides/${g.slug}/`}>
          <span className="pill"><Image src={g.image} alt="" fill sizes="(max-width: 760px) 48vw, 380px" style={{ objectPosition: g.focus }} /></span>
          <small>{topics[g.topic]}, {minutes(g)} min read</small>
          <Title>{g.title}</Title>
          <p>{g.summary}</p>
        </Link>
      ))}
    </div>
  );
}
