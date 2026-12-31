import { describe, expect, it } from "vitest";
import { day, discount, duration, guests, jsonLd, money, time, whatsapp } from "@/lib/format";
import { bookUrl, parseSelection, safeNext } from "@/lib/selection";
import type { Offer } from "@/lib/types";

describe("safeNext", () => {
  it.each(["/book?package=classic&date=2027-01-05", "/account", "/"])("keeps %s", (path) => {
    expect(safeNext(path)).toBe(path);
  });
  it.each([
    "https://evil.example",
    "//evil.example",
    "/\\evil.example",
    "/\t/evil.example",
    "javascript:alert(1)",
    "book",
    "",
    null,
  ])("refuses %j", (path) => {
    expect(safeNext(path)).toBe("/account");
  });
});

describe("selection", () => {
  it("survives the trip through the address bar", () => {
    const choice = { package: "classic", activities: ["a-b", "c"], date: "2027-01-05", slot: "08:00", promo: "NY10" };
    expect(parseSelection(new URLSearchParams(bookUrl(choice).split("?")[1]))).toEqual(choice);
  });
  it("drops anything malformed", () => {
    const bad = { package: "<script>", activity: ["ok", "ok", "../x"], date: "tomorrow", slot: "8", promo: "a b" };
    expect(parseSelection(bad)).toEqual({ package: "", activities: ["ok"], date: "", slot: "", promo: "" });
  });
  it("has a clean address when nothing is chosen", () => expect(bookUrl({})).toBe("/book"));
});

describe("format", () => {
  it("shows money the way people read it", () => {
    expect(money(450000, "LKR")).toBe("Rs 4,500");
    expect(money(3550, "USD")).toBe("USD 35.50");
  });
  it("shows times and lengths", () => {
    expect([time("08:00"), time("12:00"), time("14:30"), time("00:15")]).toEqual(["8 am", "12 pm", "2:30 pm", "12:15 am"]);
    expect([duration(45), duration(60), duration(90), duration(360)]).toEqual(["45 min", "1 hour", "1 h 30 min", "6 hours"]);
  });
  it("never shifts a trip date by a day", () => expect(day("2027-01-05")).toContain("5 January 2027"));
  it("counts guests", () => expect([guests(1, 0), guests(2, 1)]).toEqual(["1 adult", "2 adults, 1 child"]));
  it("describes offers", () => {
    const offer = (o: Partial<Offer>) => discount(o as Offer);
    expect(offer({ discount_type: "PERCENT", discount_value: 10 })).toBe("10% off");
    expect(offer({ discount_type: "FIXED", discount_value: 1500 })).toBe("Rs 1,500 off");
    expect(offer({ discount_type: "PERCENT", discount_value: 0 })).toBe("");
  });
  it("turns local numbers into WhatsApp links", () => {
    expect(whatsapp("077 123 4567", "Hi there")).toBe("https://wa.me/94771234567?text=Hi%20there");
    expect(whatsapp("+94 77 123 4567", "")).toContain("/94771234567?");
  });
  it("cannot be broken out of a script tag", () => {
    expect(jsonLd({ a: "</script><script>alert(1)</script>" })).not.toContain("<");
  });
});
