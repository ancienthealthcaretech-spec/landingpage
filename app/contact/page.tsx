import type { Metadata } from "next";
import { Booking } from "@/components/Booking";
import { Faq } from "@/components/Faq";
import { generalFaq } from "@/lib/faq";
import { inCity } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book an Ayurvedic consultation",
  description: `Book an Ayurvedic consultation, therapy or yoga session${inCity} by WhatsApp, phone or email.`,
  alternates: { canonical: "/contact/" },
};

export default function Contact() {
  return <><Booking heading="h1" /><Faq items={generalFaq} /></>;
}
