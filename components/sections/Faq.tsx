import Image from 'next/image';

type Props = {
  title?: string;
  items: { q: string; a: string }[];
  image?: { src: string; alt: string };
  tone?: 'ground' | 'sand';
};

export function Faq({ title = 'Questions, answered', items, image, tone = 'ground' }: Props) {
  if (!items.length) return null;
  return (
    <section className={tone === 'sand' ? 'bg-sand' : 'bg-ground'}>
      <div className="wrap section grid gap-x-[var(--gutter)] gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 data-reveal className="t-h2 max-w-[14ch]">
            {title}
          </h2>
          {image && (
            <div data-reveal="clip" className="relative mt-8 hidden aspect-[4/5] overflow-hidden lg:block">
              <Image src={image.src} alt={image.alt} fill sizes="40vw" className="object-cover" />
            </div>
          )}
        </div>
        <div className="space-y-1.5 lg:col-span-7">
          {items.map((f, i) => (
            <details key={f.q} open={i === 0} data-reveal style={{ ['--i' as string]: i }} className={tone === 'sand' ? 'bg-ground' : 'bg-sand'}>
              <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 px-5 py-4 font-semibold transition-colors hover:bg-mint-soft">
                {f.q}
                <span aria-hidden="true" className="acc-plus text-2xl font-light">
                  +
                </span>
              </summary>
              <div className="acc-panel">
                <div>
                  <p className="max-w-[60ch] px-5 pb-5">{f.a}</p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
