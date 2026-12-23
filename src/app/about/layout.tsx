import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: "Church History | St. Mary's Church Maharagama",
  description:
    "The history of St. Mary's Church Maharagama, from a small chapel founded in 1940 to the Our Lady of the Assumption Parish today.",
  path: '/about',
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
