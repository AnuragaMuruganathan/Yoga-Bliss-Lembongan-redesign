import type { MetadataRoute } from 'next';
import { courses } from '@/content/courses';

const base = 'https://yogablisslembongan.com';

const pages = [
  '',
  '/daily-yoga',
  '/private-classes',
  '/surfyoga-retreats',
  '/freediving-retreats',
  '/yttc',
  '/200hour',
  '/300-hour',
  '/online-training',
  '/reviews',
  '/application',
  '/connect-with-us',
  '/terms-conditions',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages, ...courses.map((c) => `/${c.slug}`)].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : path === '/terms-conditions' ? 0.3 : 0.7,
  }));
}
