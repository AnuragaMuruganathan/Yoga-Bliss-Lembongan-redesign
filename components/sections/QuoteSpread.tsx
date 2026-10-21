type Props = { lines: string[][]; name: string; role: string; org?: string; tone?: 'mint' | 'sand' | 'ground' };

/** A short quotation set huge and left-aligned; each line reads as part of one sentence. */
export function QuoteSpread({ lines, name, role, org = 'Yoga Bliss Lembongan', tone = 'mint' }: Props) {
  const bg = tone === 'mint' ? 'bg-mint-soft' : tone === 'sand' ? 'bg-sand' : 'bg-ground';
  return (
    <section className={bg}>
      <figure className="wrap section">
        <blockquote className="font-display text-[clamp(2.5rem,8.4vw,9rem)] font-bold leading-[1.06] tracking-[-0.03em]">
          <p>
            {lines.map((words, i) => (
              <span key={i} data-reveal style={{ ['--i' as string]: i }} className="block pb-[0.06em] text-balance">
                {words.join(' ')}
              </span>
            ))}
          </p>
        </blockquote>
        <figcaption data-reveal style={{ ['--i' as string]: lines.length }} className="mt-8 text-[1.05rem]">
          <span className="font-semibold">{name}</span>
          <span className="text-muted"> · {role}, {org}</span>
        </figcaption>
      </figure>
    </section>
  );
}
