import Link from "next/link";

export default function NotFound() {
  return (
    <section className="title lost">
      <div className="wrap">
        <h1>We could not find that page</h1>
        <p>The link may be old or mistyped.</p>
        <Link className="btn gold" href="/">Go to the home page</Link>
      </div>
    </section>
  );
}
