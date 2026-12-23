import type { Metadata } from 'next';

export const SITE_URL = 'https://www.stmarysmaharagama.org';
export const SITE_NAME = "St. Mary's Church Maharagama";

const DEFAULT_IMAGE = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: "St. Mary's Church, Maharagama",
};

type PageInfo = {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
};

/** Title, description and the preview shown when the page is shared on WhatsApp, Facebook and so on. */
export function pageMetadata({ title, description, path, image = DEFAULT_IMAGE }: PageInfo): Metadata {
  return {
    title,
    description,
    openGraph: { title, description, url: path, siteName: SITE_NAME, type: 'website', locale: 'en_US', images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
