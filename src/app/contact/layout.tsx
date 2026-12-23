import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: "Contact Us | St. Mary's Church Maharagama",
  description:
    "Phone, address, and office hours for St. Mary's Church Maharagama.",
  path: '/contact',
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
