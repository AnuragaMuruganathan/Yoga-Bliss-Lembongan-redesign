import Image from 'next/image';
import Link from 'next/link';
import { courses } from '@/content/courses';

type Row = { label: string; meta: string; href: string };
type Group = { title: string; summary: string; rows: Row[] };

const online200 = courses.find((c) => c.slug === '200hour-online-yttc');
const vinyasa = courses.find((c) => c.slug.startsWith('50-hour'));
const modules = courses.filter((c) => c.hours >= 20 && c.hours <= 30);
const short = courses.filter((c) => c.hours < 20);

const groups: Group[] = [
  {
    title: '200-hour Yin & Yang YTT',
    summary: 'In person · three weeks on the island',
    rows: [
      { label: 'Yang mornings, yin afternoons', meta: 'Yoga Alliance RYS 200', href: '/200hour' },
      { label: 'Apply for the next intake', meta: 'Application', href: '/application' },
    ],
  },
  {
    title: '300-hour Advanced YTT',
    summary: 'In person · for certified teachers',
    rows: [{ label: 'Deepen your teaching', meta: 'Yoga Alliance RYS 300', href: '/300-hour' }],
  },
  ...(vinyasa
    ? [
        {
          title: '50-hour Vinyasa Sequencing',
          summary: vinyasa.dates ? `In person · ${vinyasa.dates}` : 'In person',
          rows: [{ label: 'Craft creative, intelligent flows', meta: vinyasa.price?.split(' (')[0] ?? '', href: `/${vinyasa.slug}` }],
        },
      ]
    : []),
  ...(online200
    ? [
        {
          title: '200-hour Online YTT',
          summary: `Self-paced · ${online200.price}`,
          rows: [{ label: 'Certify from home, lifetime access', meta: online200.price ?? '', href: `/${online200.slug}` }],
        },
      ]
    : []),
  {
    title: 'Specialty modules',
    summary: '20 to 30 hours · online · CE credits',
    rows: modules.map((c) => ({ label: `${c.hours}h ${c.title}`, meta: c.price ?? '', href: `/${c.slug}` })),
  },
  {
    title: 'Short courses',
    summary: '5 hours · online',
    rows: short.map((c) => ({ label: c.title, meta: c.price ?? '', href: `/${c.slug}` })),
  },
];

export function Trainings({ withPhoto = true }: { withPhoto?: boolean }) {
  return (
    <section aria-labelledby="train-title" className="wrap section grid gap-x-[var(--gutter)] gap-y-10 lg:grid-cols-12">
      <div className={withPhoto ? 'lg:col-span-6' : 'lg:col-span-8 lg:col-start-3'} style={{ containerType: 'inline-size' }}>
        <h2 id="train-title" data-reveal className="lock-yoga text-[25.5cqw] leading-[0.8]">
          Train
          <span className="sr-only"> as a yoga teacher</span>
        </h2>
        <div className="mt-6 space-y-1.5">
          {groups.map((g, i) => (
            <details key={g.title} open={i === 0} data-reveal style={{ ['--i' as string]: i }} className="group bg-sand">
              <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-4 px-5 transition-colors hover:bg-mint-soft motion-reduce:transition-none">
                <span>
                  <span className="block font-semibold">{g.title}</span>
                  <span className="t-small block text-muted">{g.summary}</span>
                </span>
                <span aria-hidden="true" className="acc-plus text-2xl font-light">
                  +
                </span>
              </summary>
              <div className="acc-panel">
                <div>
                  <ul className="space-y-1 px-5 pb-5">
                    {g.rows.map((r) => (
                      <li key={r.href + r.label}>
                        <Link href={r.href} className="group/row flex flex-col gap-0.5 py-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                          <span className="link">{r.label}</span>
                          <span className="t-small shrink-0 tabular-nums text-muted transition-colors group-hover/row:text-ink motion-reduce:transition-none sm:text-base">{r.meta}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>

      {withPhoto && (
        <div className="relative lg:col-span-6">
          <div className="sticky top-[calc(var(--header-h)+1rem)] grid grid-cols-6 gap-1.5">
            <div data-reveal="clip" className="relative col-span-6 aspect-[3/2] overflow-hidden">
              <Image
                src="/images/yoga-bliss-101.jpg"
                alt="Teacher training graduates in the shala around a flower mandala"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div data-reveal="clip" className="relative col-span-6 aspect-[4/3] overflow-hidden sm:col-span-4" style={{ ['--i' as string]: 1 }}>
              <Image src="/images/yoga-bliss-118.jpg" alt="An anatomy lecture in the indoor shala" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 66vw, 100vw" className="object-cover" />
            </div>
            {/* A full-width strip on phones, a centred tile beside the lecture photo from sm */}
            <div className="col-span-6 flex items-center justify-between gap-4 bg-mint p-4 sm:col-span-2 sm:flex-col sm:items-start sm:justify-center sm:gap-5 lg:p-5">
              <p className="font-semibold leading-snug">Registered with Yoga Alliance</p>
              <div className="flex shrink-0 flex-wrap gap-2">
                <Image src="/images/rys-200-around-black.jpg" alt="Yoga Alliance RYS 200" width={72} height={72} className="size-14 rounded-full mix-blend-multiply lg:size-[4.5rem]" />
                <Image src="/images/rys-300-around-black.jpg" alt="Yoga Alliance RYS 300" width={72} height={72} className="size-14 rounded-full mix-blend-multiply lg:size-[4.5rem]" />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
