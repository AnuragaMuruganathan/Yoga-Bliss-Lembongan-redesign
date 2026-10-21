'use client';
import Image from 'next/image';
import { useState } from 'react';
import { classStyles } from '@/content/site';

const photos = [
  '/images/yoga-bliss-43.jpg',
  '/images/yoga-bliss-22.jpg',
  '/images/yoga-bliss-2-1.jpg',
  '/images/dsc07441.jpg',
  '/images/dsc07407.jpg',
  '/images/yoga-bliss-108.jpg',
  '/images/yoga-bliss-105.jpg',
];

/** Index of styles; the hovered or focused style shows its photograph and description. */
export function ClassStyles() {
  const [active, setActive] = useState(0);
  return (
    <section className="wrap section grid gap-x-[var(--gutter)] gap-y-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <h2 data-reveal className="t-h2 mb-6">
          Seven styles, one shala
        </h2>
        <ul>
          {classStyles.map((s, i) => (
            <li key={s.name} data-reveal style={{ ['--i' as string]: i }}>
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                className="group grid w-full cursor-pointer grid-cols-1 items-baseline gap-x-6 py-2.5 text-left sm:grid-cols-[1fr_minmax(0,22rem)]"
              >
                <span
                  className={`font-display text-[clamp(2rem,4.6vw,4.4rem)] font-bold leading-none tracking-[-0.025em] transition-colors duration-300 ${
                    active === i ? 'text-ink' : 'text-ink lg:text-muted'
                  }`}
                >
                  {s.name}
                </span>
                <span className={`mt-1 transition-opacity duration-300 lg:mt-0 ${active === i ? 'opacity-100' : 'lg:opacity-0'}`}>{s.note}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="relative hidden lg:col-span-5 lg:block">
        <div className="absolute inset-0 overflow-hidden">
          {photos.map((p, i) => (
            <Image
              key={p}
              src={p}
              alt=""
              fill
              sizes="42vw"
              className={`object-cover transition-[opacity,transform] duration-700 ${active === i ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
