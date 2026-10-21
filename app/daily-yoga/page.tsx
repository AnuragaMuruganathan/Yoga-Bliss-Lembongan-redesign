import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { ClassTimes } from '@/components/sections/ClassTimes';
import { ClassStyles } from '@/components/sections/ClassStyles';
import { MapBlock } from '@/components/sections/MapBlock';
import { CloseCta } from '@/components/sections/CloseCta';
import { PhotoMarquee } from '@/components/sections/PhotoMarquee';

export const metadata: Metadata = {
  title: 'Daily yoga schedule',
  description: 'Drop-in yoga classes every day at 8am and 5pm in our tropical outdoor shala on Nusa Lembongan. No booking needed.',
};

export default function DailyYoga() {
  return (
    <>
      <PageHero
        title="Daily yoga"
        fit={13.4}
        lead="Join us in our tropical outdoor shala, every morning and every evening, with experienced international teachers."
        facts={['8am & 5pm', 'All levels', 'No booking']}
        image={{ src: '/images/yoga-bliss-13.jpg', alt: 'A smiling group on red cushions in the open-air shala', position: 'center 60%' }}
        actions={[{ label: 'Private classes', href: '/private-classes', light: true }]}
      />
      <ClassTimes />
      <ClassStyles />
      <MapBlock />
      <PhotoMarquee />
      <CloseCta
        lines={['Just for you?', 'Go private.']}
        text="One-to-one classes at the shala or your villa, built around your body and your goals."
        action={{ label: 'Private classes', href: '/private-classes' }}
      />
    </>
  );
}
