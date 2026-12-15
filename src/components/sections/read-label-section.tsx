'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import { PUBLISH, READ } from '@/config/site';
import { cn } from '@/lib/utils';

/*
 * "Read a label": a typical label as a small supplement panel. Pick a tab,
 * then a printed line, and the right-hand note says what that line leaves out
 * and what to look for instead. Under it, the four things every Staple page
 * will publish.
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
    <section id="read" aria-labelledby="read-title" className="bg-paper py-[clamp(64px,8vw,120px)]">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <h2
            id="read-title"
            className="max-w-[16ch] font-display text-[clamp(36px,4.6vw,64px)] font-medium leading-[1.02] tracking-[-0.035em]"
          >
            {READ.title}
          </h2>
          <p className="max-w-[40ch] text-[clamp(17px,1.4vw,19px)] leading-[1.55] text-ink-soft">{READ.intro}</p>
        </div>

        <div role="tablist" aria-label="Label type" className="mt-[clamp(32px,4vw,56px)] flex flex-wrap gap-2">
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
                'h-[46px] rounded-full border-[1.5px] px-6 text-[15px] font-medium transition-colors',
                index === tabIndex ? 'border-ink bg-ink text-white' : 'border-[var(--color-border-mid)] bg-white hover:border-ink',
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
          className="mt-5 grid gap-5 lg:grid-cols-[1.1fr_1fr]"
        >
          {/* A typical label */}
          <div className="border-[3px] border-ink bg-white p-[clamp(20px,3vw,32px)]">
            <div className="flex items-baseline justify-between gap-4 border-b-[10px] border-ink pb-3">
              <p className="font-display text-[clamp(24px,2.6vw,34px)] font-medium leading-none tracking-[-0.02em]">
                A typical label
              </p>
              <p className="text-[14px] text-ink-soft">Per serving</p>
            </div>
            <ul>
              {tab.lines.map((item, index) => {
                const active = index === lineIndex;
                return (
                  <li key={item.printed} className="border-b border-[var(--color-border-mid)] last:border-b-0">
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setLineIndex(index)}
                      className={cn(
                        'flex w-full items-baseline justify-between gap-4 px-3 py-4 text-left text-[17px] transition-colors',
                        active ? 'bg-lemon' : 'hover:bg-lemon-wash',
                      )}
                    >
                      <span className="font-medium">{item.printed}</span>
                      <span className={cn('tabular-nums', item.amount === 'Not stated' && 'italic text-ink-soft')}>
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
          <div aria-live="polite" className="flex flex-col justify-between gap-8 bg-ink p-[clamp(24px,3vw,40px)] text-white">
            <div>
              <p className="text-[15px] text-white/60">{line.printed}</p>
              <p className="mt-3 max-w-[30ch] font-display text-[clamp(22px,2.2vw,30px)] leading-[1.25] tracking-[-0.015em]">
                {line.says}
              </p>
            </div>
            <div className="border-t border-white/20 pt-5">
              <p className="text-[15px] text-white/60">Look for</p>
              <p className="mt-1 text-[clamp(20px,1.8vw,24px)] font-medium text-lemon">{line.ask}</p>
            </div>
          </div>
        </div>

        {/* What Staple will publish */}
        <div className="mt-[clamp(56px,7vw,96px)] grid gap-8 lg:grid-cols-[1fr_2fr]">
          <div>
            <h3 className="font-display text-[clamp(26px,2.6vw,36px)] font-medium leading-[1.1] tracking-[-0.02em]">
              {PUBLISH.title}
            </h3>
            <p className="mt-3 text-[16px] text-ink-soft">{PUBLISH.lead}</p>
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {PUBLISH.items.map((item) => (
              <li key={item.title} className="flex gap-3 border-t-[1.5px] border-ink py-5">
                <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full bg-lemon">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                </span>
                <span>
                  <span className="block text-[18px] font-medium">{item.title}</span>
                  <span className="mt-1 block max-w-[36ch] text-[15px] leading-[1.55] text-ink-soft">{item.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-6 text-[14px] text-ink-muted">{PUBLISH.note}</p>
      </div>
    </section>
  );
}
