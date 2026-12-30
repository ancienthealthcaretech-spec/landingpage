# Ancient Health Care website

Next.js 16 (App Router, TypeScript, plain CSS). Pages: home, programmes (two landing pages), therapies (one page each), treatment list, guides, about, contact, dosha quiz and a page for visitors from Trivandrum.

## Run it

    npm install
    npm run dev        # http://localhost:3000

    npm run build      # writes the finished site to /out
    npm run preview    # serves /out locally

`/out` is plain files, so it can go on Vercel, Netlify, Cloudflare Pages or ordinary web hosting.

## Where to change things

| What | File |
| --- | --- |
| Phone, WhatsApp, email, Instagram, address, hours, domain, doctor | `lib/site.ts` |
| Durations, treatment names, services, notes | `lib/treatments.ts` |
| Therapy page wording and photos | `lib/therapies.ts` |
| Programme names and links | `lib/programmes.ts` |
| Doctor page | `app/dr-amal-bj/page.tsx` |
| Programme comparison and package questions | `app/programmes/page.tsx` |
| Landing page wording | `app/ayurvedic-weight-management-programme/page.tsx`, `app/ayurvedic-postnatal-care/page.tsx` |
| Guide articles | `lib/guides.ts`, `lib/guides-more.ts` |
| Dosha quiz questions and results | `lib/doshas-quiz.ts` |
| Care finder answers | `lib/finder.ts` |
| Season wheel | `lib/seasons.ts` |
| Daily routine and FAQ wording | `components/DayRhythm.tsx`, `components/Faq.tsx` |
| Colours, spacing, layout | `app/globals.css` |
| Photos (each needs `name-640.webp` and `name-1280.webp`) | `public/images` |

## Chat assistant and leads

- The assistant answers only from the website: guides, therapies, programmes, questions, seasons and the research notes in `lib/chat/research.ts`. New guides are picked up on their own. It runs in the visitor's browser, with no AI service and no monthly cost.
- Safety replies (emergencies, self-harm, doses, cures, fees) are in `lib/chat/reply.ts`. Keep them first.
- Words in Malayalam and Hindi that it understands are in `lib/chat/search.ts`.
- To save leads to a Google Sheet, follow the three steps in `google-sheet/leads.gs`.
- After adding Sanskrit or Malayalam text, run `scripts/subset-fonts.py`.

## Before going live

- Do not add "best", "No. 1", cure claims or patient testimonials. The same regulations restrict self-promotion and soliciting.
- Add the street, PIN code, `mapsLink` and `hours` in `lib/site.ts`. Until then the site shows yellow placeholders.
- Add the doctor's council and registration number in `lib/site.ts`. The CCIM telemedicine guidelines (3.2.5) ask for it on the website. Add the photo, experience and languages there too if you want them shown.
- Fees are not on the site or in its code. Keep it that way: NCISM's 2023 ethics regulations restrict public fee lists.
- Keep the weight page to "weight management". Obesity is a scheduled condition under the Drugs and Magic Remedies Act, so do not advertise treating or curing it.
- Have the physician approve the wording in `lib/therapies.ts`, `lib/guides.ts`, `lib/guides-more.ts`, `lib/doshas-quiz.ts`, `lib/finder.ts`, `lib/seasons.ts`, `lib/chat` and `components/DayRhythm.tsx`. It was drafted for the site and is not from the brochure.
- Send one test enquiry. The form writes to `whatsappNumber`, taken from the phone number in the brochure.
- Confirm you may use the brochure photos on a website.
- `kerala-meal`, `herbal-bath` and `newborn-feet` are AI-generated illustrations made in Canva, saved from small previews. Replace them with the full-size downloads, or better, with your own photos.

The pop-up booking form is `components/LeadDialog.tsx`. Any link with `data-lead` opens it. It asks for a name, a phone number and a topic, and the message says which page the person came from.

The enquiry form has no server. It opens WhatsApp or email with the message filled in, and nothing is stored.

Treatments a visitor adds to their visit are remembered only in that visitor's browser.

## Being found on Google

1. Add the address, then deploy to the real domain.
2. Create and verify a Google Business Profile with the same name, address and phone number as the site.
3. Verify the domain in Google Search Console, put the code in `googleVerification`, and submit `/sitemap.xml`.
4. Put the profile's review link in `googleReviewLink`. Ask every visitor, never pay for reviews.

- Add guides one at a time, each with something new to say and its sources listed. Google treats bulk pages with little value as spam.
- Keep one page for the city. Do not copy it for each village or suburb.

## Sanskrit, fonts and the 3D lamp

- Verses, their word meanings and the dosha qualities are in `lib/sanskrit.ts`. Have the physician read them.
- Headings use Gotu (Latin and Devanagari) and Manjari (Malayalam). Both are free to use under the SIL Open Font License.
- The brass lamp is drawn with Three.js in `lib/lamp.ts`. It loads only when a visitor scrolls near it. Without WebGL the section shows its text alone.
# landingpage
