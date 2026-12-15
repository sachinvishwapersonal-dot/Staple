import { Plus } from 'lucide-react';
import { FAQ } from '@/config/site';

export function FaqSection() {
  return (
    <>
      <section id="faq" aria-labelledby="faq-title" className="container-page py-[clamp(72px,9vw,136px)]">
        <div className="grid gap-[clamp(28px,5vw,80px)] lg:grid-cols-[1fr_1.3fr]">
          <h2
            id="faq-title"
            className="font-display text-[clamp(38px,4.6vw,68px)] font-normal leading-[1.02] tracking-[-0.04em]"
          >
            Questions, <span className="accent">answered</span>
          </h2>

          <div className="border-t border-ink">
            {FAQ.items.map((item) => (
              <details key={item.q} className="group border-b border-[var(--color-border-hairline)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[18px] font-medium [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <Plus
                    className="h-[18px] w-[18px] flex-none transition-transform duration-300 group-open:rotate-45"
                    aria-hidden
                  />
                </summary>
                <p className="prose-serif max-w-[56ch] pb-7 text-[17px] text-ink">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Ritual's thin "Unsure of where to start?" band */}
      <div className="border-y border-[var(--color-border-hairline)]">
        <div className="container-page flex flex-col items-center justify-center gap-4 py-7 text-center sm:flex-row sm:gap-8">
          <p className="font-display text-[clamp(22px,2vw,28px)] tracking-[-0.02em]">
            <span className="accent">Not sure</span> what to look for on a label?
          </p>
          <a
            href="/#read"
            className="inline-flex h-[44px] items-center rounded-full bg-ink px-6 text-[14px] font-medium text-white transition-colors hover:bg-ink-soft"
          >
            Read a label
          </a>
        </div>
      </div>
    </>
  );
}
