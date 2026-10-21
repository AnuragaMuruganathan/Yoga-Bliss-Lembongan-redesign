import Image from 'next/image';

const figures = [
  { figure: '2016', text: 'Opened in April by international teachers and locals, for everyone.' },
  { figure: '6%', text: 'Of 200h and 300h training income goes back to the island and its ocean.' },
  { figure: '30 min', text: 'By boat from Bali. The beach is a five-minute walk.' },
  { figure: '2', text: 'Shalas: open-air wood, and air-conditioned with a mountain of props.' },
];

export function Intro() {
  return (
    <section className="wrap grid gap-x-[var(--gutter)] pb-[var(--section-y)] pt-[calc(var(--section-y)*0.5)] gap-y-10 lg:grid-cols-12">
      <div data-reveal="clip" className="relative aspect-[4/5] overflow-hidden lg:col-span-5 lg:row-span-2 lg:aspect-auto lg:min-h-[44rem]">
        <Image
          src="/images/yoga-bliss-13.jpg"
          alt="A circle of students in the open-air wooden shala"
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="zoom-slow object-cover"
        />
      </div>

      <div className="lg:col-span-6 lg:col-start-7 lg:self-end">
        <h2 data-reveal className="t-h2 max-w-[18ch]">
          An island shala, open to everyone
        </h2>
        <p data-reveal className="t-lead mt-6 max-w-[34ch]" style={{ ['--i' as string]: 1 }}>
          A wooden shala in a banana-tree jungle behind Green Garden. Daily classes, retreats and trainings.
        </p>
      </div>

      <dl className="grid content-start gap-x-[var(--gutter)] gap-y-7 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
        {figures.map((f, i) => (
          <div key={f.figure} data-reveal className="flex flex-col gap-3 bg-sand p-5 lg:p-6" style={{ ['--i' as string]: i + 2 }}>
            <dt className="font-display text-[clamp(2.4rem,3.6vw,3.4rem)] font-bold leading-none tracking-[-0.02em] tabular-nums">{f.figure}</dt>
            <dd className="max-w-[28ch]">{f.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
