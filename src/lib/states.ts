/** U.S. states + D.C. Landing pages (/treatment-areas/[state]) are built only for served states. */

export type State = { name: string; slug: string; abbr: string };

const raw: [string, string][] = [
  ["Colorado", "CO"],
  ["Connecticut", "CT"],
  ["Maryland", "MD"],
  ["Missouri", "MO"],
  ["Virginia", "VA"],
];

/** Every U.S. state + D.C. (used by the availability checker's dropdown). */
export const allStates: State[] = raw.map(([name, abbr]) => ({
  name,
  abbr,
  slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
}));

/**
 * States where TRT Boost currently provides care. Only list a state here once
 * licensed prescribers and a compliant pharmacy are in place for it.
 */
export const SERVED_STATE_ABBRS = ["VA", "MD", "CT", "CO", "MO"] as const;

export const states: State[] = allStates.filter((s) =>
  (SERVED_STATE_ABBRS as readonly string[]).includes(s.abbr),
);

/** "Virginia, Maryland, Connecticut, Colorado, and Missouri" */
export const servedStatesSentence = (() => {
  const names = SERVED_STATE_ABBRS.map(
    (a) => allStates.find((s) => s.abbr === a)!.name,
  );
  return `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
})();

export function isServed(slug: string): boolean {
  return states.some((s) => s.slug === slug);
}

export function getState(slug: string): State | undefined {
  return states.find((s) => s.slug === slug);
}
