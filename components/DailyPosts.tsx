import Link from "next/link";
import { site } from "@/lib/site";

export function DailyPosts() {
  const { name, qualifications, instagram, path } = site.doctor;
  return (
    <section className="daily">
      <div className="wrap">
        <h2>Meet {name}</h2>
        <div>
          <p>{name}, {qualifications}, is an Ayurvedic doctor and yoga teacher at the centre, and shares a little Ayurveda on Instagram every day.</p>
          <div className="acts">
            <Link className="btn green" href={path}>About {name}</Link>
            <a className="btn line" href={instagram.href}>Follow {instagram.label}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
