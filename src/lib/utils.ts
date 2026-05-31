import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(amount: number, currency = "€"): string {
  return `${currency}${amount.toFixed(2).replace(".00", "")}`;
}

export function formatPhone(phone: string): string {
  return phone.replace(/(\+\d{2})\s?(\d+)\s?(\d+)\s?(\d+)\s?(\d+)/, "$1 $2 $3 $4 $5");
}
