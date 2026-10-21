import Image from 'next/image';
import { site } from '@/content/site';

export function MapBlock({ title = 'Find the shala', text = 'At the back of Green Garden Restaurant, in the heart of Nusa Lembongan. The beach is five minutes away.' }: { title?: string; text?: string }) {
  return (
    <section className="grid bg-sand lg:grid-cols-12">
      <div className="wrap flex flex-col justify-center gap-5 py-[var(--section-y)] lg:col-span-5">
        <h2 data-reveal className="t-h2">
          {title}
        </h2>
        <p data-reveal className="max-w-[40ch] text-[1.1rem]" style={{ ['--i' as string]: 1 }}>
          {text}
        </p>
        <a data-reveal href={site.maps} target="_blank" rel="noreferrer" className="btn w-fit" style={{ ['--i' as string]: 2 }}>
          Open in Google Maps <span className="arrow">→</span>
        </a>
      </div>
      <div className="relative min-h-[22rem] bg-mint-soft lg:col-span-7 lg:min-h-[32rem]">
        {/* Shown until the map loads, or if the embed is blocked */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
          <Image src="/images/yoga-bliss-logo-white-and-green.png" alt="" width={72} height={72} className="rounded-full" />
          <p className="font-display text-[1.6rem] font-bold leading-tight">
            Behind Green Garden,
            <br />
            Nusa&nbsp;Lembongan
          </p>
          <a href={site.maps} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center font-semibold text-mint-deep">
            Open in Google Maps →
          </a>
        </div>
        <iframe
          title="Map of Yoga Bliss Lembongan"
          src={site.mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0 grayscale-[35%]"
        />
      </div>
    </section>
  );
}
