import { getCourse, type Course } from './courses';

const online = getCourse('200hour-online-yttc')!;

/**
 * The in-person 200-hour page returns 404 on the original site. Everything below is taken from
 * other pages: the online 200h curriculum, graduate reviews and the RYS 200 registration.
 * Dates and price still need to come from the client.
 */
export const ytt200: Course = {
  slug: '200hour',
  title: 'Yin & Yang YTT',
  hours: 200,
  format: 'In person',
  tagline: 'Become a certified yoga teacher on Nusa Lembongan',
  intro: 'Three immersive weeks on the island. Yang in the morning, yin in the afternoon, and everything a confident teacher needs in between.',
  lead: 'Lisa Nelson & Gwendoline Ferreira',
  learn: online.learn,
  who: online.who,
  includes: [
    'Three weeks of training, one day off a week',
    'Room at Green Garden Bungalows',
    'Healthy meals at Green Garden Restaurant',
    'A snorkelling excursion and a massage',
    'Course manual and materials',
    'Yoga Alliance RYS 200 certificate',
  ],
  faqs: [
    { q: 'Do I need to be a yoga teacher already?', a: 'Not at all. We recommend at least six months of regular practice in vinyasa, hatha or ashtanga.' },
    { q: 'How intense is it?', a: 'Very. Expect long days of practice and study, with one day off each week. Come a few days early if you want to explore the island.' },
    { q: 'Will I be certified?', a: 'Yes. Graduates become 200-hour Yoga Alliance certified teachers.' },
    { q: 'When is the next intake?', a: 'Apply or email us and we will send you the upcoming dates, prices and the full schedule.' },
    { q: 'Where does my fee go?', a: '6% of our 200h and 300h income supports the local community, waste management and marine wildlife research on the Nusa islands.' },
  ],
  quote: {
    text: 'I have done several yoga teacher trainings before in different lineages, but this one by far is the most informed, content packed one yet!',
    name: 'Hollie, 200-hour graduate',
  },
  // Photos kept distinct from /yttc and /300-hour; the hero (yoga-bliss-125) is set in CoursePage
  gallery: [
    { src: '/images/dsc07441.jpg', alt: 'Trainees kneeling in the shala with hands in prayer' },
    { src: '/images/yoga-bliss-129.jpg', alt: 'Trainees seated in discussion during a theory session' },
    { src: '/images/yoga-bliss-36-2.jpg', alt: 'Two trainees practising alternate-nostril breathing' },
  ],
  included: { src: '/images/yoga-bliss-57.jpg', alt: 'Three trainees laughing together on the shala floor' },
  faqPhoto: { src: '/images/yoga-bliss-124.jpg', alt: 'A full group class in the open-air shala' },
  allianceCredit: true,
  allianceLabel: 'Yoga Alliance RYS 200',
};
