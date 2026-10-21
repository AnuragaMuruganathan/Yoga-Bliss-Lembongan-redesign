import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHero } from '@/components/sections/PageHero';
import { CourseIndex } from '@/components/sections/CourseIndex';
import { QuoteSpread } from '@/components/sections/QuoteSpread';
import { CloseCta } from '@/components/sections/CloseCta';
import { courses } from '@/content/courses';
import { site } from '@/content/site';

export const metadata: Metadata = {
  title: 'Online yoga training',
  description: 'Get certified online and earn Yoga Alliance continuing education credits. Self-paced courses from 5 to 200 hours with lifetime access.',
};

const online = courses.filter((c) => c.format === 'Online');

export default function OnlineTraining() {
  return (
    <>
      <PageHero
        title="Online"
        fit={27}
        thin="training"
        thinFit={18}
        lead="Become a yoga teacher from home, or keep growing with continuing education credits. 100% self-paced."
        facts={[`${online.length} courses`, 'Lifetime access', 'Yoga Alliance CE']}
        image={{ src: '/images/yoga-bliss-101.jpg', alt: 'Graduates kneeling in prayer around a flower mandala', position: 'center 40%' }}
        actions={[{ label: '200-hour online YTT', href: '/200hour-online-yttc' }]}
      />
      <CourseIndex
        title="Choose your course"
        rows={online.map((c) => ({
          hours: c.hours,
          title: c.title,
          meta: c.price ?? '',
          href: `/${c.slug}`,
          img: c.hero?.src ?? c.gallery?.[0]?.src ?? '/images/yoga-bliss-13.jpg',
        }))}
      />
      <section className="grid bg-night text-ground lg:grid-cols-2">
        <div className="wrap flex flex-col justify-center gap-5 py-[var(--section-y)]">
          <h2 data-reveal className="t-h2 max-w-[16ch]">
            On every device, forever
          </h2>
          <p data-reveal className="max-w-[44ch] text-[1.1rem]" style={{ ['--i' as string]: 1 }}>
            Video lessons, audio practices, workbooks and PDFs. Rewatch anything, any time, including content added in the future.
          </p>
        </div>
        <div className="wrap flex items-center justify-center pb-[var(--section-y)] lg:py-[var(--section-y)]">
          <div data-reveal="clip" className="relative aspect-[728/343] w-full max-w-[728px]">
            <Image src="/images/online-device.png" alt="The online course shown on a tablet and a desktop screen" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain" />
          </div>
        </div>
      </section>
      <QuoteSpread lines={[['“A', 'space', 'of'], ['ease', 'to', 'learn.”']]} name="Alexandra V." role="Online student" tone="mint" />
      <CloseCta lines={['Learn at', 'your own pace.']} text={`Questions before you enrol? Email us at ${site.email}.`} action={{ label: 'Start with 200 hours', href: '/200hour-online-yttc' }} />
    </>
  );
}
