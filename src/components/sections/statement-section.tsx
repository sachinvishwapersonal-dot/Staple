import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

/*
 * Ritual's "We're not about pseudoscience" block: a statement and serif
 * paragraph on the left, a yellow photo on the right. Copy stays within the
 * claim guardrails: it promises what the label will print, nothing about effects.
 */
export function StatementSection() {
  return (
    <section aria-labelledby="statement-title" className="container-page pb-[clamp(72px,9vw,136px)]">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <span className="chip">Our standard</span>
          <h2
            id="statement-title"
            className="mt-6 max-w-[15ch] font-display text-[clamp(36px,4.2vw,62px)] font-normal leading-[1.04] tracking-[-0.04em]"
          >
            No proprietary blends. <span className="accent">No guesswork.</span>
          </h2>
          <p className="prose-serif mt-6 max-w-[44ch] text-[clamp(18px,1.4vw,20px)]">
            Most labels print an oil weight or a compound weight and leave the rest to you. Staple will print EPA + DHA
            and elemental magnesium per serving, name every form, and publish the lab results for each batch.
          </p>
          <a href="/#read" className="arrow-link mt-8">
            See what to look for
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] lg:aspect-[5/4]">
          <Image
            src="/assets/stock/lemons-yellow-set.jpg"
            alt="Lemons on a bright yellow set."
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
