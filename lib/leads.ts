import { site } from "./site";

export type Lead = { name: string; phone: string; topic: string; from: "form" | "chat" };

/** Saves a copy to the centre's private Google Sheet, once `leadSheet` is set. The message to WhatsApp does not depend on it. */
export function saveLead(lead: Lead) {
  if (!site.leadSheet) return;
  const body = JSON.stringify({ ...lead, page: location.pathname });
  // Google's reply cannot be read from another website, so there is nothing to wait for.
  fetch(site.leadSheet, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain" }, body }).catch(() => {});
}

export const privacy = site.leadSheet
  ? "We save your name, number and topic privately, and use them only to reply to you."
  : "We use your details only to reply to you. This website does not store them.";

export const phoneOk = (s: string) => { const n = s.replace(/\D/g, "").length; return n >= 10 && n <= 15; };
