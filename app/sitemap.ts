import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { nav, site } from "@/lib/site";
import { programmes } from "@/lib/programmes";
import { therapies } from "@/lib/therapies";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const dated = new Map(guides.map((g) => [`/guides/${g.slug}/`, g.updated]));
  return ["/", ...nav.map((n) => n.href), "/treatments/", "/dosha-quiz/", "/ayurvedic-clinic-in-trivandrum/", site.doctor.path, ...programmes.map((p) => p.href), ...therapies.map((t) => `/therapies/${t.slug}/`), ...guides.map((g) => `/guides/${g.slug}/`)].map((path) => ({ url: site.url + path, lastModified: dated.get(path) }));
}
