/**
 * What the visitor chose, kept in the address bar: /book?package=classic&date=2027-01-05
 * It survives the trip through sign-in, a refresh and a shared link.
 */
export interface Selection {
  package: string;
  activities: string[];
  date: string;
  slot: string;
  promo: string;
}

const SLUG = /^[a-z0-9-]{1,160}$/;

type Query = URLSearchParams | Record<string, string | string[] | undefined>;

export function parseSelection(query: Query): Selection {
  const all = (key: string): string[] => {
    if (query instanceof URLSearchParams) return query.getAll(key);
    const value = query[key];
    return value === undefined ? [] : Array.isArray(value) ? value : [value];
  };
  const one = (key: string, pattern: RegExp) => all(key).find((v) => pattern.test(v)) ?? "";
  return {
    package: one("package", SLUG),
    activities: [...new Set(all("activity").filter((v) => SLUG.test(v)))].slice(0, 20),
    date: one("date", /^\d{4}-\d{2}-\d{2}$/),
    slot: one("slot", /^\d{2}:\d{2}$/),
    promo: one("promo", /^[A-Za-z0-9_-]{3,30}$/),
  };
}

export function bookUrl(selection: Partial<Selection>): string {
  const query = new URLSearchParams();
  if (selection.package) query.set("package", selection.package);
  selection.activities?.forEach((slug) => query.append("activity", slug));
  if (selection.date) query.set("date", selection.date);
  if (selection.slot) query.set("slot", selection.slot);
  if (selection.promo) query.set("promo", selection.promo);
  const text = query.toString();
  return text ? `/book?${text}` : "/book";
}

/**
 * Where to go after sign-in. Only a path on this site is accepted: "//evil.com" or
 * "/\evil.com" would send a freshly signed-in customer to another site.
 */
export function safeNext(next: string | null | undefined, fallback = "/account"): string {
  if (!next || !next.startsWith("/") || /[\\\u0000-\u001f]/.test(next)) return fallback;
  const url = new URL(next, "http://site.invalid");
  if (url.origin !== "http://site.invalid" || next.startsWith("//")) return fallback;
  return url.pathname + url.search + url.hash;
}

export const loginUrl = (next: string, page: "/login" | "/register" = "/login") =>
  `${page}?next=${encodeURIComponent(next)}`;
