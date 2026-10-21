import Link from 'next/link';
import { site } from '@/content/site';
import { NewsletterForm } from '@/components/ui/NewsletterForm';
import { BackToTop } from './BackToTop';

const columns = [
  {
    title: 'Practice',
    links: [
      { label: 'Daily yoga', href: '/daily-yoga' },
      { label: 'Private classes', href: '/private-classes' },
      { label: 'Online courses', href: '/online-training' },
    ],
  },
  {
    title: 'Stay',
    links: [
      { label: 'Yoga & surf retreats', href: '/surfyoga-retreats' },
      { label: 'Yoga & freediving', href: '/freediving-retreats' },
      { label: 'Connect with us', href: '/connect-with-us' },
    ],
  },
  {
    title: 'Train',
    links: [
      { label: '200-hour YTT', href: '/200hour' },
      { label: '300-hour YTT', href: '/300-hour' },
      { label: 'Specialty courses', href: '/yttc' },
      { label: 'Reviews', href: '/reviews' },
      { label: 'Apply', href: '/application' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-night text-ground">
      <div className="wrap overflow-hidden pt-[clamp(2.5rem,5vw,4.5rem)]">
        {/* Sized so both words always fit inside the gutters, with a real space between them */}
        <p
          aria-hidden="true"
          translate="no"
          data-reveal
          className="flex items-baseline gap-[0.25em] whitespace-nowrap text-[clamp(2.4rem,15.8vw,17rem)] leading-[0.8]"
        >
          <span className="lock-yoga">Yoga</span> <span className="lock-bliss text-mint">Bliss</span>
        </p>
      </div>

      <div className="wrap grid gap-10 pb-10 pt-[clamp(3rem,6vw,5rem)] lg:grid-cols-12 lg:gap-x-[var(--gutter)]">
        <div className="flex min-w-0 flex-col lg:col-span-4">
          <a href={`mailto:${site.email}`} className="link w-fit break-all py-2 text-[clamp(1.05rem,1.5vw,1.3rem)] font-medium text-mint">
            {site.email}
          </a>
          <a href={`mailto:${site.retreatEmail}`} className="link w-fit break-all py-2 text-[clamp(1.05rem,1.5vw,1.3rem)] font-medium text-mint">
            {site.retreatEmail}
          </a>
          <a href={site.maps} target="_blank" rel="noreferrer" className="link w-fit py-2 text-[clamp(1.05rem,1.5vw,1.3rem)] font-medium text-mint">
            Behind Green Garden, Nusa&nbsp;Lembongan
          </a>
          <div className="mt-4 flex gap-6">
            <a href={site.instagram} target="_blank" rel="noreferrer" className="link py-3">
              Instagram
            </a>
            <a href={site.facebook} target="_blank" rel="noreferrer" className="link py-3">
              Facebook
            </a>
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="mb-1 font-sans text-base font-semibold tracking-normal lg:mb-3">{col.title}</h2>
              <ul className="text-[0.95rem] text-ground/80 lg:space-y-1.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    {/* 44px tall on touch screens, tighter with a mouse */}
                    <Link href={l.href} className="link inline-block py-2.5 hover:text-ground lg:py-0.5">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="lg:col-span-3">
          <NewsletterForm stacked />
        </div>
      </div>

      <div className="wrap flex flex-wrap items-center justify-between gap-x-4 bg-black/20 py-1 t-small text-ground/75">
        <p>
          © {new Date().getFullYear()} Yoga Bliss Lembongan ·{' '}
          <Link href="/terms-conditions" className="link inline-block py-2">
            Terms & conditions
          </Link>
        </p>
        <BackToTop />
      </div>
    </footer>
  );
}
