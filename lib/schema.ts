import { site } from "./site";

export const doctor = {
  "@type": "Person",
  "@id": `${site.url}${site.doctor.path}#doctor`,
  name: site.doctor.name,
  url: site.url + site.doctor.path,
  jobTitle: "Ayurvedic doctor",
  honorificSuffix: site.doctor.qualifications,
  knowsAbout: ["Ayurveda", "Yoga"],
  sameAs: [site.doctor.instagram.href],
  worksFor: { "@id": `${site.url}/#clinic` },
  ...(site.doctor.photo && { image: `${site.url}/images/${site.doctor.photo}-1280.webp` }),
};

/** Business details for search engines. Google needs the address before it can use them for local results. */
export const business = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": `${site.url}/#clinic`,
  name: site.name,
  slogan: site.tagline,
  url: site.url,
  logo: `${site.url}/icon.png`,
  image: `${site.url}/opengraph-image.jpg`,
  telephone: site.phone.href.replace("tel:", ""),
  email: site.email,
  sameAs: [site.instagram.href],
  employee: doctor,
  address: {
    "@type": "PostalAddress",
    ...(site.address.street && { streetAddress: site.address.street }),
    addressLocality: `${site.address.town}, ${site.address.city}`,
    addressRegion: site.address.state,
    ...(site.address.pin && { postalCode: site.address.pin }),
    addressCountry: "IN",
  },
  areaServed: { "@type": "City", name: site.address.city, alternateName: "Trivandrum" },
  ...(site.mapsLink && { hasMap: site.mapsLink }),
  ...(site.hours && { openingHours: site.hours.schema }),
};

export const breadcrumbs = (...trail: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: site.url + path })),
});

/** Set `inList` when the service sits inside another block of data. */
export const service = (name: string, description: string, path: string, inList = false) => ({
  ...(!inList && { "@context": "https://schema.org" }),
  "@type": "Service",
  name, description, url: site.url + path,
  areaServed: [business.areaServed, { "@type": "Country", name: "India" }],
  provider: { "@id": business["@id"], "@type": "MedicalClinic", name: site.name, url: site.url },
});
