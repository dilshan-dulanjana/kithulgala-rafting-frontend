import type { Activity, Audience, Offer, Package } from "./types";

export function money(minor: number, currency: string): string {
  const amount = minor / 100;
  const digits = Number.isInteger(amount) ? 0 : 2;
  const text = amount.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
  return `${currency === "LKR" ? "Rs" : currency} ${text}`;
}

/** Trip dates are plain calendar days, so they are formatted in UTC to never shift by one. */
export function day(iso: string, style: "short" | "long" = "long"): string {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: style === "long" ? "long" : "short",
    ...(style === "long" ? { year: "numeric" } : {}),
    timeZone: "UTC",
  }).format(new Date(`${iso.slice(0, 10)}T00:00:00Z`));
}

/** "14:00" -> "2 pm", "08:30" -> "8:30 am" */
export function time(slot: string): string {
  const [h, m] = slot.split(":").map(Number);
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "am" : "pm"}`;
}

export function duration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (!h) return `${m} min`;
  return m ? `${h} h ${m} min` : `${h} ${h === 1 ? "hour" : "hours"}`;
}

export function packagePrice(pkg: Package, audience: Audience, age: "ADULT" | "CHILD" = "ADULT") {
  return pkg.pricing.find((p) => p.audience === audience && p.age_group === age && p.amount > 0);
}

export const activityPrice = (a: Activity, audience: Audience) => ({
  amount: audience === "LOCAL" ? a.price_local : a.price_foreign,
  currency: audience === "LOCAL" ? "LKR" : "USD",
});

export function discount(offer: Offer): string {
  if (!offer.discount_value) return "";
  return offer.discount_type === "PERCENT"
    ? `${offer.discount_value}% off`
    : `${money(offer.discount_value * 100, "LKR")} off`;
}

export const guests = (adults: number, children: number) =>
  [
    `${adults} ${adults === 1 ? "adult" : "adults"}`,
    children ? `${children} ${children === 1 ? "child" : "children"}` : "",
  ]
    .filter(Boolean)
    .join(", ");

export const whatsapp = (number: string, text: string) =>
  `https://wa.me/${number.replace(/\D/g, "").replace(/^0/, "94")}?text=${encodeURIComponent(text)}`;

/** JSON inside a <script>: "<" is escaped so content can never close the tag. */
export const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
