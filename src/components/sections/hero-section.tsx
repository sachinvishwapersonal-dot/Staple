import Image from 'next/image';
import { WaitlistForm } from '@/components/waitlist/waitlist-form';
import { HERO, PROMISES } from '@/config/site';

/*
 * Hero, after Ritual's homepage: one large photograph carries the feeling,
 * and a quiet panel beside it carries the words. The panel holds the
 * headline at the top and the waitlist form at the bottom, with air between.
 * Under it, a slow strip of label promises is the page's one moving element
 * (it stops under reduced motion).
 */

// "The science of feeling normal again." → "The science of feeling" + accent.
const lead = HERO.title.slice(0, HERO.title.lastIndexOf(HERO.accent)).trim();

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="bg-white">
      <div className="grid lg:min-h-[min(calc(100svh-72px),860px)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        {/* Photograph */}
        <div className="p-2 lg:pr-0">
          <div className="relative aspect-[4/3] h-full w-full overflow-hidden rounded-[20px] bg-lemon sm:aspect-[16/10] lg:aspect-auto">
            <Image
              src={HERO.image.src}
              alt={HERO.image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 57vw, 100vw"
              className="object-cover object-[50%_62%]"
            />
          </div>
        </div>

        {/* Words */}
        <div className="flex flex-col justify-between gap-12 px-[clamp(20px,4vw,72px)] pb-12 pt-10 lg:py-[clamp(48px,6vw,88px)]">
          <div>
            <h1
              id="hero-title"
              className="font-display text-[clamp(44px,5vw,80px)] font-normal leading-[0.96] tracking-[-0.045em] text-ink"
            >
              {lead} <span className="accent whitespace-nowrap">{HERO.accent}</span>
            </h1>
            <p className="mt-6 max-w-[32ch] prose-serif text-[clamp(18px,1.45vw,21px)] text-ink">
              {HERO.lead}
            </p>
          </div>

          <div>
            <WaitlistForm variant="compact" className="max-w-[480px]" />
            <p className="mt-3 max-w-[44ch] text-[14px] leading-[1.5] text-ink-soft">{HERO.note}</p>
          </div>
        </div>
      </div>

      <PromiseStrip />
    </section>
  );
}

/* A slow, endless line of what the label will print. Two copies of the list
 * sit side by side and the track slides by one copy's width, so it loops
 * without a jump. Screen readers get the list once. */
function PromiseStrip() {
  return (
    <div className="mt-2 overflow-hidden border-y border-[var(--color-border-hairline)] bg-white py-4 text-ink">
      <ul className="sr-only">
        {PROMISES.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <div aria-hidden className="marquee flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {[...PROMISES, ...PROMISES].map((p, i) => (
              <span key={i} className="caps flex items-center whitespace-nowrap">
                <span className="px-8">{p}</span>
                <span className="size-2 rotate-45 bg-lemon" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
