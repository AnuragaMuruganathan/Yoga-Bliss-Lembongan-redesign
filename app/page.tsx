import { HomeHero } from '@/components/sections/HomeHero';
import { Intro } from '@/components/sections/Intro';
import { Paths } from '@/components/sections/Paths';
import { RetreatBuilder } from '@/components/sections/RetreatBuilder';
import { Island } from '@/components/sections/Island';
import { Facilities } from '@/components/sections/Facilities';
import { Trainings } from '@/components/sections/Trainings';
import { QuoteSpread } from '@/components/sections/QuoteSpread';
import { PhotoMarquee } from '@/components/sections/PhotoMarquee';
import { CloseCta } from '@/components/sections/CloseCta';
import { site } from '@/content/site';

export default function Home() {
  return (
    <>
      <HomeHero />
      <Intro />
      <Paths />
      <RetreatBuilder />
      <Island />
      <Facilities />
      <Trainings />
      <QuoteSpread lines={[['“Best', 'decision'], ['ever', 'made.”']]} name="Nanna" role="200-hour YTT graduate" />
      <PhotoMarquee />
      <CloseCta
        lines={['See you at 8am.', 'Or at 5pm.']}
        text="No booking needed for drop-in classes. Find us behind Green Garden Restaurant."
        action={{ label: 'Get directions', href: site.maps }}
      />
    </>
  );
}
