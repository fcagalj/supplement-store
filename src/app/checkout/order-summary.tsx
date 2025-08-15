'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { useCartStore, computeCartTotal } from '@/stores/cart';
import { useCatalogStore } from '@/stores/catalog';
import { formatCurrency } from '@/lib/format';

export function OrderSummary() {
  const items = useCartStore((s) => s.items);
  const { byId } = useCatalogStore();

  const priceMap = Object.fromEntries(Object.values(byId).map((p) => [p.id, p.price]));
  const total = computeCartTotal(priceMap, items);

  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle>Order Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.length === 0 ? (
          <div className="rounded-xl border p-6 text-sm text-muted-foreground">
            Your cart is empty.{' '}
            <Link className="underline underline-offset-4" href="/products">
              Continue shopping
            </Link>
            .
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((id) => {
              const p = byId[id];
              if (!p) return null;
              return (
                <div key={id} className="flex items-center gap-3">
                  <div className="relative h-14 w-14 overflow-hidden rounded-lg border bg-muted/20">
                    <Image src={p.image} alt={p.name} fill sizes="56px" className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium line-clamp-1">{p.name}</div>
                    <div className="text-xs text-muted-foreground">{p.category}</div>
                  </div>
                  <div className="text-sm font-semibold">{formatCurrency(p.price)}</div>
                </div>
              );
            })}
            <Separator />
            <div className="flex items-center justify-between text-base">
              <span>Total</span>
              <span className="font-semibold">{formatCurrency(total)}</span>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button asChild variant="link">
          <Link href="/cart">← Back to cart</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
