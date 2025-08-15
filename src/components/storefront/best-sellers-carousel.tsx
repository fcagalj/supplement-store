'use client';

import * as React from 'react';
import { useCatalogStore } from '@/stores/catalog';
import { ProductCard } from './product-card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export function BestSellersCarousel() {
  const products = useCatalogStore((s) => s.products);
  const bestsellers = React.useMemo(
    () => products.filter((p) => p.bestseller).slice(0, 9),
    [products],
  );

  if (!bestsellers.length) {
    return (
      <div className="rounded-xl border bg-muted/30 p-6 text-sm text-muted-foreground">
        No best sellers yet.
      </div>
    );
  }

  return (
    <Carousel opts={{ align: 'start', loop: true }}>
      <CarouselContent>
        {bestsellers.map((p) => (
          <CarouselItem key={p.id} className="basis-full sm:basis-1/2 lg:basis-1/3">
            <ProductCard product={p} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden sm:flex" />
      <CarouselNext className="hidden sm:flex" />
    </Carousel>
  );
}
