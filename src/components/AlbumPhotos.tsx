'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const SWIPE_PX = 50;
const controlClass =
  'absolute z-10 rounded-full bg-black/60 text-white hover:bg-white/25 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400';

export default function AlbumPhotos({ title, photos }: { title: string; photos: string[] }) {
  const [current, setCurrent] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const swipeStartX = useRef<number | null>(null);
  const isOpen = current !== null;
  const total = photos.length;

  const step = (by: number) => setCurrent((i) => (i === null ? i : (i + by + total) % total));
  const close = () => dialogRef.current?.close();

  // showModal() keeps keyboard focus inside the viewer, closes on Escape, and returns focus afterwards
  useEffect(() => {
    if (!isOpen) return;
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [isOpen]);

  // Load the neighbouring photos early so moving between them is instant
  useEffect(() => {
    if (current === null) return;
    for (const by of [1, -1]) new window.Image().src = photos[(current + by + total) % total];
  }, [current, photos, total]);

  return (
    <div>
      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
        {photos.map((src, i) => (
          <li key={src}>
            <button
              type="button"
              onClick={() => setCurrent(i)}
              className="relative block w-full aspect-square overflow-hidden rounded-xl bg-gray-200 group focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-600"
            >
              <Image
                src={src}
                alt={`Open photo ${i + 1} of ${total}`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={`${title} photos`}
        onClose={() => setCurrent(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1);
          else if (e.key === 'ArrowRight') step(1);
        }}
        className="fixed inset-0 m-0 h-dvh w-screen max-h-none max-w-none open:flex items-center justify-center overflow-hidden bg-black/95 text-white"
      >
        {current !== null && (
          <>
            <button type="button" onClick={close} aria-label="Close" className={`${controlClass} top-4 right-4 p-2`}>
              <X className="w-6 h-6" />
            </button>
            <p aria-live="polite" className="absolute top-5 left-1/2 -translate-x-1/2 text-white/80 text-sm tabular-nums">
              <span className="sr-only">Photo </span>
              {current + 1} / {total}
            </p>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className={`${controlClass} left-3 md:left-6 p-3`}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <Image
              key={current}
              src={photos[current]}
              alt={`${title}, photo ${current + 1} of ${total}`}
              width={1200}
              height={800}
              unoptimized
              priority
              draggable={false}
              className="h-auto w-auto max-h-[82dvh] max-w-[94vw] rounded-lg touch-pan-y touch-pinch-zoom select-none"
              onPointerDown={(e) => {
                swipeStartX.current = e.clientX;
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerUp={(e) => {
                if (swipeStartX.current === null) return;
                const moved = e.clientX - swipeStartX.current;
                swipeStartX.current = null;
                if (Math.abs(moved) > SWIPE_PX) step(moved < 0 ? 1 : -1);
              }}
              onPointerCancel={() => {
                swipeStartX.current = null;
              }}
            />

            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className={`${controlClass} right-3 md:right-6 p-3`}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            <p className="absolute bottom-4 inset-x-4 text-center text-white/80 text-sm">{title}</p>
          </>
        )}
      </dialog>
    </div>
  );
}
