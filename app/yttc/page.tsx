import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { Trainings } from '@/components/sections/Trainings';
import { SplitFeature } from '@/components/sections/SplitFeature';
import { QuoteSpread } from '@/components/sections/QuoteSpread';
import { Teachers } from '@/components/sections/Teachers';
import { CloseCta } from '@/components/sections/CloseCta';

export const metadata: Metadata = {
  title: 'Yoga teacher training in Bali',
  description: 'Yoga Alliance registered 200-hour, 300-hour and specialty yoga teacher trainings on Nusa Lembongan, in person and online.',
};

export default function Yttc() {
  return (
    <>
      <PageHero
        title="Teacher"
        fit={24.5}
        thin="training"
        thinFit={18}
        lead="Voted Best Yoga Teacher Training in Bali every year since 2016. In person on the island, or online at your own pace."
        facts={['Yoga Alliance RYS 200 & 300', 'In person & online']}
        image={{ src: '/images/students-notes.jpg', alt: 'Trainees taking notes during a lecture in the shala', position: 'center 45%' }}
        actions={[{ label: 'Apply now', href: '/application' }, { label: 'Read reviews', href: '/reviews', light: true }]}
      />
      <Trainings />
      <SplitFeature
        title="Training that gives back"
        text="6% of our 200h and 300h income funds projects on the Nusa islands: training locals as teachers, waste management and marine wildlife research."
        items={['Local yoga teachers trained', 'Waste management on the island', 'Marine research: mantas & mola mola', 'International certification']}
        image={{ src: '/images/dsc06318.jpg', alt: 'A jukung boat on still water off Nusa Lembongan, Mount Agung behind', position: 'center 65%' }}
        tone="mint-soft"
        flip
      />
      <QuoteSpread lines={[['“Would', 'recommend'], ['11/10!”']]} name="Helene" role="200-hour YTT graduate" tone="sand" />
      <Teachers names={['Gwendoline Ferreira', 'Lisa Nelson']} title="Taught by senior E‑RYT500 teachers" />
      <CloseCta lines={['Start your', 'teaching path.']} text="Tell us about your practice and the training you’re drawn to. We reply within 24–48 hours." action={{ label: 'Apply now', href: '/application' }} />
    </>
  );
}
