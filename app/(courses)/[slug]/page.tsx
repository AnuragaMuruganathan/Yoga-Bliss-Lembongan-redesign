import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { courses, getCourse } from '@/content/courses';
import { CoursePage } from '@/components/sections/CoursePage';

export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCourse((await params).slug);
  if (!c) return {};
  return { title: `${c.hours}-hour ${c.title}`, description: c.intro };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const course = getCourse((await params).slug);
  if (!course) notFound();
  return <CoursePage course={course} />;
}
