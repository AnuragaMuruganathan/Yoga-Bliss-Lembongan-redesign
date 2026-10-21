import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = { title: 'Page not found' };

const popular = [
  { label: 'Teacher training', href: '/yttc' },
  { label: 'Retreats', href: '/surfyoga-retreats' },
  { label: 'Online courses', href: '/online-training' },
];

export default function NotFound() {
  return (
    <section className="grid min-h-svh pt-[var(--header-h)] lg:grid-cols-2">
      <div className="wrap flex flex-col justify-center gap-6 py-12 lg:pr-[clamp(2rem,4vw,4.5rem)]">
        {/* Sized to the half column so the word never touches the photo */}
        <h1 className="lock-yoga text-[clamp(3.5rem,17vw,8rem)] lg:text-[clamp(4rem,8.5vw,10rem)]">Adrift</h1>
        <p className="t-lead max-w-[30ch]">This page has floated out to sea. Let’s get you back to the shala.</p>
        <div className="flex flex-wrap gap-2">
          <Link href="/" className="btn">
            Home <span className="arrow">→</span>
          </Link>
          <Link href="/daily-yoga" className="btn btn-light bg-sand">
            Daily yoga
          </Link>
        </div>
        <ul className="flex flex-wrap gap-x-6 font-semibold">
          {popular.map((p) => (
            <li key={p.href}>
              <Link href={p.href} className="link inline-flex min-h-11 items-center text-mint-deep">
                {p.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="relative min-h-[50svh]">
        <Image src="/images/yoga-bliss-40.jpg" alt="A lone boat on the sea off Nusa Lembongan" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
    </section>
  );
}
