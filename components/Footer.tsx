import Link from "next/link";
import { programmes } from "@/lib/programmes";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <p className="wish">
          <span lang="sa"><i>सर्वे भवन्तु सुखिनः</i> <i>सर्वे सन्तु निरामयाः</i></span>
          May all be happy. May all be free from illness.
        </p>
        <div className="sign">
          <img src="/logo-small.webp" alt="AHC logo" width={143} height={210} loading="lazy" />
          <p>{site.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <Link href="/">Home</Link>
          {programmes.map((p) => <Link key={p.href} href={p.href}>{p.name}</Link>)}
          {nav.slice(1).map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          <Link href={site.doctor.path}>{site.doctor.name}</Link>
          <Link href="/treatments/">All treatments</Link>
          <Link href="/dosha-quiz/">Dosha quiz</Link>
          <Link href="/ayurvedic-clinic-in-trivandrum/">Visit from Trivandrum</Link>
        </nav>
        <address>
          <span>{site.address.street && `${site.address.street}, `}{site.address.town}, {site.address.city}, {site.address.state}{site.address.pin && ` ${site.address.pin}`}</span>
          {site.hours && <span>{site.hours.label}</span>}
          <a href={site.phone.href}>{site.phone.label}</a>
          <a href={site.whatsappLink}>WhatsApp</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.instagram.href}>{site.instagram.label}</a>
          <a href={site.doctor.instagram.href}>{site.doctor.instagram.label}</a>
          {site.googleReviewLink && <a href={site.googleReviewLink}>Review us on Google</a>}
        </address>
        <small>
          This website gives general wellness information. It does not replace a consultation, diagnosis or
          emergency care. Please do not stop prescribed medicines without speaking to your doctor.
        </small>
      </div>
    </footer>
  );
}
