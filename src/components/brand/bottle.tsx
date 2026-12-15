import { useId } from 'react';
import { cn } from '@/lib/utils';

/*
 * The Staple bottle, drawn rather than photographed: a clear jar with a
 * half-wrap label, so the contents show through. The label prints only what
 * is decided today (brand and product name). Form, dose and count are left
 * off until the formulation is final.
 */

type Kind = 'omega-3' | 'magnesium';

interface BottleProps {
  kind: Kind;
  className?: string;
  /** Accessible name. Omit for a decorative bottle. */
  title?: string;
}

const NAME: Record<Kind, string> = { 'omega-3': 'Omega-3', magnesium: 'Magnesium' };

// Deterministic jitter so server and client render the same pills.
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

type Pill = { x: number; y: number; r: number };

function pills(kind: Kind): Pill[] {
  const out: Pill[] = [];
  const cols = kind === 'omega-3' ? 5 : 4;
  const rows = kind === 'omega-3' ? 8 : 9;
  const left = 46;
  const right = 154;
  const top = 112;
  const bottom = 272;
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const i = row * cols + col;
      const stagger = row % 2 ? 0.5 : 0;
      const x = left + ((col + stagger) / (cols - 0.5)) * (right - left) + (rand(i) - 0.5) * 8;
      const y = bottom - (row / (rows - 1)) * (bottom - top) + (rand(i + 99) - 0.5) * 6;
      out.push({ x, y, r: (rand(i + 7) - 0.5) * 120 });
    }
  }
  return out;
}

export function Bottle({ kind, className, title }: BottleProps) {
  const id = useId().replace(/:/g, '');
  const glass = `glass-${id}`;
  const body = `body-${id}`;
  const gel = `gel-${id}`;
  const shine = `shine-${id}`;
  const omega = kind === 'omega-3';

  return (
    <svg
      viewBox="0 0 200 320"
      className={cn('block h-auto w-full', className)}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id={glass} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="0.18" stopColor="#ffffff" stopOpacity="0.12" />
          <stop offset="0.82" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.5" />
        </linearGradient>
        <radialGradient id={gel} cx="0.38" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#FFF3B0" />
          <stop offset="0.45" stopColor="#F5C21B" />
          <stop offset="1" stopColor="#C98A06" />
        </radialGradient>
        <linearGradient id={shine} x1="0" x2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={body}>
          <rect x="30" y="92" width="140" height="196" rx="26" />
        </clipPath>
      </defs>

      {/* Contact shadow */}
      <ellipse cx="100" cy="300" rx="78" ry="9" fill="#142B6F" opacity="0.16" />

      {/* Cap */}
      <rect x="52" y="22" width="96" height="58" rx="9" fill="#F4F1EA" />
      <g stroke="#142B6F" strokeOpacity="0.08" strokeWidth="1.5">
        {Array.from({ length: 15 }, (_, i) => (
          <line key={i} x1={58 + i * 6} x2={58 + i * 6} y1="28" y2="74" />
        ))}
      </g>
      <rect x="52" y="22" width="96" height="58" rx="9" fill="none" stroke="#142B6F" strokeOpacity="0.14" />

      {/* Neck */}
      <rect x="60" y="78" width="80" height="18" rx="4" fill="#ffffff" fillOpacity="0.4" stroke="#142B6F" strokeOpacity="0.12" />

      {/* Contents */}
      <g clipPath={`url(#${body})`}>
        <rect x="30" y="92" width="140" height="196" fill={omega ? '#FFE36B' : '#E6ECEF'} opacity="0.35" />
        {pills(kind).map((p, i) =>
          omega ? (
            <ellipse
              key={i}
              cx={p.x}
              cy={p.y}
              rx="15"
              ry="10"
              transform={`rotate(${p.r} ${p.x} ${p.y})`}
              fill={`url(#${gel})`}
              stroke="#B07405"
              strokeOpacity="0.35"
            />
          ) : (
            <rect
              key={i}
              x={p.x - 17}
              y={p.y - 7}
              width="34"
              height="14"
              rx="7"
              transform={`rotate(${p.r} ${p.x} ${p.y})`}
              fill="#FBFBF8"
              stroke="#142B6F"
              strokeOpacity="0.16"
            />
          ),
        )}
      </g>

      {/* Glass */}
      <rect x="30" y="92" width="140" height="196" rx="26" fill={`url(#${glass})`} />
      <rect x="30" y="92" width="140" height="196" rx="26" fill="none" stroke="#142B6F" strokeOpacity="0.2" strokeWidth="1.5" />
      <rect x="40" y="104" width="7" height="170" rx="3.5" fill={`url(#${shine})`} opacity="0.7" />

      {/* Half-wrap label */}
      <g>
        <rect x="30" y="150" width="140" height="92" fill="#ffffff" fillOpacity="0.94" />
        <rect x="30" y="150" width="140" height="5" fill={omega ? '#FFD600' : '#C3CFD5'} />
        <text
          x="100"
          y="186"
          textAnchor="middle"
          fill="#142B6F"
          style={{ fontFamily: 'var(--font-figtree), sans-serif', fontWeight: 600, letterSpacing: '-0.04em' }}
          fontSize="25"
        >
          Staple
        </text>
        <circle cx="139" cy="182" r="3.2" fill="#FFD600" />
        <text
          x="100"
          y="212"
          textAnchor="middle"
          fill="#142B6F"
          style={{ fontFamily: 'var(--font-figtree), sans-serif', fontWeight: 500, letterSpacing: '-0.02em' }}
          fontSize="19"
        >
          {NAME[kind]}
        </text>
        <text
          x="100"
          y="232"
          textAnchor="middle"
          fill="#62719F"
          style={{ fontFamily: 'var(--font-figtree), sans-serif' }}
          fontSize="8.5"
        >
          Formula in development
        </text>
      </g>
    </svg>
  );
}
