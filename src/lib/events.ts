import albums from '@/data/albums.json';

/*
 * The Events Gallery albums, newest first, read from src/data/albums.json. Each one gets
 * its own page at /events/<slug>, where the slug comes from the folder name, so renaming
 * a folder breaks links people have already shared.
 */

export type EventAlbum = {
  folder: string; // photos live in public/events/<folder>/
  title: string;
  date: string; // '2026-08', or '2026-04-03' for a single-day event
  cover: string | null;
  video?: string;
  poster?: string;
  images: string[]; // empty until the photos are ready: the card then says "Photos coming soon"
};

export const events: EventAlbum[] = albums;

/** goodFriday_2026 -> good-friday-2026 */
export function albumSlug(album: EventAlbum) {
  return album.folder
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/_/g, '-')
    .toLowerCase();
}

/** 2026-08 -> August 2026, 2026-04-03 -> Friday, 3 April 2026 */
export function albumDate(album: EventAlbum) {
  const wholeMonth = album.date.length === 7;
  return new Date(album.date).toLocaleDateString('en-GB', {
    timeZone: 'UTC',
    month: 'long',
    year: 'numeric',
    ...(wholeMonth ? {} : { weekday: 'long', day: 'numeric' }),
  }).replace(/^(\w+day) /, '$1, ');
}

export function albumFile(album: EventAlbum, file: string) {
  return `/events/${album.folder}/${file}`;
}

/** Albums with something to show. An album has no page until it has photos or a video. */
export const publishedAlbums = events.filter((a) => a.images.length > 0 || a.video);
