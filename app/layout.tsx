import type { Metadata, Viewport } from 'next';
import { Bodoni_Moda, Raleway } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { MotionProvider } from '@/components/motion/MotionProvider';

const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  weight: ['700', '800'],
  style: ['normal'],
  variable: '--font-bodoni',
  display: 'swap',
});

const raleway = Raleway({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700'],
  variable: '--font-raleway',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://yogablisslembongan.com'),
  title: {
    default: 'Yoga Bliss Lembongan · Yoga classes, retreats & teacher training in Nusa Lembongan',
    template: '%s · Yoga Bliss Lembongan',
  },
  description:
    'Daily yoga at 8am and 5pm, yoga & surf and freediving retreats, and Yoga Alliance teacher trainings on Nusa Lembongan, 30 minutes by boat from Bali.',
  icons: { icon: '/images/favicon-32x32.png' },
  // './' resolves against each route, so every page gets its own canonical and og:url.
  // og:title and og:description are left out on purpose: Next fills them from each page's own title and description.
  alternates: { canonical: './' },
  openGraph: {
    type: 'website',
    siteName: 'Yoga Bliss Lembongan',
    locale: 'en_US',
    url: './',
    images: [{ url: '/images/yoga-bliss-13.jpg', alt: 'Yoga Bliss Lembongan' }],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: '#f9f9f7',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bodoni.variable} ${raleway.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-3 focus:text-ground">
          Skip to content
        </a>
        <MotionProvider>
          <SmoothScroll />
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
