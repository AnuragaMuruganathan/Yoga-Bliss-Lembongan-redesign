'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { nav } from '@/content/site';
import { Logo } from '@/components/ui/Logo';
import { getLenis } from '@/components/motion/SmoothScroll';

const menuShadow = 'shadow-[0_18px_50px_-12px_rgba(35,41,44,0.25)]'; // taste-skill-ignore: a real floating menu

// Groups that have no sub-menu on desktop still list their pages in the full-screen menu
const mobileChildren: Record<string, { label: string; href: string }[]> = {
  Online: [
    { label: 'Online courses', href: '/online-training' },
    { label: '200-hour Online YTT', href: '/200hour-online-yttc' },
    { label: 'Specialty courses', href: '/yttc' },
  ],
};

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [drop, setDrop] = useState<string | null>(null);
  const lastY = useRef(0);
  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      setHidden(y > 400 && y > lastY.current + 4);
      if (y < lastY.current - 4) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setDrop(null);
  }, [pathname]);

  useEffect(() => {
    const lenis = getLenis();
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? 'hidden' : '';
    // Keep focus inside the open menu, and give it back to the toggle on close
    for (const el of document.querySelectorAll('main, footer')) (el as HTMLElement).inert = open;
    if (!open) return;
    panel.current?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        onFocusCapture={() => setHidden(false)}
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color] duration-500 ease-out ${
          solid || open ? 'bg-ground' : 'bg-transparent'
        } ${hidden && !open ? '-translate-y-full' : 'translate-y-0'}`}
      >
        <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
          <Logo size={38} />

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setDrop(item.label)}
                onMouseLeave={() => setDrop(null)}
                onKeyDown={(e) => e.key === 'Escape' && setDrop(null)}
                onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setDrop(null)}
              >
                <Link
                  href={item.href}
                  aria-haspopup={item.children ? 'true' : undefined}
                  aria-expanded={item.children ? drop === item.label : undefined}
                  aria-current={pathname === item.href ? 'page' : undefined}
                  onFocus={() => item.children && setDrop(item.label)}
                  className={`inline-flex min-h-11 items-center px-4 text-[0.95rem] font-medium transition-colors hover:text-mint-deep ${
                    pathname === item.href ? 'text-mint-deep' : ''
                  }`}
                >
                  {item.label}
                </Link>
                <AnimatePresence>
                  {item.children && drop === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4, transition: { duration: 0.12 } }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className={`absolute left-0 top-full w-72 origin-top-left bg-ground p-2 ${menuShadow}`}
                    >
                      {item.children.map((c) => (
                        <Link
                          key={c.href + c.label}
                          href={c.href}
                          aria-current={pathname === c.href ? 'page' : undefined}
                          className="flex items-baseline justify-between gap-4 px-4 py-3 transition-colors hover:bg-mint-soft"
                        >
                          <span className="font-medium">{c.label}</span>
                          {c.note && <span className="t-small shrink-0 text-muted">{c.note}</span>}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/connect-with-us" className="btn hidden min-h-11 px-5 text-[0.9rem] sm:inline-flex">
              Connect
            </Link>
            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={open ? 'mobile-menu' : undefined}
              className="inline-flex min-h-11 min-w-11 items-center justify-center px-3 font-semibold lg:hidden"
            >
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panel}
            id="mobile-menu"
            // No aria-modal: the Close toggle lives in the header above it; main and footer are made inert instead
            role="dialog"
            aria-label="Menu"
            initial={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
            animate={reduce ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
            exit={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.35, ease: [0.65, 0, 0.35, 1] } }}
            transition={{ duration: reduce ? 0.15 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-ground pt-[var(--header-h)] lg:hidden"
          >
            <nav aria-label="Mobile" className="wrap flex min-h-full flex-col pb-10 pt-6">
              {nav.map((item, i) => {
                const children = item.children ?? mobileChildren[item.label];
                return (
                  <motion.div
                    key={item.label}
                    initial={reduce ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="py-3"
                  >
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={pathname === item.href ? 'page' : undefined}
                      className="inline-block font-display text-[2.6rem] font-bold leading-none tracking-tight aria-[current=page]:text-mint-deep"
                    >
                      {item.label}
                    </Link>
                    {children && (
                      <ul className="mt-2 grid grid-cols-2 gap-x-5">
                        {children.map((c) => (
                          <li key={c.href + c.label}>
                            <Link
                              href={c.href}
                              onClick={close}
                              aria-current={pathname === c.href ? 'page' : undefined}
                              className="flex min-h-11 items-center text-muted aria-[current=page]:font-semibold aria-[current=page]:text-ink"
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                );
              })}
              <Link href="/connect-with-us" onClick={close} className="btn btn-mint mt-auto w-full">
                Connect with us
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
