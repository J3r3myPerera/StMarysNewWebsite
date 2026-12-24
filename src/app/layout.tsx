import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { FACEBOOK_URL, PHONE, STREET, TOWN, YOUTUBE_URL } from "@/lib/parish";
import { pageMetadata, SITE_NAME, SITE_URL } from "@/lib/site";

const inter = Inter({ subsets: ["latin"] });

const TITLE = "St. Mary's Church Maharagama - Our Lady of the Assumption Parish";
const DESCRIPTION = 'Our Lady of the Assumption Parish, Maharagama, Sri Lanka.';

export const metadata: Metadata = {
  ...pageMetadata({ title: TITLE, description: DESCRIPTION, path: '/' }),
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: './' }, // each page points to its own address
  authors: [{ name: SITE_NAME }],
};

// Tells search engines what and where the church is
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'CatholicChurch',
  name: SITE_NAME,
  alternateName: 'Our Lady of the Assumption Parish',
  url: SITE_URL,
  image: `${SITE_URL}/og-image.jpg`,
  telephone: PHONE.replace(/\s/g, ''),
  address: {
    '@type': 'PostalAddress',
    streetAddress: STREET,
    addressLocality: TOWN,
    addressCountry: 'LK',
  },
  sameAs: [FACEBOOK_URL, YOUTUBE_URL],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <div className="min-h-screen bg-gray-50">
          <Navigation />
          <main className="pt-20">
            {children}
          </main>
          <Footer />
          <ScrollToTop />
        </div>
      </body>
    </html>
  );
}
