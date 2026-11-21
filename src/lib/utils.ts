import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(amount: number, currency = "LKR"): string {
  return new Intl.NumberFormat("en-LK", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
  }).format(amount / 100);
}

export function formatDate(dateStr: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(dateStr));
}

export function difficultyLabel(d: string): string {
  const map: Record<string, string> = {
    EASY: "Easy",
    MODERATE: "Moderate",
    HARD: "Hard",
    EXTREME: "Extreme",
  };
  return map[d] ?? d;
}

export function difficultyColor(d: string): string {
  const map: Record<string, string> = {
    EASY: "text-leaf-green",
    MODERATE: "text-sun-yellow",
    HARD: "text-orange-500",
    EXTREME: "text-red-500",
  };
  return map[d] ?? "text-gray-400";
}

export function getWhatsAppUrl(phone: string, message: string): string {
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
