import Link from 'next/link';

type Props = {
  lines: [string, string];
  text: string;
  action: { label: string; href: string; external?: boolean };
};

/** The page's closing statement, on the inverted field. */
export function CloseCta({ lines, text, action }: Props) {
  const external = action.external || action.href.startsWith('http') || action.href.startsWith('mailto');
  return (
    <section className="bg-night text-ground">
      <div className="wrap section flex flex-col gap-10">
        <h2 className="font-display text-[clamp(2.5rem,11vw,12rem)] font-bold leading-[0.9] tracking-[-0.035em]">
          <span data-reveal className="block">
            {lines[0]}
          </span>
          <span data-reveal style={{ ['--i' as string]: 1 }} className="lock-bliss block pb-[0.14em] normal-case text-mint">
            {lines[1]}
          </span>
        </h2>
        <div data-reveal style={{ ['--i' as string]: 2 }} className="flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-10">
          <p className="max-w-[38ch] text-[1.2rem]">{text}</p>
          {external ? (
            <a href={action.href} target={action.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="btn btn-mint min-h-16 w-full px-10 text-[1.05rem] sm:w-auto">
              {action.label} <span className="arrow">→</span>
            </a>
          ) : (
            <Link href={action.href} className="btn btn-mint min-h-16 w-full px-10 text-[1.05rem] sm:w-auto">
              {action.label} <span className="arrow">→</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
