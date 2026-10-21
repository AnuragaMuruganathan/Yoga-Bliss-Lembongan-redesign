import type { Metadata } from 'next';
import { PhotoMarquee } from '@/components/sections/PhotoMarquee';

export const metadata: Metadata = {
  title: 'Terms & conditions',
  description: 'Booking, payment and cancellation terms for classes, teacher trainings and retreats at Yoga Bliss Lembongan.',
  alternates: { canonical: '/terms-conditions' },
};

const sections = [
  {
    title: 'Teacher trainings, workshops & retreats',
    items: [
      'Yoga Bliss reserves the right to refuse admission to a teacher training, workshop or retreat.',
      'All trainees must have their own travel and medical insurance for the duration of the training.',
      'By signing up to a teacher training course, you commit to attending 100% of the classes with dedication and an open heart.',
      'Yoga Bliss is not responsible for any issues or complaints with Green Garden Bungalows and Restaurant.',
      'The deposit is non-refundable.',
      'Full payment is due 30 days before the training begins. If payment is not made by then, your place may be offered to another student and your deposit forfeited.',
      'If you cancel more than 30 days before the start date, you are entitled to a refund, excluding the non-refundable deposit.',
      'If you cannot join within 30 days of the start date, for any reason, there is no refund. This is why travel insurance is required.',
      'Yoga Bliss may cancel or reschedule a course if the minimum number of students is not reached, with a full refund. If a course is rescheduled, you may choose a replacement course within 12 months, in which case no refund is given.',
      'If a student is asked to leave due to disrespectful or disruptive behaviour, no refund is given.',
    ],
  },
  {
    title: 'Drop-in classes\u00a0& passes',
    items: [
      'Yoga Bliss reserves the right to refuse admission to a yoga class.',
      'All purchases are non-refundable (drop-ins and class passes).',
      'All students must have their own travel and medical insurance.',
      'Please stay for the entire class to avoid disturbing other students.',
      'Children under 10 are not allowed in yoga classes.',
      'Yoga Bliss is not responsible for any issues or complaints with Green Garden Bungalows and Restaurant.',
    ],
  },
];

export default function Terms() {
  return (
    <>
      <section className="wrap pb-[var(--section-y)] pt-[calc(var(--header-h)+2rem)]">
        <h1 className="lock-yoga text-[clamp(3.5rem,14vw,14rem)]" data-hero="clip">
          Terms
        </h1>
        <p data-hero className="t-lead mt-6 max-w-[40ch]" style={{ ['--i' as string]: 1 }}>
          Please read these before you book a class, training or retreat.
        </p>
        <div className="mt-10 grid gap-x-[var(--gutter)] gap-y-6 lg:grid-cols-2 lg:items-start">
          {sections.map((s, i) => (
            <div key={s.title} data-reveal style={{ ['--i' as string]: i }} className="bg-sand px-5 py-7 sm:p-8 lg:p-10">
              <h2 className="t-h2 max-w-[18ch]">{s.title}</h2>
              {/* Numbered so a clause can be referred to by number */}
              <ol className="mt-6 space-y-4">
                {s.items.map((it, j) => (
                  <li key={it} className="grid max-w-[66ch] grid-cols-[1.75rem_1fr] gap-x-2">
                    <span className="font-semibold tabular-nums text-mint-deep">
                      {j + 1}.
                    </span>
                    <span>{it}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>
      <PhotoMarquee />
    </>
  );
}
