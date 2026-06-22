import { OPENING_HOURS } from "./config";
import type { Block } from "./types";

export const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

export const toHHMM = (min: number) =>
  `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;

// Parse a YYYY-MM-DD string as a local date (avoids UTC off-by-one).
export const parseDate = (date: string) => {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(y, m - 1, d);
};

// The open window for a given date, or null if the practice is closed that day.
export function openWindow(date: string): { open: string; close: string } | null {
  return OPENING_HOURS[parseDate(date).getDay()] ?? null;
}

export function isClosedDay(date: string): boolean {
  return openWindow(date) === null;
}

// Is a specific HH:mm time within opening hours for that date?
export function isWithinHours(date: string, time: string): boolean {
  const w = openWindow(date);
  if (!w) return false;
  const t = toMinutes(time);
  return t >= toMinutes(w.open) && t < toMinutes(w.close);
}

// Does a manual block cover this exact time on this date?
function blockCoversTime(block: Block, date: string, time: string): boolean {
  if (block.date !== date) return false;
  if (block.allDay) return true;
  if (!block.start || !block.end) return false;
  const t = toMinutes(time);
  return t >= toMinutes(block.start) && t < toMinutes(block.end);
}

// A time is unavailable if the day is closed, the time is outside hours,
// or a manual block covers it.
export function isTimeBlocked(date: string, time: string, blocks: Block[]): boolean {
  if (!isWithinHours(date, time)) return true;
  return blocks.some((b) => blockCoversTime(b, date, time));
}

// Whether the whole day is unavailable (closed, or an all-day block exists).
export function isDayFullyBlocked(date: string, blocks: Block[]): boolean {
  if (isClosedDay(date)) return true;
  return blocks.some((b) => b.date === date && b.allDay);
}

// Filter a list of candidate slots down to the ones actually bookable on a date.
export function bookableSlots(date: string, slots: string[], blocks: Block[]): string[] {
  return slots.filter((t) => !isTimeBlocked(date, t, blocks));
}
