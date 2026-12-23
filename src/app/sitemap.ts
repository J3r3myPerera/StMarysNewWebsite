import type { MetadataRoute } from 'next';
import { albumSlug, publishedAlbums } from '@/lib/events';
import { navItems } from '@/lib/nav';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...navItems.map((item) => item.href),
    ...publishedAlbums.map((album) => `/events/${albumSlug(album)}`),
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path === '/' ? '' : path}` }));
}
