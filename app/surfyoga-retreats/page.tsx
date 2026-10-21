import type { Metadata } from 'next';
import { RetreatPage } from '@/components/sections/RetreatPage';

export const metadata: Metadata = {
  title: 'Yoga & surf retreats',
  description: 'All-year yoga & surf retreats on Nusa Lembongan. 4, 7 or 10 days with unlimited yoga, surf lessons, massages and a manta snorkelling trip. From USD 333.',
};

export default function SurfRetreats() {
  return (
    <RetreatPage
      kind="Surf"
      hero={{
        title: 'Yoga & surf',
        fit: 13.4,
        thin: 'retreats',
        thinFit: 12,
        lead: 'Freedom Retreats: start any day, move at your own pace, and meet kindred spirits along the way.',
        image: { src: '/images/yoga-bliss-12-full-img.jpg', alt: 'Sunset over the sea off Nusa Lembongan, a boat in silhouette', position: 'center 55%' },
      }}
      feature={{
        title: 'Surf, snorkel, swim with mantas',
        text: 'Learn to surf with the Lembongan Surf Team, snorkel with (maybe) manta rays, and end each day with a sunset and a Balinese massage.',
        items: ['Surf lessons, Lembongan & Penida', 'Manta ray snorkelling trip', 'Massages at our partner spa', 'Sound healing and island life'],
        image: { src: '/images/yoga-bliss-2.jpg', alt: 'A boat full of smiling retreat guests heading out to snorkel' },
        tone: 'mint-soft',
      }}
      included={{
        image: { src: '/images/dsc08354.jpg', alt: 'The Green Garden pool surrounded by palms and bungalows' },
        note: 'Extra surf lessons, snorkelling or private classes can be added.',
      }}
      marquee={['/images/yoga-bliss-39.jpg', '/images/yoga-bliss-61-2.jpg', '/images/img-72901.jpg', '/images/yoga-bliss-40.jpg', '/images/yoga-bliss-70.jpg', '/images/yoga-bliss-57.jpg', '/images/dsc08299.jpg', '/images/yoga-bliss-93.jpg']}
    />
  );
}
