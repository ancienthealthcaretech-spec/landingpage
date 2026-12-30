"use client";

import Image from "next/image";
import Link from "next/link";
import { therapy } from "@/lib/therapies";
import { Native } from "./Native";

// The outer two are hidden on phones, so only the middle three load early.
// Arches across the hero: therapy page, photo, focal point.
const arches = [
  ["abhyanga", "abhyanga", "35% 60%"],
  ["kizhi", "kizhi", "55% 50%"],
  ["shirodhara", "shirodhara-portrait", "60% 40%"],
  ["tharpanam-eye-care", "shirodhara", "42% 50%"],
  ["therapeutic-yoga", "yoga-sunrise", "28% 50%"],
];

/** A curved colonnade that leans with the pointer. */
export function Arcade() {
  return (
    <div
      className="arcade"
      onPointerMove={(e) => e.pointerType === "mouse" && e.currentTarget.style.setProperty("--x", `${(e.clientX / innerWidth - 0.5) * -10}deg`)}
      onPointerLeave={(e) => e.currentTarget.style.removeProperty("--x")}
    >
      {arches.map(([slug, image, focus], i) => (
        <Link key={slug} href={`/therapies/${slug}/`}>
          <Image src={image} alt={therapy(slug).alt} fill preload={i > 0 && i < 4} sizes="(max-width: 760px) 46vw, 24vw" style={{ objectPosition: focus }} />
          <span>{therapy(slug).name}<Native of={therapy(slug).native} /></span>
        </Link>
      ))}
    </div>
  );
}
