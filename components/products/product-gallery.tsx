'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface ProductGalleryProps {
  images: string[];
  alt: string;
  imageBackdrop?: 'white';
}

export function ProductGallery({ images, alt, imageBackdrop }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const whiteBackdrop = imageBackdrop === 'white';

  return (
    <div className="space-y-4">
      <div
        className={cn(
          'relative aspect-square overflow-hidden rounded-lg',
          whiteBackdrop
            ? 'bg-gradient-to-br from-sky-200 via-sky-50 to-amber-50'
            : 'bg-secondary'
        )}
      >
        <Image
          src={images[active]!}
          alt={alt}
          fill
          className={cn('object-cover', whiteBackdrop && 'mix-blend-multiply')}
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
        />
      </div>
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={cn(
                'relative h-20 w-20 shrink-0 overflow-hidden rounded-md border-2 transition-colors',
                i === active ? 'border-brand-ocean' : 'border-transparent opacity-70 hover:opacity-100'
              )}
            >
              <Image src={img} alt={`${alt} ${i + 1}`} fill className="object-cover" sizes="80px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
