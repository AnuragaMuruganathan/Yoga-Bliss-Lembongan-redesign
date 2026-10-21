'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { NextClass, NextClassBig } from '@/components/ui/NextClass';

const portraits = [
  { src: '/images/gwen-141.jpg', ground: '#d9f0e9', alt: 'Teacher sitting cross-legged on a mat beside the pool' },
  { src: '/images/dsc06318.jpg', ground: '#dfe8ec', alt: 'A jukung boat on still water with Mount Agung behind' },
  { src: '/images/yoga-bliss-13-2.jpg', ground: '#efe4d6', alt: 'Students practising handstands in the indoor shala' },
  { src: '/images/yoga-bliss-43.jpg', ground: '#d3e4ea', alt: 'Teacher adjusting a student in downward dog' },
  { src: '/images/gwen-094-30.jpg', ground: '#f2e2e0', alt: 'Teacher in prayer pose under pink bougainvillea' },
];

export function HomeHero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    // The pinned sequence runs on desktop only; below lg the hero is one plain screen.
    const mm = gsap.matchMedia(root);
    mm.add('(min-width: 1024px)', () => {
      const frames = gsap.utils.toArray<HTMLElement>('[data-portrait]');
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
        },
      });
      frames.forEach((frame, i) => {
        if (i === 0) return;
        tl.fromTo(frame, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1 }, i - 1);
        tl.fromTo(frame.querySelector('img'), { scale: 1.25 }, { scale: 1, duration: 1 }, i - 1);
        tl.to('[data-hero-stage]', { backgroundColor: portraits[i].ground, duration: 1 }, i - 1);
      });
      // Drift inward, so the words never leave the viewport
      tl.to('[data-yoga]', { xPercent: 3, duration: portraits.length - 1 }, 0);
      tl.to('[data-bliss]', { xPercent: -3, duration: portraits.length - 1 }, 0);
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-label="Yoga Bliss Lembongan" className="relative lg:motion-safe:h-[220svh]">
      <div data-hero-stage className="sticky top-0 h-svh overflow-hidden" style={{ backgroundColor: portraits[0].ground }}>
        <div className="wrap relative flex h-full flex-col pb-5 pt-[var(--header-h)] lg:grid lg:grid-cols-12 lg:grid-rows-[auto_1fr_auto] lg:pb-6">
          {/* YOGA, top left */}
          <h1 className="relative z-20 lg:col-span-12 lg:row-start-1">
            <span
              data-yoga
              data-hero="clip"
              className="lock-yoga block text-[24vw] lg:text-[min(23vw,37svh)]"
              style={{ ['--i' as string]: 1 }}
            >
              Yoga
            </span>
            <span className="sr-only">Bliss Lembongan, yoga in Nusa Lembongan</span>
          </h1>

          {/* Supporting line + live next class, top right */}
          <div
            data-hero
            className="relative z-20 order-3 mt-4 max-w-[30ch] lg:absolute lg:right-[var(--gutter)] lg:top-[calc(var(--header-h)+1.25rem)] lg:mt-0 lg:max-w-[22rem] lg:text-right"
            style={{ ['--i' as string]: 4 }}
          >
            <p className="text-[1.05rem] font-semibold leading-snug lg:text-lg">
              Daily yoga, retreats and teacher training on Nusa Lembongan, 30 minutes from Bali.
            </p>
            <p className="t-small mt-2 lg:hidden">
              <NextClass />
            </p>
          </div>

          {/* Desktop middle band: proof on the left, the live next class on the right */}
          <ul
            data-hero
            className="t-small absolute left-[var(--gutter)] top-[44%] z-20 hidden max-w-[15rem] space-y-1 font-medium lg:block"
            style={{ ['--i' as string]: 6 }}
          >
            <li>Best Yoga Studio in Bali</li>
            <li>Best YTT in Bali</li>
            <li className="pt-2">Open since 2016</li>
            <li>Yoga Alliance RYS 200 & 300</li>
          </ul>
          <NextClassBig className="absolute right-[var(--gutter)] top-[38%] z-20 hidden text-right lg:block" />

          {/* Portrait stack, centred */}
          <div className="relative z-10 order-2 -mt-[4vw] min-h-0 flex-1 lg:absolute lg:inset-y-0 lg:left-1/2 lg:mt-0 lg:w-[min(36vw,58svh)] lg:-translate-x-1/2 lg:pb-6 lg:pt-[calc(var(--header-h)+1rem)]">
            {/* No reveal here: the first portrait is the LCP image and shows without JS */}
            <div className="relative h-full w-full overflow-hidden">
              {portraits.map((p, i) => (
                <div
                  key={p.src}
                  data-portrait
                  className={`absolute inset-0 overflow-hidden ${i === 0 ? '' : 'hidden lg:block'}`}
                  style={{ clipPath: i === 0 ? undefined : 'inset(100% 0 0 0)' }}
                >
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    priority={i === 0}
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* BLISS, bottom right */}
          <p
            aria-hidden="true"
            className="relative z-20 order-2 -mt-[9vw] text-right lg:col-span-12 lg:row-start-3 lg:mt-0"
          >
            <span data-bliss data-hero="clip" className="lock-bliss inline-block text-[25vw] lg:text-[min(24vw,38svh)]" style={{ ['--i' as string]: 3 }}>
              Bliss
            </span>
          </p>

          {/* Actions + counter, bottom left */}
          <div
            data-hero
            className="relative z-20 order-4 mt-5 flex items-center justify-between gap-4 lg:absolute lg:bottom-6 lg:left-[var(--gutter)] lg:mt-0 lg:flex-col lg:items-start"
            style={{ ['--i' as string]: 5 }}
          >
            <div className="flex flex-wrap gap-2">
              <Link href="/daily-yoga" className="btn">
                See today’s classes <span className="arrow">→</span>
              </Link>
              <Link href="/surfyoga-retreats" className="btn btn-light hidden sm:inline-flex">
                Retreats
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
