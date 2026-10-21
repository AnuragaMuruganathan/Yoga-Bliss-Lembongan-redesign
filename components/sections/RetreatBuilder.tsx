'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { retreats, site, type Retreat } from '@/content/site';

const photos: Record<Retreat['kind'], Record<number, { src: string; alt: string }>> = {
  // Never the retreat page's own hero photo
  Surf: {
    4: { src: '/images/yoga-bliss-46-2.jpg', alt: 'Two friends talking on the beach at sunset' },
    7: { src: '/images/yoga-bliss-47.jpg', alt: 'Boats pulled up on the beach at Jungut Batu in the evening light' },
    10: { src: '/images/yoga-bliss-106.jpg', alt: 'A teacher supporting a student in a kneeling backbend' },
  },
  Freediving: {
    4: { src: '/images/7-5.jpg', alt: 'Looking up at the surface from underwater in the training pool' },
    7: { src: '/images/dsc06318.jpg', alt: 'A jukung boat on still water with Mount Agung behind' },
    10: { src: '/images/yoga-bliss-12-full-img.jpg', alt: 'Sunset over the sea with a boat on the horizon' },
  },
};

type Props = { initialKind?: Retreat['kind']; showDetailsLink?: boolean };

export function RetreatBuilder({ initialKind = 'Surf', showDetailsLink = true }: Props) {
  const [kind, setKind] = useState<Retreat['kind']>(initialKind);
  const [days, setDays] = useState(7);
  const [guests, setGuests] = useState<1 | 2>(1);

  const retreat = retreats.find((r) => r.kind === kind)!;
  const pkg = retreat.packages.find((p) => p.days === days)!;
  const price = guests === 1 ? pkg.solo : pkg.shared;
  const photo = photos[kind][days];

  const subject = `Retreat enquiry: ${pkg.name}, ${guests === 1 ? '1 person' : '2 people sharing'}`;
  const body = `Hello Yoga Bliss,\n\nI'd love to book the ${pkg.name} (${pkg.nights} nights) for ${
    guests === 1 ? 'one person' : 'two people sharing'
  }, listed at USD ${price}.\n\nPreferred arrival date: \nNumber of guests: ${guests}\n\nThank you!`;
  const mailto = `mailto:${site.retreatEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <MotionConfig reducedMotion="user">
    <section aria-labelledby="builder-title" className="bg-mint">
      <div className="grid lg:min-h-[88svh] lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden lg:aspect-auto">
          <AnimatePresence initial={false}>
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="wrap flex flex-col justify-between gap-10 py-[var(--section-y)] lg:pl-[clamp(2rem,4vw,4.5rem)]">
          <div>
            <h2 id="builder-title" className="t-h2 max-w-[16ch]">
              {pkg.name}
            </h2>
            <ul className="mt-6 space-y-1.5 text-[1.05rem] font-semibold">
              <li>{pkg.nights} nights at Green Garden Bungalows</li>
              {pkg.extras.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
            <p className="mt-3 max-w-[46ch]">
              Plus pool, healthy breakfast, unlimited yoga, props, return transfer from Bali* and all-day coffee, tea and water.
            </p>
            <p className="t-small mt-2">*Additional fees may apply. Start any day of the year.</p>
          </div>

          <div className="space-y-3">
            <Segmented
              label="Retreat"
              value={kind}
              options={retreats.map((r) => ({ value: r.kind, label: r.title }))}
              onChange={(v) => setKind(v as Retreat['kind'])}
            />
            <Segmented
              label="Length"
              value={days}
              options={[4, 7, 10].map((d) => ({ value: d, label: `${d} days` }))}
              onChange={(v) => setDays(Number(v))}
            />
            <Segmented
              label="Guests"
              value={guests}
              options={[
                { value: 1, label: '1 person' },
                { value: 2, label: '2 sharing' },
              ]}
              onChange={(v) => setGuests(Number(v) as 1 | 2)}
            />
          </div>

          <div>
            <p className="flex items-baseline gap-3">
              <span className="sr-only" aria-live="polite">
                Total USD {price}
              </span>
              <span aria-hidden="true" className="font-display text-[clamp(3rem,6vw,5.5rem)] font-bold leading-none tracking-[-0.03em] tabular-nums">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={price}
                    initial={{ y: '0.4em', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: '-0.4em', opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block"
                  >
                    USD {price.toLocaleString('en-US')}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="font-medium">total</span>
            </p>
            <div className={`mt-6 grid gap-2 ${showDetailsLink ? 'sm:grid-cols-2' : ''}`}>
              <a href={mailto} className="btn min-h-16 justify-between">
                Email to book <span className="arrow">→</span>
              </a>
              {showDetailsLink && (
                <Link href={`/${retreat.slug}`} className="btn btn-light min-h-16 justify-between">
                  {retreat.title} details <span className="arrow">→</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
    </MotionConfig>
  );
}

function Segmented<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-1.5">
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={String(o.value)}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.value)}
            className={`min-h-11 cursor-pointer px-4 text-[0.95rem] font-semibold transition-[background-color,color,transform] duration-200 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 ${
              on ? 'bg-ink text-ground' : 'bg-mint-soft text-ink hover:bg-ground'
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
