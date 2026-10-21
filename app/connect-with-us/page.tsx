import type { Metadata } from 'next';
import Link from 'next/link';
import { SimpleHero } from '@/components/sections/SimpleHero';
import { EnquiryForm } from '@/components/ui/EnquiryForm';
import { MapBlock } from '@/components/sections/MapBlock';
import { site } from '@/content/site';
import { PhotoMarquee } from '@/components/sections/PhotoMarquee';

export const metadata: Metadata = {
  title: 'Connect with us',
  description: 'Email Yoga Bliss Lembongan about classes, retreats or teacher training. We reply within 24–48 hours.',
};

export default function Connect() {
  return (
    <>
      <SimpleHero
        title="Connect"
        fit={13.5}
        lead="Questions about classes, retreats or trainings? Write to us below."
        image={{ src: '/images/dsc08251.jpg', alt: 'The garden path leading to the shala with a chalkboard sign' }}
        action={{ label: 'Send a message', href: '#message' }}
      />
      <section className="bg-sand">
        <div className="wrap grid gap-x-[var(--gutter)] gap-y-12 pb-[calc(var(--section-y)*0.5)] pt-[var(--section-y)] lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div data-reveal>
              <h2 className="t-h2">By email</h2>
              <a href={`mailto:${site.email}`} className="link mt-3 block break-all text-[clamp(1.2rem,2vw,1.6rem)] font-semibold text-mint-deep">
                {site.email}
              </a>
              <p className="mt-1">Classes, teacher training and online courses.</p>
              <a href={`mailto:${site.retreatEmail}`} className="link mt-4 block break-all text-[clamp(1.2rem,2vw,1.6rem)] font-semibold text-mint-deep">
                {site.retreatEmail}
              </a>
              <p className="mt-1">Retreats and availability.</p>
            </div>
            <div data-reveal className="bg-mint p-6" style={{ ['--i' as string]: 1 }}>
              <p className="font-display text-[clamp(1.4rem,2.2vw,1.75rem)] font-bold leading-tight text-balance">No need to book a class</p>
              <p className="mt-2">
                Drop in at 8am or 5pm.{' '}
                <Link href="/daily-yoga" className="font-semibold underline underline-offset-4">
                  See the daily schedule
                </Link>
                .
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2 className="t-h2 mb-6">Send a message</h2>
            <EnquiryForm
              id="message"
              kind="contact"
              submitLabel="Send message"
              doneText="Your message is on its way. We’ll be in touch within 24–48 hours."
              fields={[
                { name: 'name', label: 'Name', required: true, autoComplete: 'name' },
                { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
                { name: 'topic', label: 'Topic', options: ['Daily classes', 'Private class', 'Retreat', 'Teacher training', 'Online course', 'Something else'], wide: true },
                { name: 'message', label: 'Message', textarea: true, required: true, wide: true },
              ]}
            />
          </div>
        </div>
        <div className="wrap">
          <hr className="border-ink/10" />
        </div>
      </section>
      <MapBlock />
      <PhotoMarquee />
    </>
  );
}
