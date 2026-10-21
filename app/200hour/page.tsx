import type { Metadata } from 'next';
import { CoursePage } from '@/components/sections/CoursePage';
import { ytt200 } from '@/content/ytt';

export const metadata: Metadata = {
  title: '200-hour Yin & Yang yoga teacher training',
  description: 'A Yoga Alliance registered 200-hour Yin & Yang yoga teacher training on Nusa Lembongan, Bali. Accommodation and meals included.',
};

export default function Ytt200() {
  return <CoursePage course={ytt200} />;
}
