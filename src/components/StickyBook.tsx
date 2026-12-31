"use client";
import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

/** Phones only: appears once the hero's own button has scrolled away. */
export function StickyBook({ whatsappUrl }: { whatsappUrl: string }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("hero-actions");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) =>
      setShown(!entry.isIntersecting && entry.boundingClientRect.top < 0),
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      inert={!shown}
      className={`fixed inset-x-0 bottom-0 z-30 flex gap-3 border-t border-reed bg-mist px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform md:hidden ${shown ? "" : "translate-y-full"}`}
    >
      <Link href="/book" className="btn btn-main flex-1">
        Book a trip
      </Link>
      {whatsappUrl && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ask on WhatsApp"
          className="btn btn-line w-14 px-0"
        >
          <MessageCircle aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
