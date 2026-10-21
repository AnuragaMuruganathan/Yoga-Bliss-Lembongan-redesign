import Image from 'next/image';
import Link from 'next/link';
import { FitText } from '@/components/ui/FitText';

type Props = {
  title: string;
  fit: number;
  lead: string;
  image: { src: string; alt: string; position?: string };
  action?: { label: string; href: string };
};

/** A shorter hero for utility pages: the monument word beside one photograph. */
export function SimpleHero({ title, fit, lead, image, action }: Props) {
  const internal = action && (action.href.startsWith('/') || action.href.startsWith('#'));
  return (
    <section className="flex min-h-svh flex-col pt-[var(--header-h)] lg:grid lg:grid-cols-12">
      <div className="wrap flex flex-col justify-end gap-6 overflow-hidden pb-8 pt-6 lg:col-span-7">
        <h1>
          <span className="block">
            <FitText reveal initial={fit} max={26} maxH={30} className="lock-yoga">
              {title}
            </FitText>
          </span>
        </h1>
        <p data-hero className="t-lead max-w-[34ch]" style={{ ['--i' as string]: 1 }}>
          {lead}
        </p>
        {action &&
          (internal ? (
            <Link data-hero href={action.href} className="btn w-fit" style={{ ['--i' as string]: 2 }}>
              {action.label} <span className="arrow">→</span>
            </Link>
          ) : (
            <a data-hero href={action.href} className="btn w-fit" style={{ ['--i' as string]: 2 }}>
              {action.label} <span className="arrow">→</span>
            </a>
          ))}
      </div>
      <div data-hero="clip" className="relative min-h-[8rem] flex-1 overflow-hidden lg:col-span-5" style={{ ['--i' as string]: 1 }}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="object-cover"
          style={{ objectPosition: image.position }}
        />
      </div>
    </section>
  );
}
