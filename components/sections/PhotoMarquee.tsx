'use client';
import Image from 'next/image';
import { useState } from 'react';
import { site } from '@/content/site';

const defaultPhotos = [
  '/images/yoga-bliss-39.jpg',
  '/images/dsc08238.jpg',
  '/images/yoga-bliss-57.jpg',
  '/images/yoga-bliss-36.jpg',
  '/images/yoga-bliss-105.jpg',
  '/images/yoga-bliss-94.jpg',
  '/images/yoga-bliss-45.jpg',
  '/images/dsc08284.jpg',
  '/images/yoga-bliss-3.jpg',
  '/images/yoga-bliss-70.jpg',
];

export function PhotoMarquee({ photos = defaultPhotos }: { photos?: string[] }) {
  const [paused, setPaused] = useState(false);
  const row = [...photos, ...photos];
  return (
    <section aria-label="Life at Yoga Bliss, on Instagram" className="group/mq relative overflow-hidden bg-ground py-1.5">
      <a href={site.instagram} target="_blank" rel="noreferrer" className="block" aria-label="Follow @yogablisslembongan on Instagram">
        <div className="marquee flex w-max gap-1.5 pr-1.5 group-focus-within/mq:[animation-play-state:paused]" style={paused ? { animationPlayState: 'paused' } : undefined}>
          {row.map((src, i) => (
            // The trailing pr-1.5 matches the gap so -50% loops seamlessly; the first tiles load eagerly so the strip never opens on a blank tile
            <div key={i} className="relative aspect-square w-[44vw] shrink-0 overflow-hidden bg-sand sm:w-[24vw] lg:w-[16vw]" aria-hidden={i >= photos.length}>
              <Image
                src={src}
                alt=""
                fill
                loading={i < 3 ? 'eager' : 'lazy'}
                sizes="(min-width: 1024px) 16vw, (min-width: 640px) 24vw, 44vw"
                className="object-cover transition-transform duration-700 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100"
              />
            </div>
          ))}
        </div>
      </a>
      <button
        type="button"
        onClick={() => setPaused((v) => !v)}
        aria-pressed={paused}
        className="absolute bottom-4 right-4 min-h-11 cursor-pointer bg-ground px-4 text-[0.9rem] font-semibold transition-colors hover:bg-mint motion-reduce:hidden"
      >
        {paused ? 'Play' : 'Pause'}
      </button>
    </section>
  );
}
