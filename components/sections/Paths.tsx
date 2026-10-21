'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const paths = [
  { label: 'Come on a retreat', note: '4 to 10 days, from USD 333', href: '/surfyoga-retreats', img: '/images/yoga-bliss-31-1.jpg', alt: 'The Green Garden pool under palm trees' },
  { label: 'Become a yoga teacher', note: '200-hour Yin & Yang YTT', href: '/200hour', img: '/images/yoga-bliss-125.jpg', alt: 'Trainees seated in a circle, sharing' },
  { label: 'Finish my 300 hours', note: 'Advanced YTT for teachers', href: '/300-hour', img: '/images/yoga-bliss-110.jpg', alt: 'A teacher giving a hands-on adjustment' },
  { label: 'Drop in to a class', note: 'Every day, 8am & 5pm', href: '/daily-yoga', img: '/images/yoga-bliss-28.jpg', alt: 'Mats laid out in the open-air shala' },
  { label: 'Train online', note: 'Self-paced, Yoga Alliance', href: '/online-training', img: '/images/students-notes.jpg', alt: 'Students writing notes in the shala' },
  { label: 'Book a private class', note: 'At the studio or your villa', href: '/private-classes', img: '/images/yoga-bliss-65.jpg', alt: 'A one-to-one class with a teacher guiding a pose' },
];

export function Paths() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-sand">
      <div className="wrap section grid gap-x-[var(--gutter)] gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 data-reveal className="t-h2 mb-6 lg:mb-10">
            What brings you to Lembongan?
          </h2>
          <ul>
            {paths.map((p, i) => (
              <li key={p.href} data-reveal style={{ ['--i' as string]: i }}>
                <Link
                  href={p.href}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group grid grid-cols-[4.5rem_1fr_auto] items-center gap-4 py-3 text-ink sm:grid-cols-[1fr_auto] lg:py-4"
                >
                  <span className="relative aspect-square overflow-hidden sm:hidden">
                    <Image src={p.img} alt="" fill sizes="72px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block font-display text-[clamp(1.6rem,3.6vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.02em]">
                      {p.label}
                    </span>
                    <span className="mt-1.5 block text-[0.95rem] text-muted">{p.note}</span>
                  </span>
                  <span className="hidden items-center gap-4 sm:flex">
                    <span
                      aria-hidden="true"
                      className={`grid size-11 place-items-center transition-[background-color,transform] duration-300 motion-reduce:transition-none ${
                        active === i ? 'bg-mint-deep text-ground' : 'bg-ground'
                      } group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0`}
                    >
                      →
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative hidden lg:col-span-5 lg:block">
          <div className="sticky top-[calc(var(--header-h)+1rem)] aspect-[4/5] overflow-hidden">
            {paths.map((p, i) => (
              <Image
                key={p.img}
                src={p.img}
                alt={p.alt}
                fill
                sizes="40vw"
                className={`object-cover transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
                  active === i ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
