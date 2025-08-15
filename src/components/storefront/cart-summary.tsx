'use client';

import Link from 'next/link';
import { useCartStore, computeCartTotal } from '@/stores/cart';
import { useCatalogStore } from '@/stores/catalog';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { formatCurrency } from '@/lib/format';
import { useToast } from '@/components/ui/use-toast';

export function CartSummary() {
  const { toast } = useToast();
  const items = useCartStore((s) => s.items);
  const clear = useCartStore((s) => s.clear);
  const { byId } = useCatalogStore();

  const priceMap = Object.fromEntries(Object.values(byId).map((p) => [p.id, p.price]));
  const total = computeCartTotal(priceMap, items);

  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle>Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span>Items</span>
          <span className="font-medium">{items.length}</span>
        </div>
        <Separator />
        <div className="flex items-center justify-between text-base">
          <span>Total</span>
          <span className="font-semibold">{formatCurrency(total)}</span>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
        <Button asChild disabled={items.length === 0}>
          <Link href="/checkout">Proceed to checkout</Link>
        </Button>
        <Button
          variant="ghost"
          disabled={items.length === 0}
          onClick={() => {
            clear();
            toast({ title: 'Cart cleared', description: 'All items removed from your cart.' });
          }}
        >
          Clear cart
        </Button>
        <Button asChild variant="link">
          <Link href="/products">Continue shopping</Link>
        </Button>
        <p className="text-xs text-muted-foreground">* Single-quantity per product is enforced.</p>
      </CardFooter>
    </Card>
  );
}
