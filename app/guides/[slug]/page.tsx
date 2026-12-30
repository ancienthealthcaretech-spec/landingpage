import type { Metadata } from "next";
import { GuideView } from "@/components/GuideView";
import { JsonLd } from "@/components/JsonLd";
import { guide, guides } from "@/lib/guides";
import { breadcrumbs, business } from "@/lib/schema";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = guide((await params).slug);
  return {
    title: { absolute: g.title }, description: g.summary, alternates: { canonical: `/guides/${g.slug}/` },
    openGraph: { type: "article", title: g.title, description: g.summary, modifiedTime: g.updated },
  };
}

export default async function Page({ params }: Props) {
  const g = guide((await params).slug);
  const org = { "@id": business["@id"], "@type": "Organization", name: site.name, url: site.url };
  return (
    <>
      <GuideView g={g} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.summary,
        image: `${site.url}/images/${g.image}-1280.webp`, dateModified: g.updated, author: org, publisher: org,
        mainEntityOfPage: `${site.url}/guides/${g.slug}/`,
      }} />
      <JsonLd data={breadcrumbs(["Home", "/"], ["Guides", "/guides/"], [g.title, `/guides/${g.slug}/`])} />
    </>
  );
}
