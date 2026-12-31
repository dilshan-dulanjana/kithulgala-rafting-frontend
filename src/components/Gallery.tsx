"use client";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRef, useState, type CSSProperties } from "react";
import { reducedMotion } from "@/lib/motion";
import type { MediaItem } from "@/lib/types";
import { Photo } from "./Photo";

export function Gallery({ items }: { items: MediaItem[] }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const current = items[index];
  const step = (by: number) => setIndex((i) => (i + by + items.length) % items.length);

  const drift = (way: number) => {
    const s = strip.current;
    s?.scrollBy({ left: way * s.clientWidth * 0.7, behavior: reducedMotion() ? "auto" : "smooth" });
  };

  return (
    <>
      <ul
        ref={strip}
        className="no-bar flex snap-x scroll-px-5 items-start gap-3 overflow-x-auto px-5 pb-2 sm:gap-5 sm:scroll-px-8 sm:px-8 xl:scroll-px-[calc((100vw-72rem)/2+2rem)] xl:px-[calc((100vw-72rem)/2+2rem)]"
      >
        {items.map((m, i) => (
          <li
            key={m.id}
            className={`h-(--tall) w-[min(80vw,calc(var(--tall)*var(--shape)))] shrink-0 snap-start [--tall:18rem] sm:[--tall:26rem] ${i % 2 ? "mt-16 sm:mt-28" : "mb-16 sm:mb-28"}`}
            // Every photo keeps its own shape, within reason.
            style={{ "--shape": Math.min(Math.max(m.width / m.height || 1.4, 0.7), 1.6) } as CSSProperties}
          >
            <button
              type="button"
              aria-label={`Open photo: ${m.alt || m.caption || i + 1}`}
              className="group relative block size-full overflow-hidden rounded-md"
              onClick={() => {
                setIndex(i);
                viewer.current?.showModal();
              }}
            >
              <Photo
                src={m.url}
                alt=""
                sizes="(min-width: 640px) 42rem, 29rem"
                className="transition-transform duration-700 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>
      <div className="wrap mt-4 hidden gap-3 md:flex">
        <button type="button" aria-label="Earlier photos" className="btn btn-line w-14 px-0" onClick={() => drift(-1)}>
          <ChevronLeft aria-hidden="true" />
        </button>
        <button type="button" aria-label="More photos" className="btn btn-line w-14 px-0" onClick={() => drift(1)}>
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      <dialog
        ref={viewer}
        aria-label="Photo viewer"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink p-0 text-foam"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="relative flex-1">
              <Photo src={current.url} alt={current.alt} sizes="100vw" className="object-contain!" />
            </div>
            <div className="flex items-center gap-2 p-3">
              <p className="flex-1 text-base" aria-live="polite">
                {current.caption || current.alt}
              </p>
              {items.length > 1 && (
                <>
                  <button type="button" aria-label="Previous photo" className="grid size-12 place-items-center" onClick={() => step(-1)}>
                    <ChevronLeft aria-hidden="true" />
                  </button>
                  <button type="button" aria-label="Next photo" className="grid size-12 place-items-center" onClick={() => step(1)}>
                    <ChevronRight aria-hidden="true" />
                  </button>
                </>
              )}
              <button type="button" aria-label="Close photo" className="grid size-12 place-items-center" onClick={() => viewer.current?.close()}>
                <X aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
