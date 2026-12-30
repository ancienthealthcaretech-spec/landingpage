"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { programmes } from "@/lib/programmes";
import { nav, site } from "@/lib/site";
import { therapies } from "@/lib/therapies";
import { openChat } from "./ChatLauncher";
import { Native } from "./Native";

const icons = {
  leaf: "M12 21V10M12 14C6 14 4 10 4 5c5 0 8 3 8 9Zm0 2c5 0 8-3 8-8-5 0-8 3-8 8Z",
  arch: "M4 20v-7a8 8 0 0 1 16 0v7M9 20v-6a3 3 0 0 1 6 0v6M3 20h18",
  phone: "M7 4 9.5 4 11 8.5 9 10a11 11 0 0 0 5 5l1.5-2 4.5 1.500V17c0 1.7-1.3 3-3 3C10.8 20 4 13.2 4 7c0-1.7 1.3-3 3-3Z",
  ask: "M12 3c3 3.5 4 5.6 4 7.5a4 4 0 0 1-8 0C8 8.600 9 6.500 12 3ZM4 16h16c-1 3-4 5-8 5s-7-2-8-5Z",
  chat: "M4 20l1.3-4A8 8 0 1 1 8.3 19ZM9 9.500c0 3 2.5 5.5 5.5 5.500l.8-1.7-1.9-1-.9.800a4 4 0 0 1-1.6-1.600l.8-.9-1-1.900Z",
};
const Icon = ({ name }: { name: keyof typeof icons }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={icons[name]} /></svg>
);

export function Header() {
  const [open, setOpen] = useState(false);
  const [small, setSmall] = useState(false);
  const path = usePathname();

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    // Two thresholds, so the header does not flicker at the edge.
    const onScroll = () => setSmall((s) => scrollY > (s ? 20 : 120));
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", close);
    document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", close); document.body.style.overflow = ""; };
  }, [open]);

  const here = (href: string) => (path === href || (href !== "/" && path.startsWith(href)) ? "page" as const : undefined);
  // Dropping focus closes the desktop panel after a choice.
  const chosen = () => { setOpen(false); (document.activeElement as HTMLElement | null)?.blur(); };
  const link = (href: string, label: React.ReactNode) => <Link key={href} href={href} aria-current={here(href)} onClick={chosen}>{label}</Link>;

  const programmeLinks = programmes.map((p) => link(p.href, <><b>{p.name}</b><span>{p.title}</span></>));
  const therapyLinks = therapies.map((t) => link(`/therapies/${t.slug}/`, <>{t.name}<Native of={t.native} /></>));
  const panels: Record<string, React.ReactNode> = {
    "/programmes/": <div className="drop two">{programmeLinks}</div>,
    "/therapies/": <div className="drop">{therapyLinks}{link("/treatments/", <b>All treatments</b>)}</div>,
  };

  return (
    <>
      <aside className="strip" aria-label="Location and phone">
        <div className="wrap">
          <span>{site.descriptor}, {site.address.town}, {site.address.city}</span>
          <a href={site.phone.href}>Call {site.phone.label}</a>
        </div>
      </aside>

      <header className={small ? "top small" : "top"}>
        <div className="wrap">
          <nav className="left" aria-label="Main">
            {nav.slice(0, 3).map((n) => <div key={n.href}>{link(n.href, n.label)}{panels[n.href]}</div>)}
          </nav>
          <Link className="crest" href="/" aria-label={`${site.name}, home`} onClick={chosen}>
            <img src="/logo-small.webp" alt="" width={143} height={210} />
            <span>{site.name}</span>
          </Link>
          <Link className="wordmark" href="/" tabIndex={-1} aria-hidden onClick={chosen}>{site.name}<small>{site.address.town}</small></Link>
          <nav className="right" aria-label="More">
            {link("/about/", "About")}{link(site.doctor.path, "Doctor")}{link("/contact/", "Contact")}
            <Link className="btn green" href="/contact/" data-lead="" onClick={chosen}>Book a visit</Link>
          </nav>
          <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            <span aria-hidden />{open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      <nav id="menu" className="menu-all" hidden={!open} aria-label="Menu">
        {link("/", "Home")}
        <div className="m-programmes">{programmeLinks}</div>
        <details>
          <summary>Therapies</summary>
          <div className="m-therapies">{therapyLinks}</div>
          {link("/therapies/", "See all therapies")}
        </details>
        {link("/treatments/", "All treatments")}
        {link("/dosha-quiz/", "Dosha quiz")}
        {nav.slice(2).map((n) => link(n.href, n.label))}
        {link(site.doctor.path, `Meet ${site.doctor.name}`)}
        {link("/ayurvedic-clinic-in-trivandrum/", "How to reach us")}
        <Link className="btn gold" href="/contact/" data-lead="" onClick={chosen}>Book a consultation</Link>
      </nav>

      <nav className="tabs" aria-label="Quick links">
        {link("/therapies/", <><Icon name="leaf" />Therapies</>)}
        {link("/programmes/", <><Icon name="arch" />Programmes</>)}
        <a className="chat" href={site.whatsappLink}><span><Icon name="chat" /></span>WhatsApp</a>
        <button aria-haspopup="dialog" onClick={() => dispatchEvent(new Event(openChat))}><Icon name="ask" />Ask us</button>
        <a href={site.phone.href}><Icon name="phone" />Call</a>
      </nav>
    </>
  );
}
