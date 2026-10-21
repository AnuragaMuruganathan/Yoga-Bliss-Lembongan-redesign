import Image from 'next/image';
import Link from 'next/link';
import type { Course, Photo } from '@/content/courses';
import { enrolUrls } from '@/content/enrol';
import { FitText } from '@/components/ui/FitText';
import { SplitFeature } from './SplitFeature';

type Hero = NonNullable<Course['hero']>;

/** Heroes for pages whose data lives outside courses.ts. */
const heroFallback: Record<string, Hero> = {
  '200hour': { src: '/images/yoga-bliss-125.jpg', alt: 'Trainees seated in a circle, sharing', position: 'center 45%', mobile: '62% center' },
};

const vars = (v: Record<string, string | number>) => v as React.CSSProperties;

/** "USD 997 (course only)" → ["USD", "997"]. */
function splitPrice(price?: string) {
  const p = price?.split(' (')[0].trim();
  if (!p) return undefined;
  const m = p.match(/^([A-Z]{3})\s+(.+)$/);
  return m ? { cur: m[1], amount: m[2] } : { cur: '', amount: p };
}

function Action({ href, label, className }: { href: string; label: string; className: string }) {
  const inner = (
    <>
      {label} <span className="arrow">→</span>
    </>
  );
  return href.startsWith('http') ? (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={className}>
      {inner}
    </Link>
  );
}

function Price({ price, className = '' }: { price: { cur: string; amount: string }; className?: string }) {
  return (
    <p className={`font-display font-bold leading-none tracking-[-0.02em] tabular-nums ${className}`}>
      {price.cur && <span className="mr-1.5 align-[0.55em] font-sans text-[0.38em] font-semibold tracking-[0.04em]">{price.cur}</span>}
      {price.amount}
    </p>
  );
}

export function CoursePage({ course: c, photos: photoOverride }: { course: Course; photos?: string[] }) {
  const enrol = enrolUrls[c.slug];
  const action = enrol ? { label: c.format === 'Online' ? 'Enrol now' : 'Book now', href: enrol } : { label: 'Apply now', href: '/application' };
  const price = splitPrice(c.price);

  // Photos: explicit fields from the course, or an ordered list (gallery ×3, then "included").
  const loose: Photo[] = (photoOverride ?? []).map((src) => ({ src, alt: '' }));
  const hero = c.hero ?? heroFallback[c.slug] ?? { src: loose[0]?.src ?? '/images/yoga-bliss-13.jpg' };
  const gallery = (c.gallery ?? loose.slice(0, 3)).filter((p) => p.src !== hero.src).slice(0, 3);
  const included = c.included ?? loose[3];
  const faqPhoto = c.faqPhoto;
  const faqs = c.faqs ?? [];

  if (process.env.NODE_ENV === 'development') {
    const srcs = [hero.src, ...gallery.map((p) => p.src), included?.src, faqPhoto?.src].filter(Boolean);
    const dupes = srcs.filter((s, i) => srcs.indexOf(s) !== i);
    if (dupes.length) console.warn(`[CoursePage] ${c.slug}: photo used twice on the page: ${dupes.join(', ')}`);
  }

  const fit = c.hours >= 100 ? 14.2 : c.hours >= 10 ? 15.6 : 18;
  const titleFit = Math.min(13, 150 / Math.max(c.title.length, 9));
  /** Long subtitles wrap on phones instead of shrinking to a hairline. */
  const longTitle = c.title.length > 22;

  const chips = [
    c.format === 'Online' ? 'Online · self‑paced' : 'In person · Lembongan',
    c.dates,
    c.allianceLabel ?? (c.allianceCredit ? 'Yoga Alliance CE' : undefined),
  ].filter(Boolean) as string[];

  const close = c.close ?? {
    line: c.format === 'Online' ? 'Your own pace.' : 'One island.',
    text:
      c.format === 'Online'
        ? 'Lifetime access, on every device. Questions? Email us before you enrol.'
        : 'Places are limited. Apply now and we’ll be in touch within 24–48 hours.',
  };
  const closeTop = `${c.hours} hours.`;
  const closeFit = Math.min(11, 125 / Math.max(closeTop.length, close.line.length));

  const n = gallery.length;

  return (
    <>
      {/* Hero */}
      <section className="flex min-h-svh flex-col pt-[var(--header-h)]">
        <div className="wrap overflow-hidden">
          <h1 className="pt-2">
            <span className="block">
              <FitText reveal initial={fit} max={30} maxH={24} className="lock-yoga">
                {`${c.hours} hours`}
              </FitText>
            </span>
            <span className={`${longTitle ? 'hidden sm:block' : 'block'} text-right`}>
              <FitText reveal initial={titleFit} max={15} maxH={11} className="lock-bliss" style={vars({ '--i': 1 })}>
                {c.title}
              </FitText>
            </span>
            {longTitle && (
              <span data-reveal style={vars({ '--i': 1 })} className="lock-bliss mt-1.5 block text-balance text-right text-[clamp(1.05rem,5.6vw,1.6rem)] font-light leading-[1.08] sm:hidden">
                {c.title}
              </span>
            )}
          </h1>
        </div>

        <div className="wrap grid gap-6 pb-6 pt-5 lg:grid-cols-12 lg:items-end lg:pb-8">
          <p data-reveal className="t-lead max-w-[36ch] lg:col-span-7" style={vars({ '--i': 2 })}>
            {c.intro}
          </p>
          <div data-reveal className="flex flex-col gap-4 lg:col-span-5 lg:items-end" style={vars({ '--i': 3 })}>
            <ul className="flex flex-wrap gap-1.5 lg:justify-end">
              {chips.map((f) => (
                <li key={f} className="bg-mint-soft px-3 py-1.5 text-[0.9rem] font-semibold">
                  {f}
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:justify-end">
              {price && (
                <div className="flex items-end gap-3">
                  <Price price={price} className="text-[clamp(2.25rem,3.4vw,3rem)]" />
                  {c.priceNote && <span className="t-small max-w-[18ch] text-muted">{c.priceNote}</span>}
                </div>
              )}
              <Action {...action} className="btn min-h-14 w-full px-8 text-base sm:w-auto" />
            </div>
          </div>
        </div>

        <div data-reveal="clip" className="relative min-h-[8rem] flex-1 overflow-hidden" style={vars({ '--i': 1 })}>
          <Image
            src={hero.src}
            alt={hero.alt ?? `${c.title} at Yoga Bliss`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[var(--pos-m)] lg:object-[var(--pos)]"
            style={vars({ '--pos': hero.position ?? '50% 50%', '--pos-m': hero.mobile ?? hero.position ?? '50% 50%' })}
          />
        </div>
      </section>

      {/* Learn: the gallery follows the module column's height on desktop, and its grid follows the photo count. */}
      <section className="bg-sand">
        <div className="wrap section grid gap-x-[var(--gutter)] gap-y-10 lg:grid-cols-12">
          <div className={n ? 'lg:col-span-7' : 'lg:col-span-12'} style={{ containerType: 'inline-size' }}>
            <h2 data-reveal className="lock-yoga text-[27cqw] leading-[0.8]">
              Learn
            </h2>
            <div className="mt-6 space-y-1.5">
              {c.learn.map((g, i) => (
                <details key={g.group} open={i === 0} data-reveal style={vars({ '--i': i })} className="bg-ground">
                  <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-4 px-5 font-semibold transition-colors hover:bg-mint-soft">
                    {g.group}
                    <span aria-hidden="true" className="acc-plus text-2xl font-light">
                      +
                    </span>
                  </summary>
                  <div className="acc-panel">
                    <div>
                      <ul className="grid gap-x-8 gap-y-1.5 px-5 pb-5 sm:grid-cols-2">
                        {g.items.map((it) => (
                          <li key={it} className="flex gap-3">
                            <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-mint-deep" />
                            {it}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </details>
              ))}
            </div>
            {c.lead && (
              <p data-reveal className="mt-6 font-medium">
                Led by {c.lead}.
              </p>
            )}
          </div>
          {n > 0 && (
            <div className="relative lg:col-span-5 lg:min-h-[26rem]">
              <div
                className={`grid gap-1.5 lg:absolute lg:inset-0 ${
                  n === 3 ? 'grid-cols-2 lg:grid-rows-[3fr_2fr]' : n === 2 ? 'grid-cols-2 lg:grid-cols-1 lg:grid-rows-2' : ''
                }`}
              >
                {gallery.map((p, i) => {
                  const sizes = n === 3 && i > 0 ? '(min-width: 1024px) 20vw, 50vw' : n === 2 ? '(min-width: 1024px) 40vw, 50vw' : '(min-width: 1024px) 40vw, 100vw';
                  const tile = n === 3 ? (i === 0 ? 'col-span-2 aspect-[3/2]' : 'aspect-square') : n === 2 ? 'aspect-[4/5]' : 'aspect-[4/3]';
                  return (
                    <div key={p.src} data-reveal="clip" style={vars({ '--i': i })} className={`relative overflow-hidden ${tile} lg:aspect-auto`}>
                      <Image
                        src={p.src}
                        alt={p.alt}
                        fill
                        sizes={sizes}
                        className="object-cover"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {(c.who?.length ?? 0) + (c.includes?.length ?? 0) > 0 && (
        <SplitFeature
          title={c.includes?.length ? 'What’s included' : 'Who is it for?'}
          items={c.includes?.length ? c.includes : c.who}
          image={included ?? { src: hero.src, alt: '' }}
          tone="mint-soft"
          flip
        >
          {c.includes?.length && c.who?.length ? (
            <div data-reveal style={vars({ '--i': 3 })}>
              <h3 className="mb-2 font-display text-[1.6rem] font-bold">Who is it for?</h3>
              <ul className="space-y-1.5 font-medium">
                {c.who.map((w) => (
                  <li key={w} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-mint-deep" />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </SplitFeature>
      )}

      {c.quote && (
        <section className="bg-mint">
          <figure className="wrap section">
            <blockquote data-reveal className="max-w-[48ch] text-balance font-display text-[clamp(1.35rem,2.2vw,2rem)] font-bold leading-[1.2] tracking-[-0.015em]">
              “{c.quote.text.replace(/^[“"]|[”"]$/g, '')}”
            </blockquote>
            <figcaption data-reveal style={vars({ '--i': 1 })} className="mt-5 font-semibold">
              — {c.quote.name}
            </figcaption>
          </figure>
        </section>
      )}

      {/* FAQ: the photo stretches to the accordion's height; without one, the questions run in two columns. */}
      {faqs.length > 0 && (
        <section className="bg-ground">
          <div className={`wrap section grid gap-x-[var(--gutter)] gap-y-8 ${faqPhoto ? 'lg:grid-cols-12' : ''}`}>
            {faqPhoto && (
              <div data-reveal="clip" className="relative hidden min-h-[26rem] overflow-hidden lg:col-span-5 lg:block">
                <Image src={faqPhoto.src} alt={faqPhoto.alt} fill sizes="(min-width: 1024px) 40vw, 1px" className="object-cover" />
              </div>
            )}
            <div className={faqPhoto ? 'lg:col-span-7' : ''}>
              <h2 data-reveal className="t-h2 max-w-[14ch]">
                Questions, answered
              </h2>
              <div className={`mt-8 grid gap-1.5 ${faqPhoto ? '' : 'lg:grid-cols-2 lg:items-start'}`}>
                {faqs.map((f, i) => (
                  <details key={f.q} open={i === 0} data-reveal style={vars({ '--i': i })} className="bg-sand">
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
          </div>
        </section>
      )}

      {/* Closing statement, with the price beside the button. */}
      <section className="bg-night text-ground">
        <div className="wrap flex flex-col justify-between gap-10 pb-16 pt-[var(--section-y)] lg:min-h-[56svh] lg:pb-10">
          <h2 className="font-display font-bold leading-[0.9] tracking-[-0.035em]" style={{ fontSize: `clamp(2.5rem, ${closeFit}vw, 12rem)` }}>
            <span data-reveal className="block">
              {closeTop}
            </span>
            <span data-reveal style={vars({ '--i': 1 })} className="lock-bliss block pb-[0.14em] normal-case text-mint">
              {close.line}
            </span>
          </h2>
          <div data-reveal style={vars({ '--i': 2 })} className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <p className="max-w-[38ch] text-[1.2rem] lg:col-span-6">{close.text}</p>
            {/* Without a price the button stays beside the copy instead of stranding at the far edge */}
            <div className={`flex flex-col gap-5 sm:flex-row sm:items-end lg:col-span-6 lg:gap-8 ${price ? 'sm:justify-between lg:justify-end' : ''}`}>
              {price && (
                <div>
                  <Price price={price} className="text-[clamp(2.75rem,4.5vw,4rem)] text-mint" />
                  {c.priceNote && <p className="t-small mt-2 max-w-[24ch] opacity-75">{c.priceNote}</p>}
                </div>
              )}
              <Action {...action} className="btn btn-mint min-h-16 w-full px-10 text-[1.05rem] sm:w-auto" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
