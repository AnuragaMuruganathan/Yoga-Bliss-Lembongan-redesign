'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export type IndexRow = { hours: number; title: string; meta: string; href: string; img: string };

/** Large course rows; the hovered row shows its photograph in a frame as tall as the list. */
export function CourseIndex({ title, rows }: { title: string; rows: IndexRow[] }) {
  const [active, setActive] = useState(0);
  return (
    <section className="wrap section grid gap-x-[var(--gutter)] gap-y-8 lg:grid-cols-12">
      <h2 data-reveal className="t-h2 lg:col-span-12">
        {title}
      </h2>
      <div className="lg:col-span-7">
        <ul className="space-y-1.5">
          {rows.map((r, i) => (
            <li key={r.href} data-reveal style={{ ['--i' as string]: Math.min(i, 6) }}>
              <Link
                href={r.href}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`group grid grid-cols-[4.75rem_1fr_auto] items-center gap-4 px-4 py-3.5 transition-colors duration-300 sm:grid-cols-[7.5rem_1fr_auto] ${
                  active === i ? 'bg-mint-soft' : 'bg-sand'
                }`}
              >
                <span className="font-display text-[clamp(1.75rem,3vw,2.6rem)] font-bold leading-none tabular-nums">{r.hours}h</span>
                <span>
                  <span className="block font-semibold sm:text-[1.15rem]">{r.title}</span>
                  <span className="t-small block tabular-nums text-muted sm:hidden">{r.meta}</span>
                </span>
                <span className="flex items-center gap-3 text-right">
                  <span className="hidden tabular-nums sm:inline">{r.meta}</span>
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="relative hidden lg:col-span-5 lg:block">
        <div className="absolute inset-0 overflow-hidden">
          {rows.map((r, i) =>
            Math.abs(active - i) <= 1 ? (
              <Image
                key={r.href}
                src={r.img}
                alt=""
                fill
                sizes="40vw"
                className={`object-cover transition-[opacity,transform] duration-700 motion-reduce:transition-none ${active === i ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}
              />
            ) : null,
          )}
        </div>
      </div>
    </section>
  );
}
