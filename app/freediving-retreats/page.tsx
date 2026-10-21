import type { Metadata } from 'next';
import { RetreatPage } from '@/components/sections/RetreatPage';

export const metadata: Metadata = {
  title: 'Yoga & freediving retreats',
  description: 'Yoga & freediving retreats on Nusa Lembongan: unlimited yoga, an intro to freediving with an experienced instructor, massages and manta snorkelling. From USD 371.',
};

export default function FreedivingRetreats() {
  return (
    <RetreatPage
      kind="Freediving"
      hero={{
        title: 'Yoga & freediving',
        fit: 9.6,
        thin: 'retreats',
        thinFit: 12,
        lead: 'Breath, stillness and the ocean. Start any day and choose what your days look like.',
        image: { src: '/images/agu7366.jpg', alt: 'A freediver descending a line into deep blue water', position: 'center 64%' },
      }}
      feature={{
        title: 'What’s the intro to freediving?',
        text: 'A few relaxed hours with an experienced instructor: simple theory, then a calm pool session. No certification, no pressure, no need to perform.',
        items: ['Stay calm and relaxed underwater', 'Theory, then a safe pool session', 'Upgrade to an ocean dive', 'Or go for Level 1 certification'],
        image: { src: '/images/agu0379.jpg', alt: 'A freediving instructor teaching students in the pool', position: '60% center' },
        tone: 'mint-soft',
      }}
      included={{
        image: { src: '/images/yoga-bliss-61-2.jpg', alt: 'The garden pool and bale at Green Garden Bungalows' },
        note: 'An ocean dive, Level 1 certification or private classes can be added.',
      }}
      featureFirst
      marquee={['/images/dsc08284.jpg', '/images/yoga-bliss-94.jpg', '/images/yoga-bliss-4x.jpg', '/images/yoga-bliss-31-1.jpg', '/images/yoga-bliss-25.jpg', '/images/yoga-bliss-36.jpg', '/images/dsc08238.jpg', '/images/yoga-bliss-41.jpg']}
    />
  );
}
