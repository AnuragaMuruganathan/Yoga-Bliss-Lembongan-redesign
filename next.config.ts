import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    // One format and fewer widths keep Vercel's image transformations and cache small.
    // Sources in public/images are capped at 2000px, so larger widths would only re-serve the original.
    formats: ['image/webp'],
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [96, 256, 384],
    minimumCacheTTL: 2678400, // 31 days; the photos never change
  },
  poweredByHeader: false,
  async redirects() {
    return [
      { source: '/yoga-retreat', destination: '/surfyoga-retreats', permanent: true },
      { source: '/200-hour', destination: '/200hour', permanent: true },
      { source: '/200-hour-yttc', destination: '/200hour', permanent: true },
      { source: '/300hour', destination: '/300-hour', permanent: true },
    ];
  },
};

export default nextConfig;
