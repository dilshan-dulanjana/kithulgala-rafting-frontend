"use client";
import { useEffect, useRef } from "react";
import { Raft } from "./Raft";

/** Rides the river as the page scrolls: the raft stays level with the middle of the screen. */
export function RiverRaft({ course, height }: { course: string; height: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const raft = ref.current;
    const river = raft?.parentElement;
    if (!raft || !river) return;
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", course);
    const length = path.getTotalLength();
    let frame = 0;
    const place = () => {
      frame = 0;
      const box = river.getBoundingClientRect();
      const y = Math.min(Math.max((innerHeight * 0.55 - box.top) / box.height, 0.03), 0.97) * height;
      // The course only ever runs down, so the point at this height is found by halving.
      let [low, high] = [0, length];
      for (let i = 0; i < 14; i++) {
        const middle = (low + high) / 2;
        if (path.getPointAtLength(middle).y < y) low = middle;
        else high = middle;
      }
      const [sx, sy] = [box.width / 100, box.height / height];
      const here = path.getPointAtLength(low);
      const ahead = path.getPointAtLength(low + 2);
      const angle = Math.atan2((ahead.y - here.y) * sy, (ahead.x - here.x) * sx) * (180 / Math.PI) + 90;
      raft.style.transform = `translate(${here.x * sx}px, ${here.y * sy}px) translate(-50%, -50%) rotate(${angle}deg)`;
      raft.style.opacity = "1";
    };
    const ask = () => {
      frame ||= requestAnimationFrame(place);
    };
    const sized = new ResizeObserver(ask);
    sized.observe(river);
    addEventListener("scroll", ask, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      sized.disconnect();
      removeEventListener("scroll", ask);
    };
  }, [course, height]);
  return (
    <div ref={ref} aria-hidden="true" className="absolute top-0 left-0 opacity-0">
      <Raft crew={6} className="w-8 overflow-visible sm:w-14" />
    </div>
  );
}
