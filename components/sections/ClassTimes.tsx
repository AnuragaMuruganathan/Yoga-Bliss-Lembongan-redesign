import Image from 'next/image';
import { NextClass } from '@/components/ui/NextClass';

export function ClassTimes() {
  return (
    <section className="grid bg-mint lg:grid-cols-12">
      <div className="wrap flex flex-col justify-between gap-8 py-[var(--section-y)] lg:col-span-7">
        <h2 className="sr-only">Class times</h2>
        <div className="grid grid-cols-2 gap-[var(--gutter)]">
          {[
            { t: '8am', d: 'Morning class, to start your island day.' },
            { t: '5pm', d: 'Evening class, home of our Slow Flow.' },
          ].map((c, i) => (
            <div key={c.t} data-reveal style={{ ['--i' as string]: i }}>
              <p className="font-display text-[clamp(4.5rem,13vw,12rem)] font-bold leading-[0.85] tracking-[-0.04em] pb-[0.16em]">{c.t}</p>
              <p className="mt-2 max-w-[24ch] font-medium">{c.d}</p>
            </div>
          ))}
        </div>
        <div data-reveal className="space-y-2" style={{ ['--i' as string]: 2 }}>
          <p className="t-lead font-semibold">Every day of the year. No booking needed.</p>
          <p>
            <NextClass />
          </p>
          <p className="t-small">All levels unless marked Advanced. All purchases (drop-ins and passes) are non-refundable.</p>
        </div>
      </div>
      <div data-reveal="clip" className="relative aspect-[4/3] overflow-hidden lg:col-span-5 lg:aspect-auto">
        <Image src="/images/yoga-bliss-44.jpg" alt="A student in a seated twist during a morning class" fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
      </div>
    </section>
  );
}
