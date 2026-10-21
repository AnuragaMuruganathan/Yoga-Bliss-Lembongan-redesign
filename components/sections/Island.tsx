import Image from 'next/image';

const prints = [
  // Both prints sit above the title on phones, so neither covers "Lembongan"
  { src: '/images/img-72901.jpg', alt: 'Cliffs above a turquoise lagoon', cls: 'left-[5%] top-[4%] w-[30vw] -rotate-6 md:left-[3%] md:top-[9%] md:w-[16vw] md:-rotate-[7deg]' },
  { src: '/images/yoga-bliss-47.jpg', alt: 'Jungut Batu beach at sunset with boats on the sand', cls: 'right-[5%] top-[6%] w-[30vw] rotate-[5deg] md:right-[3%] md:top-[7%] md:w-[16vw] md:rotate-[6deg]' },
];

export function Island() {
  return (
    <section aria-labelledby="island-title" className="relative isolate h-[86svh] min-h-[34rem] overflow-hidden bg-mint-soft md:h-[100svh]">
      <h2
        id="island-title"
        data-reveal
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display text-[15vw] font-extrabold uppercase leading-[0.84] tracking-[-0.045em]"
      >
        <span className="block text-[30vw] md:text-[19vw]">Nusa</span>
        <span className="lock-bliss block">Lembongan</span>
      </h2>

      {prints.map((p, i) => (
        <figure
          key={p.src}
          data-reveal
          style={{ ['--i' as string]: i + 2 }}
          className={`absolute z-10 bg-ground p-2 transition-transform duration-300 ease-out hover:z-20 hover:rotate-0 hover:scale-[1.03] motion-reduce:transition-none ${p.cls}`}
        >
          <div className="relative aspect-[3/4]">
            <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 16vw, 30vw" className="object-cover" />
          </div>
        </figure>
      ))}

      <p className="wrap absolute bottom-6 left-0 z-20 max-w-[34ch] font-semibold">
        30 minutes by boat from Bali. White sand, clear water, manta rays: Bali, twenty years ago.
      </p>
    </section>
  );
}
