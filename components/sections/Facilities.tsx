import Image from 'next/image';

const panels = [
  {
    title: 'The shala',
    img: '/images/yoga-bliss-28.jpg',
    alt: 'The open-air wooden shala with props laid out',
    facts: ['Open-air wooden shala with props and fans', 'Indoor shala with air conditioning', 'Five minutes’ walk to the beach'],
  },
  {
    title: 'Your room',
    img: '/images/yoga-bliss-95.jpg',
    alt: 'A Green Garden bungalow bedroom with a canopy bed',
    facts: ['Green Garden Bungalows, on site', 'Private terrace and garden bathroom', 'Pool, air con, wifi, fridge, kettle'],
  },
  {
    title: 'The food',
    img: '/images/dsc08272.jpg',
    alt: 'A dragon fruit smoothie bowl with a fresh juice',
    facts: ['Green Garden Restaurant, next to the shala', 'Breakfast only or full board', 'Vegan, vegetarian, meat and fish'],
  },
];

const scrim = 'bg-[linear-gradient(to_top,rgba(20,24,26,0.72),rgba(20,24,26,0))]'; // taste-skill-ignore: neutral scrim under text on a photograph

/** Three equal photo cards; every card shows its details, no hover needed. Heights stay modest for the 800px sources. */
export function Facilities() {
  return (
    <section aria-label="The shala, rooms and food" className="grid gap-1 bg-ground lg:grid-cols-3">
      {panels.map((p) => (
        <article key={p.title} className="group relative isolate aspect-[5/4] min-h-[20rem] overflow-hidden text-ground lg:aspect-[4/5] lg:max-h-[72svh] lg:min-h-[30rem] lg:w-full">
          <Image
            src={p.img}
            alt={p.alt}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          {/* Neutral scrim under the text only */}
          <span aria-hidden="true" className={`absolute inset-x-0 bottom-0 -z-10 h-3/4 ${scrim}`} />
          <div className="absolute inset-x-0 bottom-0 p-[clamp(1.25rem,2.2vw,2.25rem)]">
            <h3 className="whitespace-nowrap text-[clamp(2rem,3.2vw,3.25rem)] leading-none tracking-[-0.025em]">{p.title}</h3>
            <ul className="mt-4 space-y-1 font-medium">
              {p.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
}
