import { sundayMassSummary } from '@/lib/masses';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: "Mass Schedules | St. Mary's Church Maharagama",
  description: `Weekday and Sunday Mass times at St. Mary's Church Maharagama. Sunday Masses are at ${sundayMassSummary}.`,
  path: '/mass-schedules',
});

export default function MassSchedulesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
