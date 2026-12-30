import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { TherapyView } from "@/components/TherapyView";
import { breadcrumbs, service } from "@/lib/schema";
import { site } from "@/lib/site";
import { therapies, therapy } from "@/lib/therapies";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => therapies.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = therapy((await params).slug);
  return { title: { absolute: `${t.name} in ${site.address.city} | Ancient Health Care` },
    description: `${t.summary} See what happens, how to prepare and how to book in ${site.address.town}.`,
    alternates: { canonical: `/therapies/${t.slug}/` } };
}

export default async function Page({ params }: Props) {
  const t = therapy((await params).slug);
  return (
    <>
      <TherapyView t={t} />
      <JsonLd data={service(t.name, t.summary, `/therapies/${t.slug}/`)} />
      <JsonLd data={breadcrumbs(["Home", "/"], ["Therapies", "/therapies/"], [t.name, `/therapies/${t.slug}/`])} />
    </>
  );
}
