import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHero } from '@/components/sections/PageHero';
import { QuoteSpread } from '@/components/sections/QuoteSpread';
import { Teachers } from '@/components/sections/Teachers';
import { CloseCta } from '@/components/sections/CloseCta';
import { SplitFeature } from '@/components/sections/SplitFeature';
import { site } from '@/content/site';

export const metadata: Metadata = {
  title: 'Private yoga classes',
  description: 'One-to-one yoga classes at Yoga Bliss or at your villa in Nusa Lembongan. IDR 1.000.000 for 60 minutes, up to 3 students.',
};

const mailto = `mailto:${site.email}?subject=${encodeURIComponent('Private yoga class')}&body=${encodeURIComponent(
  'Hello Yoga Bliss,\n\nI would like to book a private class.\n\nPreferred date and time: \nNumber of students: \nStudio or villa (address): \nWhat I would like to work on: \n\nThank you!',
)}`;

export default function PrivateClasses() {
  return (
    <>
      <PageHero
        title="Private"
        fit={27}
        thin="classes"
        thinFit={19}
        lead="Your body, your goals, your pace. A bespoke class at our studio or your villa."
        facts={['60 minutes', 'All levels', 'Studio or villa']}
        image={{ src: '/images/yoga-bliss-65.jpg', alt: 'A teacher guiding a student’s standing balance one-to-one', position: 'center 40%' }}
        actions={[{ label: 'Email to book', href: mailto }]}
      />

      <section className="grid bg-mint lg:grid-cols-12">
        <div className="wrap flex flex-col justify-between gap-10 py-[var(--section-y)] lg:col-span-7">
          <div data-reveal>
            <h2 className="sr-only">Investment</h2>
            <p className="font-display text-[clamp(3.25rem,8.4vw,8.5rem)] font-bold leading-[0.88] tracking-[-0.035em] tabular-nums">IDR 1.000.000</p>
            <p className="t-lead mt-4 font-semibold">60 minutes, in person, for up to 3 students.</p>
            <p className="mt-1">Additional IDR 150.000 per extra person.</p>
          </div>
          <div data-reveal className="grid gap-6 sm:grid-cols-3" style={{ ['--i' as string]: 1 }}>
            {[
              { h: 'Who', p: 'All levels, beginners to advanced. Nothing is off limits.' },
              { h: 'What', p: 'Asana, pranayama, meditation and mantra, mixed for you.' },
              { h: 'Where', p: 'At our studio or your villa on Nusa Lembongan.' },
            ].map((c) => (
              <div key={c.h}>
                <p className="font-display text-[1.75rem] font-bold">{c.h}</p>
                <p className="mt-1">{c.p}</p>
              </div>
            ))}
          </div>
          <a data-reveal href={mailto} className="btn min-h-16 w-full justify-between sm:w-fit sm:min-w-80" style={{ ['--i' as string]: 2 }}>
            Email to book <span className="arrow">→</span>
          </a>
        </div>
        <div data-reveal="clip" className="relative aspect-[4/3] overflow-hidden lg:col-span-5 lg:aspect-auto">
          <Image src="/images/yoga-bliss-46-3.jpg" alt="A teacher giving a gentle hands-on assist during savasana" fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover object-[45%_center]" />
        </div>
      </section>

      <SplitFeature
        title="Why one-to-one?"
        text="Group classes have their own energy, but every skeleton is unique. A pose that suits one body can hurt another. Yoga was traditionally taught one-on-one, so we tailor every pose, breath and meditation to you."
        items={['Lengthen and strengthen where you need it', 'Breathing for life off the mat', 'Weekly ritual or one-off treat', 'Teacher on request, when available']}
        image={{ src: '/images/dsc07326.jpg', alt: 'A teacher kneeling beside a student resting on a bolster' }}
        flip
      />

      <QuoteSpread lines={[['“Exactly', 'what'], ['I', 'needed.”']]} name="Magdalena" role="200h yoga teacher" org="Private class with Gwen" tone="sand" />
      <Teachers />
      <CloseCta lines={['Your class,', 'your way.']} text="Tell us when, where and what you’d like to work on. We reply within 24–48 hours." action={{ label: 'Email to book', href: mailto }} />
    </>
  );
}
