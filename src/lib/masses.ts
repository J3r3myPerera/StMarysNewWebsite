/* Regular Mass times, in one place. Used by the Mass Schedules page, the footer, and the
   description shown in search results. Christmas and New Year Masses are in specialMasses.ts. */

export type WeekdayMass = { day: string; time: string; location: string };

export type WeekendMass = {
  day: string;
  time: string;
  language: 'Sinhala' | 'English' | 'Bilingual';
  vigil?: boolean;
  location?: string; // only when it is not at St. Mary's Church
};

export const weekdayMasses: WeekdayMass[] = [
  { day: 'Tuesday', time: '6:30 PM', location: 'Boralesgamuwa Church' },
  { day: 'Wednesday', time: '5:00 PM', location: "St. Mary's Church" },
  { day: 'Thursday', time: '6:30 AM', location: 'Church Convent' },
  { day: 'Friday', time: '5:30 PM', location: "St. Mary's Church" },
];

export const weekendMasses: WeekendMass[] = [
  { day: 'Saturday', time: '7:30 AM', language: 'Sinhala' },
  { day: 'Saturday', time: '6:00 PM', language: 'English', vigil: true },
  { day: 'Sunday', time: '7:30 AM', language: 'Sinhala' },
  { day: 'Sunday', time: '5:30 PM', language: 'Bilingual', location: 'Boralesgamuwa Church' },
];

/** "7:30 AM (Sinhala) at St. Mary's Church, and 5:30 PM (Bilingual) at Boralesgamuwa Church" */
export const sundayMassSummary = weekendMasses
  .filter((m) => m.day === 'Sunday')
  .map((m) => `${m.time} (${m.language}) at ${m.location ?? "St. Mary's Church"}`)
  .join(', and ');
