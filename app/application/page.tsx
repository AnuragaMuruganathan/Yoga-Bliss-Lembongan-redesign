import type { Metadata } from 'next';
import Link from 'next/link';
import { SimpleHero } from '@/components/sections/SimpleHero';
import { EnquiryForm } from '@/components/ui/EnquiryForm';
import { courses } from '@/content/courses';
import { PhotoMarquee } from '@/components/sections/PhotoMarquee';

export const metadata: Metadata = {
  title: 'YTTC application',
  description: 'Apply for a yoga teacher training at Yoga Bliss Lembongan.',
};

const courseOptions = [
  '200-hour Yin & Yang YTT (in person)',
  '300-hour Advanced YTT (in person)',
  ...courses.map((c) => `${c.hours}-hour ${c.title} (${c.format.toLowerCase()})`),
];

export default function Application() {
  return (
    <>
      <SimpleHero
        title="Apply"
        fit={17}
        lead="Tell us about your practice and the training you’d like to join. We’ll reply with dates, prices and next steps."
        image={{ src: '/images/yoga-bliss-129.jpg', alt: 'Trainees talking together on cushions in the shala', position: '70% 50%' }}
        action={{ label: 'Start your application', href: '#form' }}
      />
      <section className="bg-sand">
        <div className="wrap section grid gap-x-[var(--gutter)] gap-y-10 lg:grid-cols-12 lg:items-start">
          {/* First in the source so phones read the requirements before the form */}
          <aside className="space-y-4 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:col-span-4 lg:col-start-9">
            <div data-reveal className="bg-mint p-6">
              <h2 className="font-display text-[1.75rem] font-bold leading-tight">Good to know</h2>
              <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-mint-deep">
                <li>We recommend at least 6 months of regular practice for the 200-hour.</li>
                <li>A non-refundable deposit secures your place.</li>
                <li>Full payment is due 30 days before the training starts.</li>
                <li>Travel and medical insurance is required.</li>
              </ul>
            </div>
            <ul data-reveal className="font-semibold" style={{ ['--i' as string]: 1 }}>
              <li>
                <Link href="/terms-conditions" className="link inline-flex min-h-11 items-center gap-2">
                  Terms & conditions <span aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="link inline-flex min-h-11 items-center gap-2">
                  What graduates say <span aria-hidden="true">→</span>
                </Link>
              </li>
            </ul>
          </aside>
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1">
            <h2 className="sr-only">Application form</h2>
            <EnquiryForm
              id="form"
              kind="application"
              submitLabel="Send my application"
              doneText="Your application is on its way. We’ll reply within 24–48 hours with dates, prices and next steps."
              fields={[
                { group: 'About you', name: 'name', label: 'Full name', required: true, autoComplete: 'name', errorText: 'Please add your full name.' },
                { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email', errorText: 'Please add your email address.' },
                { name: 'whatsapp', label: 'WhatsApp or phone', type: 'tel', autoComplete: 'tel' },
                { name: 'country', label: 'Country', autoComplete: 'country-name' },
                { group: 'Your training', name: 'course', label: 'Training', required: true, options: courseOptions, errorText: 'Please choose a training.' },
                { name: 'dates', label: 'Preferred dates', help: 'A month or exact dates.', autoComplete: 'off' },
                { name: 'practice', label: 'Years of practice', options: ['Less than 6 months', '6 months to 2 years', '2 to 5 years', 'More than 5 years'], wide: true },
                { name: 'about', label: 'Why this training?', textarea: true, required: true, wide: true, errorText: 'Please tell us a little about why you’d like to join.' },
              ]}
            />
          </div>
        </div>
      </section>
      <PhotoMarquee photos={['/images/yoga-bliss-101.jpg', '/images/yoga-bliss-118.jpg', '/images/yoga-bliss-110.jpg', '/images/yoga-bliss-125.jpg', '/images/yoga-bliss-57.jpg', '/images/dsc07326.jpg', '/images/yoga-bliss-30-2.jpg', '/images/yoga-bliss-2-1.jpg']} />
    </>
  );
}
