'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Bottle } from '@/components/brand/bottle';
import type { GalleryImage } from '@/config/products';
import { cn } from '@/lib/utils';

interface ProductGalleryProps {
  /** Which pack concept to draw in the first slot. */
  kind: 'omega-3' | 'magnesium';
  name: string;
  images: GalleryImage[];
  /** Tone fill behind the pack concept, e.g. `bg-lemon`. */
  solid: string;
  /** Tone wash behind photos, e.g. `bg-lemon-wash`. */
  wash: string;
}

const PACK_CAPTION = 'Pack concept. Formulation and label not final.';

/** Pack concept first, then illustrative photos, with thumbnails underneath. */
export function ProductGallery({ kind, name, images, solid, wash }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const caption = active === 0 ? PACK_CAPTION : images[active - 1]?.caption;

  return (
    <div>
      <div className={cn('relative aspect-[4/4.6] overflow-hidden', active === 0 ? solid : wash)}>
        <div
          className={cn(
            'absolute inset-0 flex items-end justify-center px-[24%] pb-[6%] transition-opacity duration-500',
            active === 0 ? 'opacity-100' : 'opacity-0',
          )}
          aria-hidden={active !== 0}
        >
          <Bottle kind={kind} title={`Staple ${name} pack concept`} className="max-w-[340px]" />
        </div>
        {images.map((image, index) => (
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={cn(
              'object-cover transition-opacity duration-500',
              image.position,
              index + 1 === active ? 'opacity-100' : 'opacity-0',
            )}
          />
        ))}
        <span className="absolute left-4 top-4 rounded-full bg-ink px-3.5 py-1.5 text-[13px] font-medium text-white">
          In development
        </span>
      </div>

      <div className="mt-3 flex items-start justify-between gap-4">
        <div role="tablist" aria-label="Product images" className="flex gap-2.5">
          <button
            type="button"
            role="tab"
            aria-selected={active === 0}
            aria-label={`Show image 1: ${name} pack concept`}
            onClick={() => setActive(0)}
            className={cn(
              'relative flex h-[68px] w-[68px] items-end justify-center overflow-hidden border-2 px-3 pt-1 transition-colors sm:h-[84px] sm:w-[84px]',
              solid,
              active === 0 ? 'border-ink' : 'border-transparent opacity-70 hover:opacity-100',
            )}
          >
            <Bottle kind={kind} />
          </button>
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              role="tab"
              aria-selected={index + 1 === active}
              aria-label={`Show image ${index + 2}: ${image.alt}`}
              onClick={() => setActive(index + 1)}
              className={cn(
                'relative h-[68px] w-[68px] overflow-hidden border-2 transition-colors sm:h-[84px] sm:w-[84px]',
                index + 1 === active ? 'border-ink' : 'border-transparent opacity-70 hover:opacity-100',
              )}
            >
              <Image src={image.src} alt="" fill sizes="84px" className={cn('object-cover', image.position)} />
            </button>
          ))}
        </div>
        <p className="max-w-[24ch] pt-1 text-right text-[13px] leading-[1.45] text-ink-muted">{caption}</p>
      </div>
    </div>
  );
}
