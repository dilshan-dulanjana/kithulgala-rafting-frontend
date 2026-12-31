import type { Metadata } from "next";
import { BookingForm } from "@/components/BookingForm";
import { Shell } from "@/components/Shell";
import { getActivities, getPackages } from "@/lib/content";
import { parseSelection } from "@/lib/selection";

export const metadata: Metadata = { title: "Book your trip", robots: { index: false } };

export default async function BookPage({ searchParams }: PageProps<"/book">) {
  const [query, packages, activities] = await Promise.all([searchParams, getPackages(), getActivities()]);
  // "en-CA" formats as YYYY-MM-DD; trips follow the calendar in Sri Lanka.
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Colombo" }).format(new Date());
  return (
    <Shell>
      <BookingForm initial={parseSelection(query)} packages={packages} activities={activities} today={today} />
    </Shell>
  );
}
