import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, Images, Play, Video } from 'lucide-react';
import { albumDate, albumFile, albumSlug, events } from '@/lib/events';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: "Events & Gallery | St. Mary's Church Maharagama",
  description:
    "Photos from parish events at St. Mary's Church Maharagama: Good Friday, the May Feast, Christmas, and more.",
  path: '/events',
});

export default function EventsPage() {
  return (
    <div className="min-h-screen">
      <section className="hero-dark">
        <div className="dot-overlay" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Events Gallery</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Photos from recent parish functions and liturgical celebrations
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <ul className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {events.map((album) => {
            const published = album.images.length > 0 || album.video;
            const cover = album.video && album.poster ? album.poster : album.cover;

            return (
              <li
                key={album.folder}
                className="group relative grid md:grid-cols-[280px_1fr] bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden focus-within:ring-2 focus-within:ring-blue-600"
              >
                <div className="relative h-56 md:h-auto md:min-h-[224px] bg-blue-900 overflow-hidden">
                  {cover && (
                    <Image
                      src={albumFile(album, cover)}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 280px"
                      className="object-cover"
                    />
                  )}
                  {album.video && (
                    <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                        <Play className="w-7 h-7 text-blue-900 translate-x-0.5" fill="currentColor" />
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-8">
                  <p className="text-amber-700 text-sm font-semibold tracking-widest uppercase mb-2">{albumDate(album)}</p>
                  <h2 className="text-3xl font-bold text-blue-900 mb-3">
                    {published ? (
                      // The link covers the whole card
                      <Link
                        href={`/events/${albumSlug(album)}`}
                        className="focus:outline-none after:absolute after:inset-0"
                      >
                        {album.title}
                      </Link>
                    ) : (
                      album.title
                    )}
                  </h2>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-gray-500 text-sm">
                    {album.video && (
                      <span className="flex items-center gap-2">
                        <Video className="w-4 h-4" />
                        Video
                      </span>
                    )}
                    <span className="flex items-center gap-2">
                      <Images className="w-4 h-4" />
                      {album.images.length > 0 ? `${album.images.length} photos` : 'Photos coming soon'}
                    </span>
                  </div>
                  {published && (
                    <span
                      aria-hidden
                      className="mt-6 inline-flex items-center gap-2 bg-blue-800 group-hover:bg-blue-900 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors"
                    >
                      Open album <ChevronRight className="w-4 h-4" />
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
