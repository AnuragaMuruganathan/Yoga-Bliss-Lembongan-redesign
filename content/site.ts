export const site = {
  name: 'Yoga Bliss Lembongan',
  email: 'yogablisslembongan@gmail.com',
  retreatEmail: 'yogablissretreat@gmail.com',
  instagram: 'https://www.instagram.com/yogablisslembongan/',
  facebook: 'https://www.facebook.com/yogablisslembongan/',
  maps: 'https://www.google.com/maps/place/Yoga+Bliss/@-8.6723903,115.4509946,15z/',
  mapEmbed: 'https://maps.google.com/maps?q=-8.6723903,115.4509946&z=15&output=embed',
  /** Daily drop-in classes, local time on Nusa Lembongan (WITA, UTC+8). */
  classTimes: [8, 17],
  utcOffset: 8,
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string; note?: string }[] };

export const nav: NavItem[] = [
  {
    label: 'Classes',
    href: '/daily-yoga',
    children: [
      { label: 'Daily yoga schedule', href: '/daily-yoga', note: '8am & 5pm' },
      { label: 'Private classes', href: '/private-classes', note: 'Studio or villa' },
    ],
  },
  {
    label: 'Retreats',
    href: '/surfyoga-retreats',
    children: [
      { label: 'Yoga & surf', href: '/surfyoga-retreats', note: '4, 7 or 10 days' },
      { label: 'Yoga & freediving', href: '/freediving-retreats', note: '4, 7 or 10 days' },
    ],
  },
  {
    label: 'Teacher training',
    href: '/yttc',
    children: [
      { label: '200-hour Yin & Yang YTT', href: '/200hour' },
      { label: '300-hour Advanced YTT', href: '/300-hour' },
      { label: '50-hour Vinyasa Sequencing', href: '/50-hour-vinyasa-sequencing-yoga-teacher-training' },
      { label: 'All specialty courses', href: '/yttc' },
      { label: 'Reviews', href: '/reviews' },
      { label: 'Apply', href: '/application' },
    ],
  },
  { label: 'Online', href: '/online-training' },
];

export type Package = {
  days: number;
  name: string;
  nights: number;
  solo: number;
  shared: number;
  extras: string[];
};

export type Retreat = {
  slug: 'surfyoga-retreats' | 'freediving-retreats';
  kind: 'Surf' | 'Freediving';
  title: string;
  image: string;
  packages: Package[];
};

/** Included in every retreat package. */
export const retreatBase = [
  'Room at Green Garden Bungalows',
  'Swimming pool access',
  'Healthy breakfast, vegan & vegetarian options',
  'Unlimited yoga classes',
  'Mats, bolsters, straps and blocks',
  'Return transfer to/from Bali airport or hotel*',
  'Coffee, tea and water refills all day',
];

export const retreats: Retreat[] = [
  {
    slug: 'surfyoga-retreats',
    kind: 'Surf',
    title: 'Yoga & Surf',
    image: '/images/yoga-bliss-20-1.jpg',
    packages: [
      { days: 4, name: '4-day Yoga Unlimited', nights: 3, solo: 333, shared: 546, extras: ['One Balinese massage', 'Optional snorkel, surf lesson or private class*'] },
      { days: 7, name: '7-day Yoga & Surf', nights: 6, solo: 660, shared: 1150, extras: ['Two Balinese massages', 'Two surf lessons with the Lembongan Surf Team', 'Snorkelling trip with (maybe) manta rays'] },
      { days: 10, name: '10-day Yoga & Surf', nights: 9, solo: 973, shared: 1627, extras: ['Three Balinese massages', 'Three surf lessons with the Lembongan Surf Team', 'Snorkelling trip with (maybe) manta rays'] },
    ],
  },
  {
    slug: 'freediving-retreats',
    kind: 'Freediving',
    title: 'Yoga & Freediving',
    image: '/images/agu0379.jpg',
    packages: [
      { days: 4, name: '4-day Yoga + Intro to Freediving', nights: 3, solo: 371, shared: 622, extras: ['Intro to freediving: theory + pool', 'One Balinese massage'] },
      { days: 7, name: '7-day Yoga & Freediving', nights: 6, solo: 640, shared: 1110, extras: ['Intro to freediving: theory + pool', 'Two Balinese massages', 'Snorkelling trip with manta rays'] },
      { days: 10, name: '10-day Yoga Mermaid Retreat', nights: 9, solo: 988, shared: 1659, extras: ['Intro to freediving: theory + pool', 'Three Balinese massages', 'Snorkelling trip with manta rays'] },
    ],
  },
];

export const teachers = [
  {
    name: 'Justine Cardona',
    role: 'Retreat coordinator',
    styles: 'Vinyasa, Power & Yin',
    bio: 'Challenges students to go beyond perceived limits, in a safe and supportive class.',
    image: '/images/img-20240508-wa0001-1.jpg',
    position: 'center 25%',
  },
  {
    name: 'Gwendoline Ferreira',
    role: 'E‑RYT500 · YACEP',
    styles: 'Ashtanga, Vinyasa & Restorative',
    bio: 'On the island since 2015 and knows all the great spots. Believes yoga is for everyone.',
    image: '/images/gwen-141.jpg',
    position: 'center 35%',
  },
  {
    name: 'Lisa Nelson',
    role: 'E‑RYT500 · YACEP',
    styles: 'Yin, Philosophy & Sequencing',
    bio: 'Senior teacher on the 200-hour training and the online academy.',
    image: '/images/lisa-bio.jpg',
    /** The only portrait we have is a bright sunset selfie: calm the highlights a little. */
    imageClass: 'brightness-[0.9] contrast-[1.1] saturate-[0.95]',
    position: 'center 30%',
  },
];

export const classStyles = [
  { name: 'Vinyasa', note: 'Move with the breath, build heat, leave energised.' },
  { name: 'Yin', note: 'Long holds for hips, pelvis and spine. Not an active class.' },
  { name: 'Power', note: 'A vigorous, well-planned sequence for strength and stability.' },
  { name: 'Slow Flow', note: 'Our evening flow, at a slower pace, back to the breath.' },
  { name: 'Yin & Meditation', note: 'Supported Yin postures woven with a guided meditation.' },
  { name: 'Ashtanga', note: 'An adapted half primary series. Fixed order, focused breath.' },
  { name: 'Strong Slow Flow', note: 'Slow power yoga. Slow does not mean easy.' },
];

/** Graduate reviews. `program` is the course they took; the review platform is not known yet (see notes-missing.md). */
export const reviews: { name: string; title: string; text: string; program: string }[] = [
  { name: 'Nanna', title: 'Best decision ever made.', text: 'The teachers gave me a whole new understanding of yoga and my personal practice. The shala, the food and the homestay were all of a high standard.', program: '200-hour Yin & Yang YTT' },
  { name: 'Natalia', title: 'A truly amazing lifetime experience.', text: 'The content and schedule exceeded expectations. Breakfast was my favourite: smoothie bowls and fresh juices.', program: '200-hour Yin & Yang YTT' },
  { name: 'Hollie', title: 'It was a pleasure!', text: 'By far the most informed, content-packed training I have done. Loved the mix of yin and yang and feel fully ready to teach now.', program: '200-hour Yin & Yang YTT' },
  { name: 'Veronika', title: 'Best choice ever!', text: 'Philosophy and anatomy were absolutely interesting and easy to follow, without any shortcuts.', program: '200-hour Yin & Yang YTT' },
  { name: 'Norman', title: 'Hidden in a banana tree jungle.', text: 'Away from the main road, a short walk to the beach. Attending this training was one of the best decisions I have taken.', program: '200-hour Yin & Yang YTT' },
  { name: 'Helene', title: 'Would recommend 11/10!', text: 'Yoga Bliss surpasses many of the standards set by Yoga Alliance. Organised, but never rigid.', program: '200-hour Yin & Yang YTT' },
  { name: 'Linda', title: 'Super intense, so worth it.', text: 'Our Yin teacher is heartwarming. I did not think philosophy would be my favourite, but it turned out to be so interesting.', program: '200-hour Yin & Yang YTT' },
  { name: 'Kevin', title: 'By far the best I have followed.', text: 'Two very real, authentic people who are living their mission. They walk their talk.', program: '200-hour Yin & Yang YTT' },
  { name: 'Isabelle', title: 'A perfect balance.', text: 'Yang style in the morning and yin in the afternoon. The teachers were excellent.', program: '200-hour Yin & Yang YTT' },
  { name: 'Mallory', title: 'Incredible journey.', text: 'I feel completely ready to teach a group class. You can’t give away what you don’t have.', program: '200-hour Yin & Yang YTT' },
  { name: 'Sarah', title: 'Ready to walk out and teach.', text: 'Two of the most genuine, knowledgeable, skilful, empowered women I have ever met.', program: '200-hour Yin & Yang YTT' },
  { name: 'Karolina', title: 'A true journey into knowing myself.', text: 'Well structured, wonderful teachers, in a gorgeous and peaceful Lembongan.', program: '200-hour Yin & Yang YTT' },
];
