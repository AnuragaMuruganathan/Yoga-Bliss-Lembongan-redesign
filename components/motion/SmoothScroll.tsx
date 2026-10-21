'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/gsap';

let lenis: Lenis | null = null;
let fromHistory = false;
export const getLenis = () => lenis;

export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;
    lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // Back/forward keeps its scroll position; new pages start at the top
  useEffect(() => {
    const onPop = () => (fromHistory = true);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Entrance reveals, re-armed on every route
  useEffect(() => {
    if (!fromHistory && !window.location.hash) lenis?.scrollTo(0, { immediate: true });
    fromHistory = false;
    // A fully clipped element has no visible area, so clip reveals are watched through their parent.
    const targets = new Map<Element, Set<Element>>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            targets.get(e.target)?.forEach((el) => el.classList.add('is-in'));
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0 },
    );
    const arm = () =>
      document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)').forEach((el) => {
        const watch = el.dataset.reveal === 'clip' && el.parentElement ? el.parentElement : el;
        // Anything on the first screen (incl. sticky heroes) plays straight away
        if (watch.getBoundingClientRect().top < window.innerHeight && window.scrollY < 10) {
          el.classList.add('is-in');
          return;
        }
        if (!targets.has(watch)) targets.set(watch, new Set());
        targets.get(watch)!.add(el);
        io.observe(watch);
      });
    arm();
    const t = window.setTimeout(() => {
      arm();
      ScrollTrigger.refresh();
    }, 300);
    return () => {
      window.clearTimeout(t);
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
