'use client';
import { useLayoutEffect, useRef } from 'react';

type Props = {
  children: string;
  className?: string;
  /** Font size used before measuring (server render), in vw. */
  initial?: number;
  /** Largest size allowed, in vw. */
  max?: number;
  /** Largest size allowed, in svh, so heroes still fit one screen. */
  maxH?: number;
  /** Plays the CSS-only hero entrance (no JS gate, so the h1 paints with the HTML). */
  reveal?: boolean;
  align?: 'left' | 'right';
  style?: React.CSSProperties;
};

/** One line of type sized to fill its container's width exactly. */
export function FitText({ children, className = '', initial = 14, max = 30, maxH, align = 'left', style, reveal }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const box = el?.parentElement;
    if (!el || !box) return;
    const fit = () => {
      el.style.fontSize = '100px';
      const natural = el.scrollWidth;
      const avail = box.clientWidth;
      if (!natural || !avail) return;
      const cap = maxH ? (maxH * window.innerHeight) / 100 : Infinity;
      el.style.fontSize = `${Math.min((max * window.innerWidth) / 100, cap, (100 * avail) / natural) * 0.995}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    // Height-only resizes don't change the box width
    if (maxH) window.addEventListener('resize', fit);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, [children, max, maxH]);

  return (
    <span
      ref={ref}
      data-hero={reveal ? 'clip' : undefined}
      className={`inline-block whitespace-nowrap ${className}`}
      style={{ fontSize: maxH ? `min(${initial}vw, ${maxH}svh)` : `${initial}vw`, ...style, marginLeft: align === 'right' ? 'auto' : undefined }}
    >
      {children}
    </span>
  );
}
