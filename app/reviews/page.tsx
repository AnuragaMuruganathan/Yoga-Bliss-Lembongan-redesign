import type { Metadata } from 'next';
import Link from 'next/link';
import { SimpleHero } from '@/components/sections/SimpleHero';
import { QuoteSpread } from '@/components/sections/QuoteSpread';
import { CloseCta } from '@/components/sections/CloseCta';
import { reviews } from '@/content/site';
import { PhotoMarquee } from '@/components/sections/PhotoMarquee';

export const metadata: Metadata = {
  title: 'Teacher training reviews',
  description: 'What graduates say about the Yoga Bliss Lembongan 200-hour yoga teacher training.',
};

export default function Reviews() {
  const [first, ...rest] = reviews;
  // Hollie's review leads; the rest fill an even grid that ends on an apply card.
  const featured = rest.find((r) => r.name === 'Hollie') ?? rest[0];
  const others = rest.filter((r) => r !== featured);
  return (
    <>
      <SimpleHero
        title="Reviews"
        fit={13}
        lead="Voted best teacher training in Bali since 2016. Here is why, in our graduates’ own words."
        image={{ src: '/images/yoga-bliss.jpg', alt: 'A graduating group in sarongs around a flower mandala' }}
        action={{ label: 'Apply now', href: '/application' }}
      />
      <QuoteSpread lines={[['“Best', 'decision'], ['ever', 'made.”']]} name={first.name} role="200-hour YTT graduate" tone="mint" />
      <section aria-label="Graduate reviews" className="wrap section grid gap-[var(--gutter)] md:grid-cols-2 xl:grid-cols-3">
        <figure data-reveal className="flex flex-col justify-center gap-10 bg-ink p-8 text-ground md:col-span-2 lg:p-12 xl:row-span-2">
          <blockquote>
            <p className="font-display text-[clamp(2.4rem,4.6vw,4.4rem)] font-bold leading-[1.02] tracking-[-0.025em]">“{featured.title}”</p>
            <p className="mt-6 max-w-[52ch] text-[1.15rem] text-ground/85">{featured.text}</p>
          </blockquote>
          <figcaption className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-display text-[1.6rem] font-bold">{featured.name}</span>
            <span className="text-mint">{featured.program} graduate</span>
          </figcaption>
        </figure>
        {others.map((r, i) => (
          <figure
            key={r.name}
            data-reveal
            style={{ ['--i' as string]: i % 3 }}
            className={`flex flex-col justify-between gap-6 p-6 lg:p-8 ${i % 3 === 1 ? 'bg-mint-soft' : 'bg-sand'}`}
          >
            <blockquote>
              <p className="font-display text-[clamp(1.6rem,2.4vw,2.2rem)] font-bold leading-[1.08] tracking-[-0.015em]">{r.title}</p>
              <p className="mt-3">{r.text}</p>
            </blockquote>
            <figcaption>
              <span className="block font-semibold">{r.name}</span>
              <span className="t-small text-muted">{r.program} graduate</span>
            </figcaption>
          </figure>
        ))}
        <Link
          data-reveal
          href="/application"
          className="group flex flex-col justify-between gap-8 bg-mint p-6 transition-colors duration-300 hover:bg-mint-deep hover:text-ground md:col-span-2 lg:p-8 xl:col-span-1"
        >
          <p className="font-display text-[clamp(1.6rem,2.4vw,2.2rem)] font-bold leading-[1.08] tracking-[-0.015em]">Your story could be next.</p>
          <span className="font-semibold">
            Apply for the 200-hour <span className="arrow">→</span>
          </span>
        </Link>
      </section>
      <PhotoMarquee photos={['/images/yoga-bliss-125.jpg', '/images/yoga-bliss-129.jpg', '/images/dsc07326.jpg', '/images/yoga-bliss-57.jpg', '/images/yoga-bliss-118.jpg', '/images/students-notes.jpg', '/images/yoga-bliss-2-1.jpg', '/images/yoga-bliss-110.jpg']} />
      <CloseCta lines={['Your turn', 'to train.']} text="Join the next 200-hour Yin & Yang training on Nusa Lembongan." action={{ label: 'Apply now', href: '/application' }} />
    </>
  );
}
