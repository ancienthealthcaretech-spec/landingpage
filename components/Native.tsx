export type NativeName = readonly [text: string, lang: "sa" | "ml"];

/** A name in its own script: Sanskrit in Devanagari, Malayalam in Malayalam. */
export function Native({ of }: { of?: NativeName }) {
  return of ? <span className="native" lang={of[1]}>{of[0]}</span> : null;
}
