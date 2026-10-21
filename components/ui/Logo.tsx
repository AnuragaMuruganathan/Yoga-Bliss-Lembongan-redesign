import Image from 'next/image';
import Link from 'next/link';

export function Logo({ size = 40, wordmark = true, className = '' }: { size?: number; wordmark?: boolean; className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-3 ${className}`} aria-label="Yoga Bliss Lembongan, home">
      <Image
        src="/images/yoga-bliss-logo-white-and-green.png"
        alt=""
        width={size}
        height={size}
        className="rounded-full transition-transform duration-500 ease-out group-hover:rotate-[20deg]"
      />
      {wordmark && (
        <span translate="no" className="flex items-baseline gap-[0.3em] text-[1.05rem] leading-none">
          <span className="lock-yoga">Yoga</span>
          <span className="lock-bliss">Bliss</span>
        </span>
      )}
    </Link>
  );
}
