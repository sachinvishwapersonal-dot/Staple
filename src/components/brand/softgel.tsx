import { useId } from 'react';
import { cn } from '@/lib/utils';

/* A single loose Omega-3 softgel, drawn to match the ones inside the bottle. */
export function Softgel({ className, rotate = 0 }: { className?: string; rotate?: number }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 60 40" aria-hidden className={cn('block h-auto', className)} style={{ transform: `rotate(${rotate}deg)` }}>
      <defs>
        <radialGradient id={`sg-${id}`} cx="0.36" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#FFF6C4" />
          <stop offset="0.4" stopColor="#F7C623" />
          <stop offset="1" stopColor="#B97A04" />
        </radialGradient>
      </defs>
      <ellipse cx="30" cy="35" rx="22" ry="3.5" fill="#0B1A47" opacity="0.35" />
      <ellipse cx="30" cy="20" rx="27" ry="15" fill={`url(#sg-${id})`} />
      <ellipse cx="21" cy="13" rx="9" ry="3.5" fill="#ffffff" opacity="0.55" transform="rotate(-14 21 13)" />
    </svg>
  );
}
