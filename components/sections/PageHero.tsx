'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { FitText } from '@/components/ui/FitText';

type Props = {
  /** Set as the monument, one line. */
  title: string;
  /** Font size of the monument in vw, tuned per word so it spans the page. */
  fit?: number;
  /** The second line in the hairline face, like BLISS in the logo. */
  thin?: string;
  thinFit?: number;
  lead: string;
  facts?: string[];
  image: { src: string; alt: string; position?: string };
  actions?: { label: string; href: string; light?: boolean }[];
};

export function PageHero({ title, fit = 18, thin, thinFit, lead, facts, image, actions }: Props) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-hero-img]',
        { yPercent: -6, scale: 1.12 },
        { yPercent: 6, scale: 1.02, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    // One screen tall: the title is capped by height and the photo takes whatever is left
    <section ref={root} className="flex min-h-svh flex-col pt-[var(--header-h)]">
      <div className="wrap overflow-hidden">
        <h1 className="pt-2">
          <span className="block">
            <FitText reveal initial={fit} max={30} maxH={24} className="lock-yoga">
              {title}
            </FitText>
          </span>
          {thin && (
            <span className="block text-right">
              <FitText reveal initial={thinFit ?? fit} max={15} maxH={11} className="lock-bliss" style={{ ['--i' as string]: 1 }}>
                {thin}
              </FitText>
            </span>
          )}
        </h1>
      </div>

      <div className="wrap grid gap-6 pb-6 pt-5 lg:grid-cols-12 lg:items-end lg:pb-8">
        <p data-hero className="t-lead max-w-[36ch] lg:col-span-6" style={{ ['--i' as string]: 2 }}>
          {lead}
        </p>
        <div data-hero className="flex flex-col gap-4 lg:col-span-6 lg:items-end" style={{ ['--i' as string]: 3 }}>
          {facts && (
            <ul className="flex flex-wrap gap-1.5 lg:justify-end">
              {facts.map((f) => (
                <li key={f} className="bg-mint-soft px-3 py-2 text-[0.95rem] font-semibold">
                  {f}
                </li>
              ))}
            </ul>
          )}
          {actions && (
            <div className="flex flex-wrap gap-2">
              {actions.map((a) => {
                const cls = `btn ${a.light ? 'btn-light bg-sand' : ''}`;
                const inner = (
                  <>
                    {a.label} {!a.light && <span className="arrow">→</span>}
                  </>
                );
                // mailto: and other non-route links stay plain anchors
                return a.href.startsWith('/') || a.href.startsWith('#') ? (
                  <Link key={a.href + a.label} href={a.href} className={cls}>
                    {inner}
                  </Link>
                ) : (
                  <a key={a.href + a.label} href={a.href} className={cls}>
                    {inner}
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div data-hero="clip" className="relative min-h-[8rem] flex-1 overflow-hidden" style={{ ['--i' as string]: 1 }}>
        <div data-hero-img className="absolute inset-0">
          <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover" style={{ objectPosition: image.position }} />
        </div>
      </div>
    </section>
  );
}
