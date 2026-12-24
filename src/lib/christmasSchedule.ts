/*
 * When each Advent wreath candle is lit in the Christmas welcome overlay
 * (src/components/ChristmasGreeting.tsx), and when the overlay stops showing.
 *
 * Times are Sri Lanka time (UTC+05:30) so the wreath follows the parish calendar
 * wherever the visitor is. Before the first date, three candles are lit.
 */

export const FOURTH_CANDLE_FROM = Date.parse('2026-12-19T18:00:00+05:30'); // Fourth Sunday of Advent vigil
export const CHRIST_CANDLE_FROM = Date.parse('2026-12-25T00:00:00+05:30'); // Christmas Day
export const HIDE_OVERLAY_FROM = Date.parse('2027-01-06T00:00:00+05:30'); // Overlay no longer shown

/** Number of candles lit at a given moment, in ms since the epoch. 0 means the overlay is not shown. */
export function candlesLitAt(now: number): number {
  if (now >= HIDE_OVERLAY_FROM) return 0;
  if (now >= CHRIST_CANDLE_FROM) return 5;
  if (now >= FOURTH_CANDLE_FROM) return 4;
  return 3;
}

const STORAGE_KEY = 'christmasGreetingSeen';

/** Whether this browser session has already shown the greeting. False if storage is unavailable. */
export function greetingSeen() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function markGreetingSeen() {
  try {
    sessionStorage.setItem(STORAGE_KEY, 'true');
  } catch {
    // Storage unavailable (private mode): the greeting still closes by itself
  }
}
