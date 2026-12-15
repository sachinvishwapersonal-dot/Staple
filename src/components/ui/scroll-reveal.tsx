import type { ReactNode } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  /** Kept for call sites; content no longer animates in on scroll. */
  delay?: number;
}

/*
 * Formerly faded every block in on scroll, which left sections blank until
 * JavaScript ran and the block entered view. Content now renders visible; the
 * hero's bottle rise is the page's one motion moment.
 */
export function ScrollReveal({ children, className }: ScrollRevealProps) {
  return <div className={className}>{children}</div>;
}
