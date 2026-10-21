import { PageHero } from '@/components/sections/PageHero';
import { RetreatBuilder } from '@/components/sections/RetreatBuilder';
import { SplitFeature } from '@/components/sections/SplitFeature';
import { Teachers } from '@/components/sections/Teachers';
import { Facilities } from '@/components/sections/Facilities';
import { CloseCta } from '@/components/sections/CloseCta';
import { PhotoMarquee } from '@/components/sections/PhotoMarquee';
import { retreatBase, retreats, site, type Retreat } from '@/content/site';

type Props = {
  kind: Retreat['kind'];
  hero: { title: string; fit: number; thin: string; thinFit: number; lead: string; image: { src: string; alt: string; position?: string } };
  feature: React.ComponentProps<typeof SplitFeature>;
  /** The "Every retreat includes" panel: its own photo and add-on note per retreat. */
  included: { image: { src: string; alt: string; position?: string }; note: string };
  marquee: string[];
  /** Lead with the activity panel instead of the inclusions, so the two retreat pages read differently. */
  featureFirst?: boolean;
};

export function RetreatPage({ kind, hero, feature, included, marquee, featureFirst }: Props) {
  const retreat = retreats.find((r) => r.kind === kind)!;
  const from = Math.min(...retreat.packages.map((p) => p.solo));
  const mailto = `mailto:${site.retreatEmail}?subject=${encodeURIComponent(`${retreat.title} retreat: availability`)}&body=${encodeURIComponent(
    `Hello Yoga Bliss,\n\nI'd like to check availability for the ${retreat.title} retreat.\n\nPackage (4, 7 or 10 days): \nArrival date: \nGuests: \n\nThank you!`,
  )}`;

  return (
    <>
      <PageHero
        {...hero}
        facts={['4, 7 or 10 days', `From USD ${from}`, 'Start any day']}
        actions={[{ label: 'Check availability', href: mailto }]}
      />
      <RetreatBuilder initialKind={kind} showDetailsLink={false} />
      {featureFirst && <SplitFeature {...feature} flip />}
      <SplitFeature title="Every retreat includes" items={retreatBase} image={included.image} tone="sand">
        <p data-reveal className="t-small max-w-[52ch] text-muted" style={{ ['--i' as string]: 3 }}>
          *Additional fees may apply depending on pick-up location. {included.note}
        </p>
      </SplitFeature>
      {!featureFirst && <SplitFeature {...feature} flip />}
      <Teachers names={['Justine Cardona', 'Gwendoline Ferreira']} />
      <Facilities />
      <PhotoMarquee photos={marquee} />
      <CloseCta
        lines={['Arrive any day.', 'Leave lighter.']}
        text="Send us an email to check availability. We also arrange your journey from the airport to your next stop."
        action={{ label: 'Email us', href: mailto }}
      />
    </>
  );
}
