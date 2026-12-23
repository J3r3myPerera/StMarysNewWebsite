/*
 * Christmas and New Year Masses, shown on the home and Mass Schedules pages by
 * src/components/SpecialMasses.tsx.
 *
 * `start` is Sri Lanka time (UTC+05:30). Each Mass drops off the list two hours
 * after it starts, and the whole section disappears after the last one.
 */

export type SpecialMass = {
  title: string;
  date: string;
  time: string;
  start: string;
  note?: string;
};

export const specialMasses: SpecialMass[] = [
  {
    title: 'Christmas Midnight Mass',
    date: 'Thursday, 24 December',
    time: '11:30 PM',
    start: '2026-12-24T23:30:00+05:30',
    note: 'Begins with carols',
  },
  {
    title: 'Christmas Day Mass',
    date: 'Friday, 25 December',
    time: '8:00 AM',
    start: '2026-12-25T08:00:00+05:30',
  },
  {
    title: 'New Year Midnight Mass',
    date: 'Thursday, 31 December',
    time: '11:30 PM',
    start: '2026-12-31T23:30:00+05:30',
    note: 'Begins with Benediction',
  },
  {
    title: "New Year's Day Mass",
    date: 'Friday, 1 January',
    time: '8:00 AM',
    start: '2027-01-01T08:00:00+05:30',
  },
];

export const SPECIAL_MASSES_LOCATION =
  "Held at the same times at both St. Mary's Church, Maharagama and Boralesgamuwa Church.";

export const REGULAR_MASSES_NOTE =
  'The usual weekday Masses will not be held on 24, 25 and 31 December and 1 January.';

const SHOWN_FOR_MS = 2 * 60 * 60 * 1000;

/** Masses still worth showing at a given moment, in ms since the epoch. */
export function upcomingMasses(now: number): SpecialMass[] {
  return specialMasses.filter((m) => now < Date.parse(m.start) + SHOWN_FOR_MS);
}
