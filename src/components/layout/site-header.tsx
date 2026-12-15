'use client';

import Image from 'next/image';
import { Menu } from 'lucide-react';
import { useScrollState } from '@/hooks/use-scroll-state';
import { cn } from '@/lib/utils';

interface SiteHeaderProps {
  onOpenMenu: () => void;
}

/** Thin navy line above the header, as on ritual.com. Scrolls away with the page. */
export function AnnouncementBar() {
  return (
    <div className="bg-ink px-5 py-2.5 text-center text-[13px] text-white">
      Pre-launch.{' '}
      <a href="/#waitlist" className="underline underline-offset-4 hover:text-lemon">
        Join the waitlist
      </a>{' '}
      for one email when Batch 01 lab results are published.
    </div>
  );
}

export function SiteHeader({ onOpenMenu }: SiteHeaderProps) {
  const scrolled = useScrollState(16);

  return (
    <header className="sticky top-0 z-[100] border-b border-[var(--color-border-hairline)] bg-white/95 backdrop-blur-[12px]">
      <div
        className={cn(
          'container-page grid grid-cols-[1fr_auto_1fr] items-center gap-4 transition-[height] duration-[260ms]',
          scrolled ? 'h-[60px]' : 'h-[72px]',
        )}
      >
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Open menu"
          className="inline-flex items-center gap-2 justify-self-start text-[15px] font-medium text-ink"
        >
          <Menu className="h-5 w-5" aria-hidden />
          <span className="hidden sm:inline">Menu</span>
        </button>

        <a href="/" className="inline-flex items-center leading-none" aria-label="Staple Wellness home">
          <Image
            src="/assets/brand/staple-logo-header.png"
            alt="Staple Wellness"
            width={1678}
            height={459}
            priority
            className="h-[24px] w-auto sm:h-[26px]"
          />
        </a>

        <div className="flex items-center gap-6 justify-self-end">
          <a href="/#read" className="link-rule hidden text-[15px] font-medium text-ink lg:inline">
            Read a label
          </a>
          <a
            href="/#waitlist"
            className="inline-flex h-[40px] items-center rounded-full bg-ink px-5 text-[14px] font-medium text-white transition-colors hover:bg-ink-soft"
          >
            <span className="sm:hidden">Join</span>
            <span className="hidden sm:inline">Join the waitlist</span>
          </a>
        </div>
      </div>
    </header>
  );
}
