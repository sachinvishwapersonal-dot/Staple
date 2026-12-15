import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Bottle } from '@/components/brand/bottle';
import { PRODUCTS } from '@/config/site';
import { TONE } from '@/lib/tones';
import { cn } from '@/lib/utils';

export function ProductsSection() {
  return (
    <section id="products" aria-labelledby="products-title" className="container-page py-[clamp(64px,8vw,120px)]">
      <div className="mb-[clamp(28px,4vw,48px)] flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <h2
          id="products-title"
          className="font-display text-[clamp(36px,4.6vw,64px)] font-medium leading-[1.04] tracking-[-0.035em]"
        >
          {PRODUCTS.title}
        </h2>
        <p className="text-[16px] text-ink-soft">{PRODUCTS.intro}</p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {PRODUCTS.items.map((product) => (
          <article key={product.slug} className="group relative flex flex-col">
            <div className={cn('flex justify-center px-[18%] pt-[10%]', TONE[product.tone].solid)}>
              <Bottle
                kind={product.slug === 'omega-3' ? 'omega-3' : 'magnesium'}
                className="max-w-[260px] transition-transform duration-500 group-hover:-translate-y-1.5"
              />
            </div>
            <div className="flex flex-1 flex-col border-x border-b border-[var(--color-border-hairline)] p-[clamp(22px,3vw,36px)]">
              <h3 className="flex items-center justify-between gap-4 font-display text-[clamp(30px,3vw,44px)] font-medium leading-none tracking-[-0.025em]">
                <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0 after:content-['']">
                  {product.name}
                </Link>
                <ArrowRight
                  className="h-6 w-6 flex-none transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden
                />
              </h3>
              <p className="mt-2 text-[17px] text-ink-soft">{product.tagline}</p>
              <p className="mt-6 text-[15px] font-medium">The label will state</p>
              <p className="mt-1 text-[15px] leading-[1.6] text-ink-soft">{product.labelWillState.join(', ')}.</p>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-5 text-[14px] text-ink-muted">{PRODUCTS.caption}</p>
    </section>
  );
}
