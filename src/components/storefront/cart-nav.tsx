'use client';

import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCartStore } from '@/stores/cart';
import { cn } from '@/lib/utils';

export function CartNavButton({ className }: { className?: string }) {
  const count = useCartStore((s) => s.items.length);

  return (
    <Button
      asChild
      variant="ghost"
      size="icon"
      className={cn('relative rounded-2xl', className)}
      aria-label="Open cart"
    >
      <Link href="/cart">
        <ShoppingCart className="h-5 w-5" />
        {count > 0 ? (
          <Badge className="absolute -right-2 -top-2 h-5 min-w-[1.25rem] rounded-full px-1 text-[10px] leading-4">
            {count}
          </Badge>
        ) : null}
      </Link>
    </Button>
  );
}
