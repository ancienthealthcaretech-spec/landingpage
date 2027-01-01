import { EnquiryForm } from "./EnquiryForm";
import { site } from "@/lib/site";

type Props = { heading?: "h1" | "h2"; title?: string; text?: string; topic?: string };

export function Booking({
  heading: H = "h2",
  title = "Begin your wellness journey today",
  text = "Tell us what you need and when suits you. We will confirm your appointment with you directly.",
  topic = "Ayurvedic consultation",
}: Props) {
  return (
    <section className="booking" id="book">
      <div className="wrap">
        <div>
          <H>{title}</H>
          <p>{text}</p>
          <dl>
            <dt>Phone</dt><dd><a href={site.phone.href}>{site.phone.label}</a></dd>
            <dt>WhatsApp</dt><dd><a href={site.whatsappLink}>Start a chat</a></dd>
            <dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
            <dt>Instagram</dt><dd><a href={site.instagram.href}>{site.instagram.label}</a></dd>
            <dt>Address</dt>
            <dd>
              {site.address.street && `${site.address.street}, `}{site.address.town}, {site.address.city}, {site.address.state} {site.address.pin}
              {!site.address.street && <> <mark>Placeholder: street and PIN code</mark></>}
              {site.mapsLink && <> <a href={site.mapsLink}>Get directions</a></>}
            </dd>
            <dt>Hours</dt><dd>{site.hours?.label ?? <mark>Placeholder: opening hours</mark>}</dd>
          </dl>
        </div>
        <EnquiryForm topic={topic} />
        {site.mapsEmbed && (
          <div className="map">
            <iframe
              src={site.mapsEmbed}
              title={`Map showing ${site.name} in ${site.address.town}`}
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        )}
      </div>
    </section>
  );
}
