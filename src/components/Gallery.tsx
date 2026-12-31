"use client";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRef, useState } from "react";
import type { MediaItem } from "@/lib/types";
import { Photo } from "./Photo";

export function Gallery({ items }: { items: MediaItem[] }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [all, setAll] = useState(false);
  const shown = all ? items : items.slice(0, 5);
  // An odd number of small photos would leave a gap, so the last one is made wide.
  const wide = (i: number) => i > 0 && i === shown.length - 1 && shown.length % 2 === 0;
  const current = items[index];
  const step = (by: number) => setIndex((i) => (i + by + items.length) % items.length);

  return (
    <>
      <ul className="grid grid-cols-2 gap-1.5 md:grid-cols-4">
        {shown.map((m, i) => (
          <li key={m.id} className={i === 0 ? "col-span-2 row-span-2" : wide(i) ? "col-span-2" : ""}>
            <button
              type="button"
              aria-label={`Open photo: ${m.alt || m.caption || i + 1}`}
              className={`relative block w-full overflow-hidden ${wide(i) ? "aspect-[2/1]" : "aspect-square"}`}
              onClick={() => {
                setIndex(i);
                viewer.current?.showModal();
              }}
            >
              <Photo src={m.url} alt="" sizes={i === 0 || wide(i) ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"} />
            </button>
          </li>
        ))}
      </ul>
      {!all && items.length > shown.length && (
        <button type="button" className="btn btn-line mt-6" onClick={() => setAll(true)}>
          Show all {items.length} photos
        </button>
      )}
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
