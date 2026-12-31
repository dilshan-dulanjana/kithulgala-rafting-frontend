"use client";
import { Menu, UserRound, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSession } from "@/lib/session";

const LINKS = [
  ["Packages", "/#packages"],
  ["Activities", "/#activities"],
  ["Offers", "/#events"],
  ["Gallery", "/#gallery"],
  ["Find us", "/#contact"],
];

/** `overHero`: see-through until the page scrolls, so the hero photo reaches the top of the screen. */
export function Header({ overHero = false }: { overHero?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!overHero) return;
    const update = () => setScrolled(scrollY > 24);
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, [overHero]);
  const { status, customer } = useSession();
  const menu = useRef<HTMLDialogElement>(null);
  const account = status === "in" ? "/account" : "/login";
  const accountLabel = status === "in" ? (customer?.name.split(" ")[0] ?? "Account") : "Sign in";
  const close = () => menu.current?.close();

  return (
    <header className={`sticky top-0 z-40 text-foam transition-colors duration-300 ${overHero && !scrolled ? "bg-transparent" : "bg-ink"}`}>
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-display text-2xl leading-none font-extrabold">
          Kithulgala Rafting
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 font-semibold lg:flex">
          {LINKS.map(([label, href]) => (
            <Link key={href} href={href} className="hover:text-helmet">
              {label}
            </Link>
          ))}
          <Link href={account} className="flex items-center gap-2 hover:text-helmet">
            <UserRound size={20} aria-hidden="true" /> {accountLabel}
          </Link>
          <Link href="/book" className="btn btn-main min-h-11 px-5 text-base">
            Book a trip
          </Link>
        </nav>
        <div className="flex items-center lg:hidden">
          <Link href={account} aria-label={accountLabel} className="grid size-12 place-items-center">
            <UserRound size={24} aria-hidden="true" />
          </Link>
          <button
            type="button"
            aria-label="Open menu"
            className="-mr-3 grid size-12 place-items-center"
            onClick={() => menu.current?.showModal()}
          >
            <Menu size={26} aria-hidden="true" />
          </button>
        </div>
      </div>
      <dialog
        ref={menu}
        aria-label="Menu"
        className="m-0 ml-auto h-dvh max-h-none w-[min(22rem,88vw)] max-w-none bg-ink p-5 text-foam"
        onClick={(e) => e.target === menu.current && close()}
      >
        <div className="flex justify-end">
          <button type="button" aria-label="Close menu" className="grid size-12 place-items-center" onClick={close}>
            <X size={26} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile" className="mt-4 flex flex-col gap-1 font-display text-4xl font-extrabold">
          {[...LINKS, [status === "in" ? "My bookings" : "Sign in", account]].map(([label, href]) => (
            <Link key={href} href={href} onClick={close} className="py-3 leading-none">
              {label}
            </Link>
          ))}
        </nav>
        <Link href="/book" onClick={close} className="btn btn-main mt-8 w-full">
          Book a trip
        </Link>
      </dialog>
    </header>
  );
}
