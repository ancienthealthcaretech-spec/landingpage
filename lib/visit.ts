"use client";

import { useSyncExternalStore } from "react";
import { categories, type Treatment } from "./treatments";

// The visitor's chosen treatments, remembered in their own browser only.
const KEY = "ahc-visit";
const all = categories.flatMap((c) => c.items);
const none: Treatment[] = [];
const listeners = new Set<() => void>();
let picked: Treatment[] | null = null;

function read(): Treatment[] {
  if (picked) return picked;
  try {
    const names: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    picked = Array.isArray(names) ? all.filter((t) => names.includes(t.name)) : none;
  } catch {
    picked = none;
  }
  return picked;
}

export function toggle(name: string) {
  const now = read();
  picked = now.some((t) => t.name === name) ? now.filter((t) => t.name !== name) : all.filter((t) => t.name === name || now.includes(t));
  try { localStorage.setItem(KEY, JSON.stringify(picked.map((t) => t.name))); } catch { /* private mode: keep it for this page only */ }
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
export const useVisit = () => useSyncExternalStore(subscribe, read, () => none);

export function treatmentTime(items: Treatment[]) {
  const minutes = items.reduce((n, t) => n + (t.minutes ?? 0), 0);
  const h = Math.floor(minutes / 60), m = minutes % 60;
  return { time: [h && `${h} hr`, m && `${m} min`].filter(Boolean).join(" "), untimed: items.filter((t) => !t.minutes).length };
}
