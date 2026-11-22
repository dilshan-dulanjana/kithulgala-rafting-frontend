"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

interface Turnstile {
  render(container: HTMLElement, options: {
    sitekey: string;
    theme: "dark";
    size: "compact";
    callback: (token: string) => void;
    "expired-callback": () => void;
    "error-callback": () => void;
  }): string;
  remove(id: string): void;
}

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export default function BookingChallenge({ onToken }: { onToken: (token: string) => void }) {
  const container = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const { turnstile } = window as Window & { turnstile?: Turnstile };
    if (!ready || !siteKey || !turnstile || !container.current) return;

    const id = turnstile.render(container.current, {
      sitekey: siteKey,
      theme: "dark",
      size: "compact",
      callback: (token) => {
        setFailed(false);
        onToken(token);
      },
      "expired-callback": () => onToken(""),
      "error-callback": () => {
        setFailed(true);
        onToken("");
      },
    });
    return () => turnstile.remove(id);
  }, [ready, onToken]);

  if (!siteKey) {
    return <p className="text-cream/70 text-sm">Online verification is unavailable. <a className="underline" href="#contact">Contact us to book.</a></p>;
  }

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => setReady(true)}
        onError={() => setFailed(true)}
      />
      <div ref={container} />
      {failed && <p role="status" className="text-red-400 text-sm">Could not load booking verification. Refresh or contact us to book.</p>}
    </>
  );
}
