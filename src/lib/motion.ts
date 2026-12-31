"use client";
import { useSyncExternalStore } from "react";

/** "Pause the water": one switch for all moving decoration, remembered on this device. */
const KEY = "still-water";
const listeners = new Set<() => void>();

function read(): boolean {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false; // storage can be blocked
  }
}

let still: boolean | null = null;
export const isStill = () => (still ??= read());

export function setStill(value: boolean) {
  still = value;
  try {
    localStorage.setItem(KEY, value ? "1" : "0");
  } catch {}
  listeners.forEach((l) => l());
}

export function onStillChange(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export const useStill = () => useSyncExternalStore(onStillChange, isStill, () => false);
export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
