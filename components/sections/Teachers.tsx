import Image from 'next/image';
import { teachers } from '@/content/site';

/** Two teachers sit side by side as compact portrait + bio rows; three become a tidy row of smaller portraits. */
export function Teachers({ names, title = 'Your teachers' }: { names?: string[]; title?: string }) {
  const list = names ? teachers.filter((t) => names.includes(t.name)) : teachers;
  const pair = list.length === 2;
  return (
    <section className="wrap section">
      <h2 data-reveal className="t-h2 mb-10">
        {title}
      </h2>
      <div className={`grid gap-x-[calc(var(--gutter)*2)] gap-y-12 ${pair ? 'md:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
        {list.map((t, i) => (
          <figure
            key={t.name}
            data-reveal
            style={{ ['--i' as string]: i }}
            className={`group grid items-start gap-x-6 gap-y-4 ${pair ? 'grid-cols-[minmax(0,9rem)_1fr] sm:grid-cols-[minmax(0,15rem)_1fr]' : ''}`}
          >
            <div className={`relative aspect-[4/5] overflow-hidden bg-sand ${pair ? '' : 'max-w-[24rem]'}`}>
              <Image
                src={t.image}
                alt={`Portrait of ${t.name}`}
                fill
                sizes={pair ? '(min-width: 640px) 240px, 144px' : '(min-width: 1024px) 24rem, (min-width: 640px) 45vw, 100vw'}
                className={`object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04] ${t.imageClass ?? ''}`}
                style={{ objectPosition: t.position }}
              />
            </div>
            <figcaption>
              <p className="font-display text-[clamp(1.4rem,2.2vw,1.75rem)] font-bold leading-tight">{t.name}</p>
              <p className="mt-1 font-semibold">
                {t.role} · {t.styles}
              </p>
              <p className="mt-2 max-w-[42ch]">{t.bio}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
