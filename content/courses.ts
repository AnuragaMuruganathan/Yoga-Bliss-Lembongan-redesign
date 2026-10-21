export type Course = {
  slug: string;
  title: string;
  hours: number;
  format: "In person" | "Online";
  tagline: string;
  intro: string;
  dates?: string;
  price?: string;
  priceNote?: string;
  lead?: string;
  learn: { group: string; items: string[] }[];
  who?: string[];
  includes?: string[];
  faqs?: { q: string; a: string }[];
  quote?: { text: string; name: string };
  /** Full-bleed hero. `position` is the desktop object-position, `mobile` the portrait crop. */
  hero?: { src: string; alt?: string; position?: string; mobile?: string };
  /** Learn gallery, 1 to 3 photos. The template adapts its grid to the count. */
  gallery?: Photo[];
  /** "What's included" photo. */
  included?: Photo;
  /** FAQ photo. Leave it out and the FAQ runs full width. */
  faqPhoto?: Photo;
  /** Closing statement under "N hours." and its line of copy. */
  close?: { line: string; text: string };
  /** Original Showit image ids (legacy, unused by the template). */
  images?: string[];
  allianceCredit: boolean;
  /** Overrides the "Yoga Alliance CE" chip, e.g. "Yoga Alliance RYS 200". */
  allianceLabel?: string;
};

export type Photo = { src: string; alt: string };

const P = (file: string, alt: string): Photo => ({ src: `/images/${file}`, alt });

/** Every photo used on the course pages, so one page never shows the same picture twice. */
const ph = {
  lecture: P('yoga-bliss-118.jpg', 'Students on red cushions at a lecture in the shala'),
  guiding: P('yoga-bliss-95-2.jpg', 'A teacher guiding a small group in a standing pose'),
  armsOut: P('yoga-bliss-2-2.jpg', 'A student meditating with her arms open in the shala'),
  namasteRow: P('yoga-bliss-30.jpg', 'Students in prayer pose facing the Yoga Bliss wall'),
  discussion: P('yoga-bliss-129.jpg', 'Trainees seated together in discussion'),
  balance: P('yoga-bliss-65.jpg', 'A teacher supporting a student in a standing balance'),
  wheel: P('yoga-bliss-105.jpg', 'An assisted wheel backbend'),
  beachTalk: P('yoga-bliss-46-2.jpg', 'Two trainees talking on the beach at sunset'),
  pool: P('dsc08354.jpg', 'The pool, palms and bungalows at Green Garden'),
  justine: P('img-20240508-wa0001-1.jpg', 'Justine Cardona, seated portrait'),
  mudra: P('yoga-bliss-45.jpg', 'Hands resting in a mudra on a red cushion'),
  groupSeated: P('yoga-bliss-124.jpg', 'A group seated on their mats in the shala'),
  namaste: P('yoga-bliss-22.jpg', 'A student in white with hands in prayer'),
  meditating: P('dsc06747.jpg', 'A student meditating on the wooden shala floor'),
  handsOn: P('yoga-bliss-46-3.jpg', 'A teacher adjusting a student lying on her mat'),
  forwardFold: P('yoga-bliss-108.jpg', 'A teacher adjusting a standing forward fold'),
  laughing: P('yoga-bliss-14.jpg', 'Three trainees seated and laughing together'),
  smiling: P('yoga-bliss-57.jpg', 'Three students seated on the floor, smiling'),
  gwenPrayer: P('gwen-094-30.jpg', 'Gwendoline Ferreira in prayer pose under bougainvillea'),
  armsRaised: P('yoga-bliss-44.jpg', 'A student seated with her arms raised, breathing'),
  nostrilPair: P('yoga-bliss-36-2.jpg', 'Two students practising alternate-nostril breathing'),
  nostril: P('yoga-bliss-34.jpg', 'A student practising alternate-nostril breathing'),
  gardenPath: P('dsc08251.jpg', 'The garden path to the shala'),
  gwenSeated: P('gwen-141-44.jpg', 'Gwendoline Ferreira seated cross-legged by the pool'),
  handstandSpot: P('yoga-bliss-13-2.jpg', 'Students spotting each other in handstand'),
  inversion: P('yoga-bliss-2-1.jpg', 'A partner-assisted inversion in the shala'),
  graduation: P('yoga-bliss-101.jpg', 'Graduates kneeling around a flower mandala'),
  bolster: P('dsc07326.jpg', 'A student resting on a bolster, the teacher kneeling beside her'),
  supported: P('dsc07407.jpg', 'A supported restorative pose with the teacher seated nearby'),
  emptyShala: P('yoga-bliss-28.jpg', 'The open-air wooden shala set with props'),
  sunset: P('yoga-bliss-12.jpg', 'Sunset over the sea off Nusa Lembongan'),
};

const FAQ_ACCESS = {
  q: "How long will I have access to the course?",
  a: "Forever! Once you enrol, you will have lifetime access to the course, including any content added in the future.",
};

const FAQ_SELF_PACED = {
  q: "When does the course begin and end?",
  a: "You can begin and end it as it suits you. This course is already fully available online.",
};

const FAQ_CE_EXAM = {
  q: "Are exams required for course completion?",
  a: "Only for CE credits: there is a final assignment at the end. If you are taking the course for your personal journey, you do not need to complete it.",
};

export const courses: Course[] = [
  {
    slug: "200hour-online-yttc",
    title: "Online Yoga Teacher Training",
    hours: 200,
    format: "Online",
    tagline: "Deepen your practice and learn how to teach safely",
    intro:
      "Deepen your practice and learn to teach safely, with a broad grounding in anatomy, philosophy and yoga history. Study at your own pace and become a certified 200-hour Yoga Teacher.",
    price: "USD 997",
    lead: "Lisa Nelson & Gwendoline Ferreira",
    learn: [
      {
        group: "Practice & Teaching",
        items: [
          "Half-primary series of the Ashtanga Vinyasa system",
          "Hatha, Flow, Power and Vinyasa classes",
          "How to sequence a yoga class",
          "Alignment and variations for all levels",
          "Demonstration, observation, assisting and adjusting",
          "The business side of teaching yoga",
        ],
      },
      {
        group: "Pranayama & Meditation",
        items: [
          "A daily pranayama and meditation practice",
          "Mantra and digital counting in pranayama",
          "Chakra meditation",
          "Kriyas, mantras and mudras",
        ],
      },
      {
        group: "Yin & Restorative",
        items: [
          "Meridian theory of Traditional Chinese Medicine",
          "Practice and teach 25 Yin postures",
          "Set up and teach a restorative class",
        ],
      },
      {
        group: "Philosophy & Anatomy",
        items: [
          "History of yoga, from ancient roots to modern",
          "The eight limbs and the koshas",
          "Joints and the anatomy of movement",
          "Skeletal, muscular, respiratory and nervous systems",
        ],
      },
    ],
    who: [
      "Students with at least 6 months of yoga practice",
      "Practitioners deepening their personal practice",
      "Those curious about yoga history, philosophy and anatomy",
      "Students who want to learn without becoming teachers",
    ],
    includes: [
      "Lifetime access to all course material",
      "Self-paced modules in your preferred order",
      "A 5-day schedule for each module",
      "Downloadable PDFs, audio lessons and workbooks",
      "200-hour Yoga Teacher certification",
    ],
    faqs: [
      {
        q: "When does the course begin and end?",
        a: "Whenever it suits you. You can do the modules in your preferred order, and we offer a 5-day schedule for each module.",
      },
      {
        q: "Do I need to be a yoga teacher to take this course?",
        a: "Not at all! This course is the perfect way to begin your journey as a yoga teacher.",
      },
      {
        q: "Can I take this course if I am already a 200-hour certified teacher?",
        a: "Of course. It suits teachers who felt unprepared after their first 200-hour or want a refresher, and you will gain continuing education credit.",
      },
      {
        q: "Are exams required for course completion?",
        a: "To receive the certification, there is a final assignment due at the end of the course.",
      },
      {
        q: "Is this Yoga Alliance certified?",
        a: "Yes, this course is registered with Yoga Alliance.",
      },
    ],
    quote: {
      text: "Lisa and Gwen have a huge knowledge and they have transferred it into an incredible online course. I loved to be able to do all classes at my own pace…",
      name: "Colleen",
    },
    hero: { src: "/images/students-notes.jpg", alt: "Students writing in their notebooks in the shala", position: "center 45%", mobile: "22% center" },
    gallery: [ph.lecture, ph.guiding, ph.armsOut],
    included: ph.namasteRow,
    faqPhoto: ph.discussion,
    close: { line: "Teach anywhere.", text: "Become a certified 200-hour teacher from home, at your own pace, with lifetime access." },
    allianceCredit: true,
  },
  {
    slug: "50-hour-vinyasa-sequencing-yoga-teacher-training",
    title: "Vinyasa Sequencing Teacher Training",
    hours: 50,
    format: "In person",
    tagline: "Elevate your teaching. Ignite your creativity.",
    intro:
      "A week in Nusa Lembongan for teachers and dedicated practitioners to refine their teaching, expand their creativity and craft Vinyasa classes that are powerful, safe and purposeful.",
    dates: "October 25–31, 2026",
    price: "USD 599",
    priceNote: "Course only, without food and accommodation",
    lead: "Justine Cardona",
    learn: [
      {
        group: "Core Principles & Philosophy",
        items: [
          "Foundations of intelligent Vinyasa sequencing",
          "APEX and progressive sequencing",
          "Balancing structure and freedom in teaching",
          "Bringing philosophy and intention into themes",
        ],
      },
      {
        group: "Anatomy & Alignment",
        items: [
          "Key alignment for advanced, safe Vinyasa",
          "How the body moves in dynamic practice",
          "Adapting and modifying poses for students",
          "Breath and cues for flow and transitions",
        ],
      },
      {
        group: "Teaching & Practice",
        items: [
          "Sequences for mixed-level and advanced classes",
          "Refining cueing for clarity and inspiration",
          "Smooth, mindful transitions between poses",
          "Confidence and presence through daily practice",
        ],
      },
      {
        group: "Class Design & Creativity",
        items: [
          "Peak poses as anchors for class structure",
          "Themes connecting body, mind and energy",
          "Variations that make classes inclusive",
          "Exploring your authentic teaching style",
        ],
      },
    ],
    who: [
      "Teachers adding advanced, creatively sequenced Vinyasa classes",
      "Practitioners deepening their grasp of sequencing and alignment",
      "Instructors refining mixed-level teaching, theming and transitions",
      "New or established teachers building confidence and creativity",
    ],
    includes: [
      "Training with Justine Cardona, plus training manual",
      "Yoga Alliance Continuing Education certification",
      "Daily Vinyasa practice and guided meditations",
      "Access to pool, café and garden shala",
      "1-hour Balinese massage at our partner spa",
      "Stainless steel water bottle and tote bag",
      "Free coffee, tea and water all day",
      "Optional stay and meals at Green Garden Bungalows",
    ],
    faqs: [
      {
        q: "Do I need to be a yoga teacher to take this course?",
        a: "Not at all! You need a 200-hour certification to teach yoga, but this course is open to everyone who wants to learn to practice and teach Vinyasa.",
      },
      {
        q: "Will this course certify me to be a yoga instructor?",
        a: "This is not a 200-hour training. You will receive a 50-hour Vinyasa Sequencing certification, or 50 continuing education credits if you already teach.",
      },
      {
        q: "Are exams required for course completion?",
        a: "No exam as such, but exercises and activities throughout the training make sure you understand the knowledge and can apply it.",
      },
      {
        q: "Is this Yoga Alliance certified?",
        a: "Yes. Registered yoga teachers can submit this course to Yoga Alliance toward their continuing education requirement of 30 hours every three years.",
      },
    ],
    hero: { src: "/images/yoga-bliss-43.jpg", alt: "A teacher adjusting a student in downward dog", position: "center 30%", mobile: "55% center" },
    gallery: [ph.balance, ph.wheel, ph.beachTalk],
    included: ph.pool,
    faqPhoto: ph.justine,
    close: { line: "Seven days.", text: "October 25–31 on Nusa Lembongan. Places are limited, so book early." },
    allianceCredit: true,
  },
  {
    slug: "30hour-yin-yttc",
    title: "Yin Yoga Teacher Training",
    hours: 30,
    format: "Online",
    tagline: "Learn how to practice and teach Yin Yoga.",
    intro:
      "Find balance between Yin and Yang on and off the mat. Learn Yin philosophy, the meridians of Traditional Chinese Medicine, supportive pranayama and meditation, and guide students of all levels.",
    price: "USD 297",
    lead: "Lisa Nelson",
    learn: [
      {
        group: "Foundations",
        items: [
          "History and principles of Yin Yoga",
          "Yin vs. Restorative Yoga",
          "Theory of Yin and Yang",
          "Physiological responses to a Yin practice",
        ],
      },
      {
        group: "Eastern Anatomy",
        items: [
          "Eastern anatomy principles",
          "Meridian theory of Traditional Chinese Medicine",
          "The Taoist five elements",
        ],
      },
      {
        group: "Postures & Teaching",
        items: [
          "Over 25 Yin Yoga postures",
          "Adapting each pose for different bodies",
          "How long to hold each pose",
          "Studio props and home alternatives",
          "When and if adjustments are appropriate",
          "A variety of sequencing options",
        ],
      },
      {
        group: "Breath & Meditation",
        items: [
          "Pranayama techniques to support Yin",
          "Meditation in your Yin practice and teaching",
          "Integrating Yin Yoga into daily life",
        ],
      },
    ],
    who: [
      "Yoga teachers who wish to offer Yin classes",
      "Anyone who loves Yin Yoga",
      "Experienced instructors enhancing their teaching skill-set",
      "New instructors looking for guidance and support",
    ],
    includes: [
      "100% online and self-paced",
      "Lifetime access to all course material",
      "Downloadable PDFs, audio lessons and workbooks",
      "30 hours toward your Yoga Bliss 200-hour certification",
    ],
    faqs: [
      FAQ_SELF_PACED,
      {
        q: "Do I need to be a yoga teacher to take this course?",
        a: "Not at all! You need a 200-hour certification to teach yoga, but this course is open to everyone who wants to learn to practice and teach Yin Yoga.",
      },
      {
        q: "Will this course certify me to be a yoga instructor?",
        a: "It is not a 200-hour training, but you receive 30 hours of credit toward your Yoga Bliss 200-hour certification, or 30 CE credits if you already teach.",
      },
      FAQ_CE_EXAM,
      FAQ_ACCESS,
    ],
    quote: {
      text: "Through this Yin YTTC, I am able to deepen my understanding of Yin yoga… Lisa’s soft, clear and soothing voice is a highlight in this course!",
      name: "Serena",
    },
    hero: { src: "/images/dsc07441.jpg", alt: "Students kneeling in prayer pose in the shala", position: "center 35%", mobile: "58% center" },
    gallery: [ph.mudra, ph.groupSeated],
    included: ph.namaste,
    faqPhoto: ph.meditating,
    close: { line: "Slow down.", text: "Hold, soften and teach Yin with confidence. Lifetime access." },
    allianceCredit: true,
  },
  {
    slug: "30hour-yoga-anatomy-training",
    title: "Yoga Anatomy Training",
    hours: 30,
    format: "Online",
    tagline: "Expand and develop your understanding of the human body",
    intro:
      "Understand your body and how it moves. Learn the main muscles and joints, why you can or cannot go further in a posture, and how yoga affects your nervous system.",
    price: "USD 297",
    lead: "Gwendoline Ferreira",
    learn: [
      {
        group: "The Body",
        items: [
          "The main muscles, joints and their actions",
          "Why you can or cannot go further",
          "Fascia and releasing the plantar fascia",
        ],
      },
      {
        group: "Nervous System & Breath",
        items: [
          "How yoga impacts your nervous system",
          "Proprioception and the vagus nerve",
          "The relaxation process",
          "Benefits of diaphragmatic breathing",
        ],
      },
      {
        group: "Practice & Teaching",
        items: [
          "Practical anatomy: explore your own body’s limits",
          "Teaching asana classes with an anatomical focus",
          "Cueing and modifying for hyperextended knees",
        ],
      },
    ],
    who: [
      "Those who wish to learn more about their bodies",
      "Those who believe teachers need anatomy knowledge",
      "Those completing a full or partial 200-hour YTTC",
      "Teachers integrating anatomy into their teaching",
    ],
    includes: [
      "Lifetime access, including future updates",
      "Rewatchable video lectures",
      "Access to our online Yoga Anatomy community",
      "Access to our senior teacher for questions",
      "Downloadable PDFs, audio lessons and workbooks",
      "30 hours toward our online 200-hour YTTC",
    ],
    faqs: [
      FAQ_SELF_PACED,
      {
        q: "Do I need to be a yoga teacher to take this course?",
        a: "Not at all! This course is open to everyone who wants to learn more about their body and gain knowledge of yoga anatomy.",
      },
      {
        q: "Will this course certify me to be a yoga instructor?",
        a: "It is not a 200-hour training, but you receive 30 hours of credit toward your Yoga Bliss 200-hour certification, or 30 CE credits if you already teach.",
      },
      {
        q: "How much does the course cost?",
        a: "The regular price of the course is $297. Note that there are no refunds for this training.",
      },
      FAQ_ACCESS,
    ],
    quote: {
      text: "It was very instructional and filled with information that I can now bring to my practice… Gwen was always available to contact if I had any questions.",
      name: "Morgan",
    },
    hero: { src: "/images/yoga-bliss-110.jpg", alt: "A teacher assisting a student lying on her mat", position: "center 30%", mobile: "58% center" },
    gallery: [ph.handsOn, ph.forwardFold, ph.laughing],
    included: ph.smiling,
    faqPhoto: ph.gwenPrayer,
    close: { line: "Know the body.", text: "Muscles, joints and the nervous system, explained for the mat." },
    allianceCredit: true,
  },
  {
    slug: "prenatal-and-postnatal-yoga-teacher-training",
    title: "Prenatal & Postnatal Yoga Teacher Training",
    hours: 25,
    format: "Online",
    tagline: "Safe yoga classes for every trimester and postpartum",
    intro:
      "Gain the tools to support and empower students during and after pregnancy. Learn to create safe sequences for each trimester and postpartum, and adapt them to each woman, in groups or privately.",
    price: "USD 257",
    lead: "Gwendoline Ferreira",
    learn: [
      {
        group: "Pregnancy & Anatomy",
        items: [
          "Changes for mum and baby per trimester",
          "Safety guidelines for pregnant and postpartum students",
          "Applied anatomy for common complaints",
          "Overview of stages of labour and birth",
          "Postnatal depression: what it is",
        ],
      },
      {
        group: "Sequencing",
        items: [
          "Intention for each trimester",
          "Assessing and modifying postures for each stage",
          "Sequencing tips, templates and written sequences",
          "Functional movement and mobility series",
          "Special sequences: diastasis recti, miscarriage",
        ],
      },
      {
        group: "Teaching Tools",
        items: [
          "Pelvic floor toning practice and teaching",
          "Working the core muscles during pregnancy",
          "Side-lying savasana tutorial",
          "Guided meditation practice and scripts",
          "Pranayama practices",
        ],
      },
    ],
    who: [
      "Teachers welcoming pregnant women into their classes",
      "Those wishing to facilitate prenatal and postnatal classes",
      "Women learning to adapt their own practice",
    ],
    includes: [
      "Led classes for each trimester and postpartum",
      "An anatomy and physiology lecture per module",
      "Guided meditations with scripts",
      "Lifetime access to all course material",
      "Downloadable PDFs, audio lessons and workbooks",
    ],
    faqs: [
      {
        q: "When does the course begin and end?",
        a: "You can begin and end it as it suits you. The course is already fully available online. There are no live sessions.",
      },
      {
        q: "Do I need to be a yoga teacher to take this course?",
        a: "Not at all! This course is open to everyone who wants to learn more about yoga during and after pregnancy.",
      },
      {
        q: "Will this course certify me to be a yoga instructor?",
        a: "No, but if you are already a yoga teacher, you will receive 25 continuing education credits.",
      },
      FAQ_CE_EXAM,
      FAQ_ACCESS,
    ],
    quote: {
      text: "The course provides an overview on the stages of pregnancy and then does a deeper dive into creating a yoga class to support students safely.",
      name: "Rosalie",
    },
    hero: { src: "/images/prenatal-belly.jpg", alt: "A pregnant student resting her hands on her belly", position: "center 50%", mobile: "64% center" },
    gallery: [ph.armsRaised, ph.nostrilPair],
    included: P('yoga-bliss-94.jpg', 'A quiet bungalow terrace with rattan chairs'),
    faqPhoto: ph.gwenSeated,
    close: { line: "Mum and baby.", text: "Safe, confident classes for every trimester and postpartum." },
    allianceCredit: true,
  },
  {
    slug: "ashtanga-yoga-teacher-training",
    title: "Ashtanga Yoga Teacher Training",
    hours: 25,
    format: "Online",
    tagline: "Practice and teach the Ashtanga half primary series",
    intro:
      "Establish or re-establish a regular Ashtanga practice, or learn to offer your own classes. Detailed lectures on each asana and the philosophy of this traditional method, with led classes to practice at home.",
    price: "USD 257",
    lead: "Gwendoline Ferreira",
    learn: [
      {
        group: "Each Asana",
        items: [
          "Alignment and anatomy of each asana",
          "Vinyasa count and Sanskrit names",
          "Breath and bandhas",
        ],
      },
      {
        group: "The Method",
        items: [
          "The half primary series of Ashtanga Yoga",
          "Philosophy and theory of the practice",
          "Led classes to practice at home",
        ],
      },
    ],
    who: [
      "You wish to establish a daily asana practice",
      "You want to rebuild a strong Ashtanga foundation",
      "You want all alignment and cues in one place",
      "You want a community to keep you motivated",
    ],
    includes: [
      "Pre-recorded led classes",
      "Access to our senior teacher for questions",
      "Lifetime access to all course material",
      "Downloadable PDFs, audio lessons and workbooks",
      "25 hours toward your Yoga Bliss 200-hour certification",
    ],
    faqs: [
      FAQ_SELF_PACED,
      {
        q: "Do I need to be a yoga teacher to take this course?",
        a: "Not at all! You need a 200-hour certification to teach yoga, but this course is open to everyone.",
      },
      {
        q: "Will this course certify me to be a yoga instructor?",
        a: "It is not a 200-hour training, but you receive 25 hours of credit toward your Yoga Bliss 200-hour certification, or 25 CE credits if you already teach.",
      },
      FAQ_CE_EXAM,
      FAQ_ACCESS,
    ],
    quote: {
      text: "I am absolutely thrilled that I took the 25 hour online ashtanga training with Yoga Bliss. It was a very enriching experience… The course was very well structured and organized.",
      name: "Sophie",
    },
    hero: { src: "/images/yoga-bliss-106.jpg", alt: "A teacher assisting a kneeling backbend", position: "center 35%", mobile: "80% center" },
    gallery: [ph.handstandSpot, ph.inversion],
    included: ph.graduation,
    faqPhoto: ph.balance,
    close: { line: "Half primary.", text: "Every asana, count and cue in one place, with led classes for home." },
    allianceCredit: true,
  },
  {
    slug: "20-hour-restorative-yoga",
    title: "Restorative Yoga Teacher Training",
    hours: 20,
    format: "Online",
    tagline: "Learn how to practice and teach Restorative Yoga.",
    intro:
      "Learn simple techniques to practice and teach Restorative Yoga, a gentle, prop-supported style that soothes the nervous system and invites deep rest. Teach classes for all bodies and ages.",
    price: "USD 227",
    lead: "Gwendoline Ferreira",
    learn: [
      {
        group: "Learn How to Practice",
        items: [
          "What is Restorative Yoga?",
          "Restorative postures and their variations",
          "Guided pranayama and meditation",
          "Guided restorative classes",
        ],
      },
      {
        group: "Learn How to Teach",
        items: [
          "Restorative shapes and variations",
          "All 5 savasanas and how to guide them",
          "Sequence and lead powerful classes",
          "Restorative language and principles",
          "Integrating restorative poses into other styles",
          "Assisting students safely during practice",
        ],
      },
    ],
    who: [
      "Those who want to create restorative sequences and classes",
      "Those who believe in the power of relaxation",
      "Those who want more peace in their life",
    ],
    includes: [
      "100% online and self-paced",
      "Lifetime access to all course material",
      "Downloadable PDFs, audio lessons and workbooks",
      "20 hours toward your Yoga Bliss 200-hour certification",
    ],
    faqs: [
      {
        q: "When does the course begin and end?",
        a: "Whenever it suits you. If you follow the timeline provided, you can finish the course in just a few days.",
      },
      {
        q: "Do I need to be a yoga teacher to take this course?",
        a: "Not at all! This course is open to everyone who wants to learn more about Restorative Yoga, how to practice it and how to teach it.",
      },
      {
        q: "Will this course certify me to be a yoga instructor?",
        a: "It is not a 200-hour training, but you receive 20 hours of credit toward your Yoga Bliss 200-hour certification, or 20 CE credits if you already teach.",
      },
      FAQ_CE_EXAM,
      FAQ_ACCESS,
    ],
    quote: {
      text: "The Restorative Teacher Training… gave me a deep insight into the relaxation in a yogic way. I recommend this course very much to teachers of all styles of Yoga.",
      name: "Monica Hübner",
    },
    hero: { src: "/images/childs-pose-blocks.jpg", alt: "A student resting in child’s pose with blocks", position: "center 60%", mobile: "45% center" },
    gallery: [ph.bolster, ph.supported],
    included: ph.emptyShala,
    faqPhoto: ph.armsOut,
    close: { line: "Deep rest.", text: "Teach gentle, prop-supported classes for every body and age." },
    allianceCredit: true,
  },
  {
    slug: "20hour-yoga-philosophy-training",
    title: "Yoga Philosophy Training",
    hours: 20,
    format: "Online",
    tagline: "Bring yoga philosophy into your teaching and your life",
    intro:
      "Trace yoga from its ancient roots to modern practice, explore key aphorisms of the Yoga Sutras of Patanjali, and learn to live these teachings as a ‘householder’ in the modern world.",
    price: "USD 227",
    lead: "Lisa Nelson",
    learn: [
      {
        group: "Roots & Paths",
        items: [
          "History of yoga, from the Vedas to today",
          "The four paths of yoga",
          "The eight limbs of Ashtanga Yoga",
          "Key aphorisms of the Yoga Sutras",
        ],
      },
      {
        group: "Mind & Energy",
        items: [
          "The vrttis, fluctuations of the mind",
          "The kleshas and how to overcome them",
          "The pancha koshas, five layers of being",
          "The chakras and how to rebalance them",
        ],
      },
    ],
    who: [
      "Those who feel yoga is more than asana",
      "Those interested in becoming a yoga teacher",
      "Teachers wanting to expand their philosophy knowledge",
      "Teachers uncomfortable discussing philosophy in class",
    ],
    includes: [
      "100% online and self-paced",
      "Lifetime access to all course material",
      "Downloadable PDFs, audio lessons and workbooks",
      "20 hours toward our online 200-hour YTTC",
    ],
    faqs: [
      FAQ_SELF_PACED,
      {
        q: "Do I need to be a yoga teacher to take this course?",
        a: "Not at all! This course is open to everyone who wants to learn more about Yoga Philosophy.",
      },
      {
        q: "Will this course certify me to be a yoga instructor?",
        a: "It is not a 200-hour training, but you receive 20 hours of credit toward your Yoga Bliss 200-hour certification, or 20 CE credits if you already teach.",
      },
      FAQ_CE_EXAM,
      FAQ_ACCESS,
    ],
    hero: { src: "/images/28-31-oct-2018-1-of-1-e1614663024604.jpg", alt: "A student meditating in the dim shala", position: "center 50%", mobile: "42% center" },
    gallery: [ph.sunset, ph.smiling],
    included: ph.lecture,
    faqPhoto: ph.namasteRow,
    close: { line: "Beyond asana.", text: "Bring the Sutras, the koshas and the chakras into your teaching." },
    allianceCredit: true,
  },
  {
    slug: "pranayama-meditation-course",
    title: "Pranayama & Meditation Course",
    hours: 20,
    format: "Online",
    tagline: "Build a daily pranayama and meditation practice",
    intro:
      "Learn traditional pranayama and yogic meditation, explained in detail with teaching tips, and develop a daily sadhana that fits your level. Follow our 2-week schedule or your own.",
    price: "USD 227",
    lead: "Gwendoline Ferreira",
    learn: [
      {
        group: "Breath Foundations",
        items: [
          "Breathing waves and breath awareness",
          "Anatomy of the breath",
          "What is diaphragmatic breathing?",
          "Asana for pranayama and meditation",
        ],
      },
      {
        group: "Techniques",
        items: [
          "Kriyas",
          "Classical and modern pranayama techniques",
          "The use of bandhas",
          "Ratios in pranayama",
        ],
      },
      {
        group: "Meditation & Daily Practice",
        items: [
          "Meditation practices to clear agni nadi",
          "Chakra meditation step by step",
          "Combining mantra, pranayama and meditation",
          "How to develop a daily practice",
        ],
      },
    ],
    who: [
      "Those who wish to learn traditional techniques",
      "Those who believe in the power of prana",
      "Those wishing to teach pranayama and meditation",
      "Those bringing pranayama and meditation into daily life",
    ],
    includes: [
      "Lifetime access to lectures, videos, audios and PDFs",
      "A 2-week practice schedule",
      "Access to our senior teacher for questions",
    ],
    faqs: [
      FAQ_SELF_PACED,
      {
        q: "Do I need to be a yoga teacher to take this course?",
        a: "Not at all! This course is open to everyone who wants to learn how to practice and teach classical pranayama and yogic meditation.",
      },
      {
        q: "Will this course certify me to be a yoga instructor?",
        a: "This is not a 200-hour teacher training, but you will receive continuing education credit that you can register with Yoga Alliance.",
      },
      FAQ_CE_EXAM,
      FAQ_ACCESS,
    ],
    quote: {
      text: "The traditional meditation and pranayama course was wonderful, it really helped me to establish a daily practise that has made a huge difference to my personal sadhana.",
      name: "Lauren",
    },
    hero: { src: "/images/yoga-bliss-11-1710x750.jpg", alt: "A hand resting in a mudra on the knee", position: "center 50%", mobile: "58% center" },
    gallery: [ph.nostril, ph.nostrilPair, ph.meditating],
    included: ph.armsOut,
    faqPhoto: ph.gwenPrayer,
    close: { line: "Every breath.", text: "Build a daily sadhana with our 2-week schedule, or your own." },
    allianceCredit: true,
  },
  {
    slug: "the-science-of-sequencing",
    title: "The Science of Sequencing",
    hours: 20,
    format: "Online",
    tagline: "Create and deliver transformational yoga sequences",
    intro:
      "Go beyond memorised sequences. Learn to build intelligent, unique sequences that unfold with purpose and harmony, and offer each student space for transformation.",
    price: "USD 227",
    lead: "Lisa Nelson",
    learn: [
      {
        group: "Foundations",
        items: [
          "Where Vinyasa comes from",
          "The importance of “wise progression”",
          "How energetics are involved in every pose",
          "Prana and how it travels through the body",
          "Basic anatomy and biomechanics of human motion",
        ],
      },
      {
        group: "Building Sequences",
        items: [
          "The general arc structure for all styles",
          "The theory of transformation in sequencing",
          "Using your creativity as inspiration",
          "Tools for when you feel uninspired",
        ],
      },
      {
        group: "Teaching",
        items: [
          "Offering advanced poses, even outside your practice",
          "Meeting the needs of each student",
          "Techniques for enhancing your verbal cues",
        ],
      },
    ],
    who: [
      "Current yoga teachers wanting intelligent, unique sequences",
      "Future yoga teachers building sequencing skills",
      "Graduates who felt unprepared to sequence after YTT",
    ],
    includes: [
      "100% online and self-paced",
      "Lifetime access to all course material",
      "Downloadable PDFs, audio lessons and workbooks",
      "20 hours of Yoga Alliance continuing education",
    ],
    faqs: [
      FAQ_SELF_PACED,
      {
        q: "Do I need to be a yoga teacher to take this course?",
        a: "Not at all! This course is open to everyone who wants to learn how to sequence safe and intelligent yoga classes.",
      },
      {
        q: "Will this course certify me to be a yoga instructor?",
        a: "This is not a 200-hour teacher training, but you will receive continuing education credit that you can register with Yoga Alliance.",
      },
      FAQ_CE_EXAM,
      FAQ_ACCESS,
    ],
    hero: { src: "/images/yoga-bliss-13.jpg", alt: "A full class seated in the open-air shala", position: "center 55%", mobile: "50% center" },
    gallery: [ph.guiding, ph.wheel, ph.forwardFold],
    included: ph.mudra,
    faqPhoto: ph.discussion,
    close: { line: "Think in arcs.", text: "Build intelligent sequences that unfold with purpose." },
    allianceCredit: true,
  },
  {
    slug: "handstand-course",
    title: "Handstand Course",
    hours: 5,
    format: "Online",
    tagline: "The tools to help you find your best handstand",
    intro:
      "Handstands don’t require incredible strength or flexibility. With the right tools, tailored to your body, nearly everyone can learn, whether you are brand new or have been trying for a while.",
    price: "USD 77",
    learn: [
      {
        group: "Understanding",
        items: [
          "Evolutionary anatomy and how our bodies work",
          "The three main obstacles to handstand",
          "Active vs. passive range of motion",
        ],
      },
      {
        group: "Training",
        items: [
          "Proprioception: knowing where your body is",
          "Self-assessing your limitations and strengths",
          "Creating your own personalised training program",
        ],
      },
    ],
    who: [
      "Complete beginners to handstands",
      "Those who have been trying to master them",
      "Anyone looking for their best handstand yet",
    ],
    includes: [
      "100% self-paced",
      "Personalised feedback and support on your technique",
    ],
    faqs: [
      FAQ_SELF_PACED,
      {
        q: "Do I need to be strong or flexible already?",
        a: "No. Handstands don’t require incredible strength or flexibility. The course helps you find the tools that suit your body, whether you are brand new or have been trying for a while.",
      },
      {
        q: "Will I get feedback on my handstand?",
        a: "Yes. You receive personalised feedback and support on your technique.",
      },
      FAQ_ACCESS,
    ],
    hero: { src: "/images/yoga-bliss-12-1.jpg", alt: "Students spotting a handstand in the shala", position: "center 40%", mobile: "40% center" },
    gallery: [ph.handstandSpot, ph.inversion],
    included: ph.wheel,
    faqPhoto: ph.balance,
    close: { line: "Upside down.", text: "Personalised feedback on your technique, at your own pace." },
    allianceCredit: false,
  },
  {
    slug: "nauli-course",
    title: "Nauli Kriya Course",
    hours: 5,
    format: "Online",
    tagline: "Learn how to practice Nauli Kriya",
    intro:
      "Learn to practice Nauli Kriya, a traditional abdominal purification technique referenced in the Hatha Yoga Pradipika, with support from our teacher during and after this 5-day course.",
    price: "USD 77",
    lead: "Gwendoline Ferreira",
    learn: [
      {
        group: "The Technique",
        items: [
          "Nauli as one of the Shatkarmas",
          "References in the Hatha Yoga Pradipika",
          "How to practice Nauli Kriya",
          "Integrating nauli into your daily life",
        ],
      },
      {
        group: "The Benefits",
        items: [
          "Supporting digestive and reproductive systems",
          "Strengthening the abdominal muscles",
          "Stimulating manipura chakra",
          "Eliminating toxins",
          "Preparing for advanced pranayama techniques",
        ],
      },
    ],
    who: [
      "Those who wish to learn traditional yogic techniques",
      "Those who believe yoga is not just asana",
      "Those who want to start a daily kriya practice",
      "Those wishing to improve digestion and immunity",
    ],
    includes: [
      "5-day, 100% online and self-paced course",
      "Support from Gwendoline during and after the course",
    ],
    faqs: [
      {
        q: "When does the course begin and end?",
        a: "Whenever it suits you. The course is fully available online and follows a 5‑day schedule.",
      },
      {
        q: "Do I need experience with kriyas?",
        a: "No. You learn nauli step by step, and Gwendoline supports you during and after the course.",
      },
      FAQ_ACCESS,
    ],
    hero: { src: "/images/gwen-141.jpg", alt: "Gwendoline Ferreira seated cross-legged by the pool", position: "center 45%", mobile: "center 35%" },
    gallery: [ph.meditating, ph.armsRaised],
    included: ph.emptyShala,
    faqPhoto: ph.nostril,
    close: { line: "Five days.", text: "Learn nauli step by step, with Gwendoline’s support during and after." },
    allianceCredit: false,
  },
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
