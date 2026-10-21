import Image from 'next/image';
import Link from 'next/link';

type Props = {
  title: string;
  text?: string;
  items?: string[];
  image: { src: string; alt: string; position?: string };
  /** Optional second, smaller picture tucked under the text. */
  inset?: { src: string; alt: string };
  flip?: boolean;
  tone?: 'ground' | 'sand' | 'mint' | 'mint-soft';
  action?: { label: string; href: string };
  children?: React.ReactNode;
};

const tones = { ground: 'bg-ground', sand: 'bg-sand', mint: 'bg-mint', 'mint-soft': 'bg-mint-soft' };

/** Photograph on one half, the claim and its proof on the other. Full bleed, no dead space. */
export function SplitFeature({ title, text, items, image, inset, flip, tone = 'ground', action, children }: Props) {
  return (
    <section className={`${tones[tone]} grid lg:min-h-[36rem] lg:grid-cols-2`}>
      <div data-reveal="clip" className={`relative aspect-[4/3] overflow-hidden lg:aspect-auto ${flip ? 'lg:order-2' : ''}`}>
        <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="zoom-slow object-cover" style={{ objectPosition: image.position }} />
      </div>
      <div
        className={`wrap flex flex-col justify-center gap-6 py-[var(--section-y)] ${
          flip ? 'lg:pr-[clamp(2rem,4vw,4.5rem)] lg:pl-[var(--gutter)]' : 'lg:pl-[clamp(2rem,4vw,4.5rem)] lg:pr-[var(--gutter)]'
        } lg:mx-0 lg:max-w-none`}
      >
        <h2 data-reveal className="t-h2 max-w-[18ch]">
          {title}
        </h2>
        {text && (
          <p data-reveal className="max-w-[48ch] text-[1.1rem]" style={{ ['--i' as string]: 1 }}>
            {text}
          </p>
        )}
        {items && (
          <ul data-reveal className="grid max-w-[44rem] gap-x-10 gap-y-2.5 font-medium text-pretty sm:grid-cols-2 lg:grid-cols-1" style={{ ['--i' as string]: 2 }}>
            {items.map((it) => (
              <li key={it} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-mint-deep" />
                <span className="[text-wrap:balance]">{it}</span>
              </li>
            ))}
          </ul>
        )}
        {children}
        {inset && (
          <div data-reveal="clip" className="relative mt-2 aspect-[16/9] w-full max-w-md overflow-hidden" style={{ ['--i' as string]: 3 }}>
            <Image src={inset.src} alt={inset.alt} fill sizes="28rem" className="object-cover" />
          </div>
        )}
        {action && (
          <Link data-reveal href={action.href} className="btn w-fit" style={{ ['--i' as string]: 3 }}>
            {action.label} <span className="arrow">→</span>
          </Link>
        )}
      </div>
    </section>
  );
}
