'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/stores/cart';
import { useCatalogStore } from '@/stores/catalog';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/format';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';

export function CartList() {
  const { toast } = useToast();
  const items = useCartStore((s) => s.items);
  const remove = useCartStore((s) => s.remove);
  const { byId } = useCatalogStore();

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border p-8 text-center text-sm text-muted-foreground">
        Your cart is empty.{' '}
        <Link href="/products" className="underline underline-offset-4">
          Continue shopping
        </Link>
        .
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {items.map((id) => {
        const p = byId[id];
        if (!p) return null;
        return (
          <div key={id} className="flex items-center gap-4 rounded-2xl border p-3">
            <Link
              href={`/products/${p.slug}`}
              className="relative h-20 w-20 overflow-hidden rounded-xl border bg-muted/20"
            >
              <Image src={p.image} alt={p.name} fill sizes="80px" className="object-cover" />
            </Link>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <Link
                  href={`/products/${p.slug}`}
                  className="font-medium hover:underline line-clamp-1"
                >
                  {p.name}
                </Link>
                {p.bestseller ? <Badge>Best seller</Badge> : null}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">Category: {p.category}</div>
              <div className="text-sm font-semibold mt-1">{formatCurrency(p.price)}</div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                onClick={() => {
                  remove(id);
                  toast({ title: 'Removed from cart', description: `"${p.name}" was removed.` });
                }}
              >
                Remove
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
