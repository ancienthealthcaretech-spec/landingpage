"use client";

import { useState } from "react";
import { enquiryText, online, type Enquiry } from "@/lib/enquiry";
import { programmes } from "@/lib/programmes";
import { privacy, saveLead } from "@/lib/leads";
import { site } from "@/lib/site";
import { services } from "@/lib/treatments";
import { toggle, useVisit } from "@/lib/visit";

/** Three questions only. Everything else is asked in the conversation that follows. */
export function EnquiryForm({ topic }: { topic?: string }) {
  const visit = useVisit();
  const [link, setLink] = useState("");

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const by = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value;
    const entry = Object.fromEntries(new FormData(e.currentTarget)) as Enquiry;
    const text = encodeURIComponent(enquiryText(entry, visit, location.pathname));
    const url = by === "email"
      ? `mailto:${site.email}?subject=${encodeURIComponent("Consultation enquiry")}&body=${text}`
      : `https://wa.me/${site.whatsappNumber}?text=${text}`;
    if (!link) saveLead({ ...entry, from: "form" });
    setLink(url);
    if (by === "email") location.href = url;
    else window.open(url, "_blank", "noopener");
  }

  return (
    <form className="enquiry" onSubmit={submit}>
      {visit.length > 0 && (
        <div className="chosen">
          <b>Your visit</b>
          <ul>
            {visit.map((t) => (
              <li key={t.name}>{t.name}<button type="button" aria-label={`Remove ${t.name}`} onClick={() => toggle(t.name)}>Remove</button></li>
            ))}
          </ul>
        </div>
      )}
      <label>Your name<input name="name" autoComplete="name" required maxLength={80} /></label>
      <label>Phone number<input name="phone" type="tel" autoComplete="tel" required pattern="(\D*\d){10,15}\D*" maxLength={20} title="Enter at least 10 digits, for example 98765 43210" /></label>
      <label>
        I need help with
        <select name="topic" defaultValue={topic}>
          <option>{services[0].title}</option>
          <option>{online}</option>
          {programmes.map((p) => <option key={p.topic}>{p.topic}</option>)}
          {services.slice(1).map((s) => <option key={s.title}>{s.title}</option>)}
          <option>Not sure yet</option>
        </select>
      </label>
      <button className="btn green" value="whatsapp">Send on WhatsApp</button>
      <p className="hint">Not on WhatsApp? <button value="email">Send by email</button> or <a href={site.phone.href}>call us</a>.</p>
      <p className={link ? "hint sent" : "hint"} role="status">
        {link
          ? <><b>One last step:</b> press send in the app that opened, so that we receive your message. <a href={link}>Open it again</a></>
          : privacy}
      </p>
    </form>
  );
}
