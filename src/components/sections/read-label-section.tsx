'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PUBLISH, READ } from '@/config/site';
import { cn } from '@/lib/utils';

/*
 * "Read a label", laid out like a ritual.com feature block: a yellow tag,
 * a large regular-weight headline, serif body. Pick a tab, then a printed
 * line, and the note beside it says what that line leaves out. Under it,
 * the four things every Staple page will publish, as Ritual-style pillars.
 */
export function ReadLabelSection() {
  const [tabIndex, setTabIndex] = useState(0);
  const [lineIndex, setLineIndex] = useState(0);
  const tab = READ.tabs[tabIndex];
  const line = tab.lines[Math.min(lineIndex, tab.lines.length - 1)];

  const chooseTab = (index: number) => {
    setTabIndex(index);
    setLineIndex(0);
  };

  return (
    <section id="read" aria-labelledby="read-title" className="pb-[clamp(72px,9vw,136px)] pt-[clamp(24px,3vw,48px)]">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-end">
          <div>
            <span className="chip">Label check</span>
            <h2
              id="read-title"
              className="mt-6 max-w-[16ch] font-display text-[clamp(38px,4.6vw,68px)] font-normal leading-[1.02] tracking-[-0.04em]"
            >
              {READ.title}
            </h2>
          </div>
          <p className="prose-serif max-w-[42ch] text-[clamp(18px,1.4vw,20px)] text-ink">{READ.intro}</p>
        </div>

        <div role="tablist" aria-label="Label type" className="mt-[clamp(36px,4vw,56px)] flex flex-wrap gap-2">
          {READ.tabs.map((item, index) => (
            <button
              key={item.id}
              id={`read-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={index === tabIndex}
              aria-controls="read-panel"
              onClick={() => chooseTab(index)}
              className={cn(
                'h-[44px] rounded-full border px-5 text-[15px] font-medium transition-colors',
                index === tabIndex
                  ? 'border-ink bg-ink text-white'
                  : 'border-[var(--color-border-mid)] bg-white text-ink hover:border-ink',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div
          id="read-panel"
          role="tabpanel"
          aria-labelledby={`read-tab-${tab.id}`}
          className="mt-5 grid gap-3 lg:grid-cols-[1.1fr_1fr]"
        >
          {/* A typical label */}
          <div className="rounded-[16px] border border-[var(--color-border-hairline)] bg-white p-[clamp(20px,3vw,36px)]">
            <div className="flex items-baseline justify-between gap-4 border-b-[6px] border-ink pb-4">
              <p className="font-display text-[clamp(22px,2.2vw,30px)] leading-none tracking-[-0.02em]">A typical label</p>
              <p className="caps text-ink-soft">Per serving</p>
            </div>
            <ul>
              {tab.lines.map((item, index) => {
                const active = index === lineIndex;
                return (
                  <li key={item.printed} className="border-b border-[var(--color-border-hairline)] last:border-b-0">
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setLineIndex(index)}
                      className={cn(
                        'flex w-full items-baseline justify-between gap-4 rounded-[8px] px-3 py-4 text-left text-[17px] transition-colors',
                        active ? 'bg-lemon' : 'hover:bg-lemon-wash',
                      )}
                    >
                      <span className="font-medium">{item.printed}</span>
                      <span className={cn('tabular-nums', item.amount === 'Not stated' && 'prose-serif italic text-ink-soft')}>
                        {item.amount}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 text-[13px] text-ink-muted">{READ.exampleNote}</p>
          </div>

          {/* What that line means */}
          <div
            aria-live="polite"
            className="flex flex-col justify-between gap-10 rounded-[16px] bg-lemon-wash p-[clamp(24px,3vw,44px)]"
          >
            <div>
              <p className="caps text-ink-soft">{line.printed}</p>
              <p className="mt-4 max-w-[26ch] font-display text-[clamp(24px,2.4vw,34px)] leading-[1.2] tracking-[-0.02em]">
                {line.says}
              </p>
            </div>
            <div className="border-t border-[var(--color-border-strong)] pt-5">
              <p className="caps text-ink-soft">Look for</p>
              <p className="prose-serif mt-2 text-[clamp(20px,1.8vw,24px)] italic">{line.ask}</p>
            </div>
          </div>
        </div>

        {/* What Staple will publish, as three-pillar style columns */}
        <div className="mt-[clamp(72px,8vw,120px)]">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h3 className="max-w-[20ch] font-display text-[clamp(30px,3.2vw,46px)] font-normal leading-[1.08] tracking-[-0.03em]">
              {PUBLISH.title}
            </h3>
            <a href="/#waitlist" className="arrow-link self-start sm:self-auto">
              Get the email when it is
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
          <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {PUBLISH.items.map((item) => (
              <li key={item.title} className="border-t border-ink pt-5">
                <p className="caps text-ink-soft">{item.title}</p>
                <p className="prose-serif mt-4 max-w-[32ch] text-[17px] text-ink">{item.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[14px] text-ink-muted">
            {PUBLISH.lead} {PUBLISH.note}
          </p>
        </div>
      </div>
    </section>
  );
}
