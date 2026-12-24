'use client';

import { useEffect, useState } from 'react';
import {
  REGULAR_MASSES_NOTE,
  SPECIAL_MASSES_LOCATION,
  specialMasses,
  upcomingMasses,
} from '@/lib/specialMasses';

const SPECIAL_MASSES_ID = 'christmas-masses';

/** The full list is in the prerendered HTML; past Masses are removed on the visitor's clock. */
function useUpcomingMasses() {
  const [masses, setMasses] = useState(specialMasses);
  useEffect(() => setMasses(upcomingMasses(Date.now())), []);
  return masses;
}

/** Home hero button that jumps to the section below. */
export function SpecialMassesLink() {
  if (useUpcomingMasses().length === 0) return null;

  return (
    <a
      href={`#${SPECIAL_MASSES_ID}`}
      className="bg-white text-blue-900 px-8 py-3.5 rounded-xl font-semibold text-sm tracking-wide hover:bg-amber-50 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
    >
      Christmas &amp; New Year Masses
    </a>
  );
}

export default function SpecialMasses() {
  const masses = useUpcomingMasses();
  if (masses.length === 0) return null;

  return (
    <section
      id={SPECIAL_MASSES_ID}
      aria-labelledby="special-masses-heading"
      className="scroll-mt-20 bg-amber-50 border-b border-amber-200 py-16"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="special-masses-heading" className="text-3xl md:text-4xl font-bold text-blue-900 mb-3">
          Christmas &amp; New Year Masses
        </h2>
        <p className="text-blue-800 mb-8">{SPECIAL_MASSES_LOCATION}</p>

        <ul className="divide-y divide-amber-200 border-y border-amber-200">
          {masses.map((m) => (
            <li key={m.start} className="flex items-baseline justify-between gap-6 py-5">
              <div>
                <h3 className="text-lg font-bold text-blue-900">{m.title}</h3>
                <p className="text-blue-800">
                  <time dateTime={m.start}>{m.date}</time>
                </p>
                {m.note && <p className="text-sm text-blue-700 mt-1">{m.note}</p>}
              </div>
              <p className="text-2xl md:text-3xl font-bold text-blue-900 tabular-nums whitespace-nowrap">
                {m.time}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-6 font-semibold text-blue-900">{REGULAR_MASSES_NOTE}</p>
      </div>
    </section>
  );
}
