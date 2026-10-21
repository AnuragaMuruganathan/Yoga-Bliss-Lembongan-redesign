import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { SplitFeature } from '@/components/sections/SplitFeature';
import { Teachers } from '@/components/sections/Teachers';
import { QuoteSpread } from '@/components/sections/QuoteSpread';
import { CloseCta } from '@/components/sections/CloseCta';
import { site } from '@/content/site';

export const metadata: Metadata = {
  title: '300-hour advanced yoga teacher training',
  description: 'A Yoga Alliance registered 300-hour advanced yoga teacher training on Nusa Lembongan for teachers who have completed their 200 hours.',
};

const mailto = `mailto:${site.email}?subject=${encodeURIComponent('300-hour YTT: dates and syllabus')}`;

export default function Ytt300() {
  return (
    <>
      <PageHero
        title="300 hours"
        fit={14.2}
        thin="Advanced YTT"
        thinFit={12.4}
        lead="Already a 200-hour teacher? Complete your 500 hours on the island, with the teachers behind our award-winning training."
        facts={['In person · Lembongan', 'Yoga Alliance RYS 300', 'For certified teachers']}
        image={{ src: '/images/yoga-bliss-106.jpg', alt: 'A teacher supporting a student into a kneeling backbend', position: 'center 40%' }}
        actions={[{ label: 'Apply now', href: '/application' }]}
      />
      <SplitFeature
        title="Teach with more depth"
        text="The 300-hour training is for teachers who want to refine their craft: sharper sequencing, deeper anatomy and philosophy, and the confidence to hold any room."
        items={['Registered with Yoga Alliance (RYS 300)', 'Builds on your 200-hour certification', 'Taught by senior E‑RYT500 teachers', '6% of your fee goes back to the island']}
        image={{ src: '/images/dsc06747.jpg', alt: 'A teacher meditating alone in the shala', position: 'center' }}
        tone="sand"
      />
      <QuoteSpread lines={[['“You', 'can’t', 'give'], ['what', 'you', 'don’t', 'have.”']]} name="Mallory" role="Yoga Bliss graduate" tone="mint" />
      <Teachers names={['Gwendoline Ferreira', 'Lisa Nelson']} title="Your senior teachers" />
      <CloseCta
        lines={['Ready for', 'your 500?']}
        text="Email us for the next dates, the full syllabus and prices, or send your application now."
        action={{ label: 'Ask for the syllabus', href: mailto }}
      />
    </>
  );
}
