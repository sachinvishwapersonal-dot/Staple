import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Bottle } from '@/components/brand/bottle';
import { PRODUCTS } from '@/config/site';
import { cn } from '@/lib/utils';

const TILE: Record<string, string> = { sun: 'bg-lemon-wash', moon: 'bg-moon-wash' };

/** Ritual's "New & Bestselling" row: pale square tiles, a white tag, the name under the tile. */
export function ProductsSection() {
  return (
    <section id="products" aria-labelledby="products-title" className="container-page py-[clamp(72px,9vw,136px)]">
      <div className="mb-[clamp(28px,4vw,48px)] flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <h2
          id="products-title"
          className="font-display text-[clamp(38px,4.6vw,68px)] font-normal leading-[1.02] tracking-[-0.04em]"
        >
          Products <span className="accent">{PRODUCTS.accent}</span>
        </h2>
        <a href="/#waitlist" className="arrow-link self-start sm:self-auto">
          Get notified at launch
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2">
        {PRODUCTS.items.map((product) => (
          <article key={product.slug} className="group relative">
            <div
              className={cn(
                'relative flex aspect-square items-center sm:aspect-[5/4] justify-center overflow-hidden rounded-[16px]',
                TILE[product.tone],
              )}
            >
              <span className="absolute left-4 top-4 rounded-[4px] bg-white px-2.5 py-1 text-[13px] font-medium">
                In development
              </span>
              <Bottle
                kind={product.slug === 'omega-3' ? 'omega-3' : 'magnesium'}
                className="w-[40%] max-w-[240px] transition-transform duration-500 group-hover:-translate-y-2"
              />
              <span className="absolute bottom-4 right-4 inline-flex h-[40px] items-center rounded-full bg-white px-5 text-[14px] font-medium">
                View label plan
              </span>
            </div>
            <div className="mt-5 flex items-start justify-between gap-6">
              <div>
                <h3 className="text-[20px] font-semibold leading-tight">
                  <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0 after:content-['']">
                    {product.name}
                  </Link>
                </h3>
                <p className="prose-serif mt-1 text-[17px] text-ink-soft">{product.tagline}</p>
              </div>
              <p className="pt-1 text-right text-[15px] text-ink-soft">{PRODUCTS.intro}</p>
            </div>
            <p className="mt-3 text-[14px] leading-[1.6] text-ink-muted">
              The label will state: {product.labelWillState.join(', ')}.
            </p>
          </article>
        ))}
      </div>

      <p className="mt-8 text-[13px] text-ink-muted">{PRODUCTS.caption}</p>
    </section>
  );
}
