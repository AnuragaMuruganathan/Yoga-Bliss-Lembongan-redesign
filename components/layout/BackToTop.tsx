'use client';
import { getLenis } from '@/components/motion/SmoothScroll';
import { prefersReducedMotion } from '@/lib/gsap';

export function BackToTop() {
  return (
    <button
      type="button"
      className="link cursor-pointer py-3"
      onClick={() => {
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(0, { duration: 1.6 });
        else window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        document.getElementById('main')?.focus({ preventScroll: true });
      }}
    >
      Back to top ↑
    </button>
  );
}
