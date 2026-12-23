import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import AlbumPhotos from '@/components/AlbumPhotos';
import { albumDate, albumFile, albumSlug, publishedAlbums } from '@/lib/events';
import { pageMetadata } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedAlbums.map((album) => ({ slug: albumSlug(album) }));
}

const findAlbum = (slug: string) => publishedAlbums.find((album) => albumSlug(album) === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const album = findAlbum(slug);
  if (!album) return {};

  const contents = [album.video && 'video', album.images.length > 0 && `${album.images.length} photos`]
    .filter(Boolean)
    .join(' and ');
  const cover = album.cover ?? album.poster;

  return pageMetadata({
    title: `${album.title} | St. Mary's Church Maharagama`,
    description: `${album.title} at St. Mary's Church Maharagama, ${albumDate(album)}: ${contents}.`,
    path: `/events/${slug}`,
    image: cover ? { url: albumFile(album, cover), alt: album.title } : undefined,
  });
}

export default async function AlbumPage({ params }: Props) {
  const { slug } = await params;
  const album = findAlbum(slug);
  if (!album) notFound();

  return (
    <div className="min-h-screen">
      <section className="hero-dark py-16">
        <div className="dot-overlay" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/events"
            className="inline-flex items-center gap-1 text-blue-100 hover:text-white text-sm font-semibold mb-6 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> All albums
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">{album.title}</h1>
          <p className="text-lg text-blue-100">{albumDate(album)}</p>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {album.video && (
            // preload="none": the file is large, so nothing downloads until play is pressed
            <video
              src={albumFile(album, album.video)}
              poster={album.poster && albumFile(album, album.poster)}
              controls
              playsInline
              preload="none"
              aria-label={`${album.title} video`}
              className="w-full max-w-4xl mx-auto aspect-video rounded-2xl bg-black"
            />
          )}
          {album.images.length > 0 && (
            <AlbumPhotos title={album.title} photos={album.images.map((img) => albumFile(album, img))} />
          )}
        </div>
      </section>
    </div>
  );
}
