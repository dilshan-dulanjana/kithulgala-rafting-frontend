import type { Metadata } from "next";
import { Shell } from "@/components/Shell";
import { getSettings } from "@/lib/content";

const BUSINESS = "Kithulgala Rafting"; // the registered name, if it is different
const UPDATED = "31 December 2026"; // change this whenever the wording changes

export const metadata: Metadata = {
  title: "Privacy notice",
  description: `What ${BUSINESS} stores about you when you book, why, and how to have it corrected or deleted.`,
  alternates: { canonical: "/privacy" },
};

/** Describes what the platform really stores. Update it when a form, cookie or outside service changes. */
export default async function PrivacyPage() {
  const { email, phone_number: phone, address } = await getSettings();
  return (
    <Shell>
      <article className="mx-auto max-w-3xl px-5 py-12">
        <h1>Privacy notice</h1>
        <p className="mt-5 text-moss">Last updated {UPDATED}</p>
        <div className="rich mt-10 text-lg">
          <p>This page explains what {BUSINESS} stores about you, and why.</p>

          <h2>What we store</h2>
          <ul>
            <li>
              <strong>Account:</strong> your name, email, phone number, and whether you live in Sri Lanka. We cannot read
              your password.
            </li>
            <li>
              <strong>Bookings:</strong> your trip, group size, price, payments and notes. We do not take card details on
              this website.
            </li>
            <li>
              <strong>Reviews:</strong> we may show your review and name on this website.
            </li>
            <li>
              <strong>Security records:</strong> your IP address, browser type, sign-ins and booking changes.
            </li>
          </ul>
          <p>
            If you tell us about an injury or a non-swimmer, we use it to keep your group safe. For children, we ask only
            how many are coming.
          </p>

          <h2>Why we use it</h2>
          <p>
            We use your details to run your booking, contact you about it, keep business records and protect this website.
            We do not sell them or use them for advertising.
          </p>

          <h2>Who can see it</h2>
          <p>
            Our booking staff, and the companies that run our website, database and email for us. Some of them may be
            outside Sri Lanka. If we message you on WhatsApp, its privacy policy applies too. We also share details when
            the law requires it.
          </p>

          <h2>Cookies and videos</h2>
          <p>
            One cookie keeps you signed in, for up to 14 days after your last visit. Your browser also remembers that you
            signed in and whether you paused the moving water. We do not use advertising or analytics cookies. YouTube
            receives your IP address when one of its videos loads, and may store more if you play it.
          </p>

          <h2>Your choices</h2>
          <p>
            Ask us at any time to show, correct or delete your details. We keep them until you ask us to delete them. The
            law may require us to keep some records longer, and backups may hold deleted details for a short time.
          </p>
          <p>
            The law may give you other rights too, including Sri Lanka&apos;s Personal Data Protection Act, No. 9 of
            2022.
          </p>

          <h2>Contact us</h2>
          {email || phone ? (
            <ul>
              {email && (
                <li>
                  Email: <a href={`mailto:${email}`}>{email}</a>
                </li>
              )}
              {phone && (
                <li>
                  Phone: <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>
                </li>
              )}
              {address && <li>Address: {address}</li>}
            </ul>
          ) : (
            <p>Speak to our staff at the rafting center{address && `, ${address}`}.</p>
          )}
        </div>
      </article>
    </Shell>
  );
}
