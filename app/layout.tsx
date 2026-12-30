import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ChatLauncher } from "@/components/ChatLauncher";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { LeadDialog } from "@/components/LeadDialog";
import { VisitBar } from "@/components/VisitBar";
import { business } from "@/lib/schema";
import { inCity, site } from "@/lib/site";
import "./globals.css";

// Gotu draws Latin and Devanagari with one pen. Manjari, made in Kerala, sets the Malayalam.
// The extra scripts load only on pages that use them.
const display = localFont({ src: "./fonts/gotu.woff2", variable: "--f-display", weight: "400", adjustFontFallback: false });
const accents = localFont({ src: "./fonts/gotu-ext.woff2", variable: "--f-accents", weight: "400", preload: false, adjustFontFallback: false });
const devanagari = localFont({ src: "./fonts/gotu-devanagari.woff2", variable: "--f-devanagari", weight: "400", preload: false, adjustFontFallback: false });
const malayalam = localFont({ src: "./fonts/manjari-malayalam.woff2", variable: "--f-malayalam", weight: "400", preload: false, adjustFontFallback: false });
const text = localFont({ src: "./fonts/figtree.woff2", variable: "--f-text", weight: "300 900" });
// Accented Latin letters, loaded only when a page uses them.
const textExt = localFont({ src: "./fonts/figtree-ext.woff2", variable: "--f-text-ext", weight: "300 900", preload: false });

const description =
  `Ayurvedic clinic and yoga centre${inCity}. See a physician at the centre or online, with therapies and yoga planned around you.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Ayurvedic clinic${inCity} | AHC`, template: `%s | ${site.name}` },
  description,
  ...(site.googleVerification && { verification: { google: site.googleVerification } }),
  openGraph: { type: "website", locale: "en_IN", siteName: site.name },
};

export const viewport: Viewport = { themeColor: "#163a29", interactiveWidget: "resizes-content" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${display.variable} ${accents.variable} ${devanagari.variable} ${malayalam.variable} ${text.variable} ${textExt.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <VisitBar />
        <LeadDialog />
        <ChatLauncher />
        <JsonLd data={business} />
      </body>
    </html>
  );
}
