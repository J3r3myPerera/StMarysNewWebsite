import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: "Church Zones | St. Mary's Church Maharagama",
  description:
    "Parish zones and coordinators for St. Mary's Church Maharagama.",
  path: '/church-zones',
});

export default function ChurchZonesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
