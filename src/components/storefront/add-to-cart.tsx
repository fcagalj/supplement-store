'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/stores/cart';
import { useToast } from '@/components/ui/use-toast';

export function AddToCartButton({
  productId,
  productName,
}: {
  productId: string;
  productName: string;
}) {
  const { toast } = useToast();
  const items = useCartStore((s) => s.items);
  const add = useCartStore((s) => s.add);
  const remove = useCartStore((s) => s.remove);

  const inCart = items.includes(productId);

  const onAdd = () => {
    add(productId);
    toast({ title: 'Added to cart', description: `"${productName}" was added to your cart.` });
  };

  const onRemove = () => {
    remove(productId);
    toast({
      title: 'Removed from cart',
      description: `"${productName}" was removed from your cart.`,
    });
  };

  if (inCart) {
    return (
      <div className="flex items-center gap-2">
        <Button variant="secondary" disabled>
          In cart
        </Button>
        <Button variant="outline" onClick={onRemove}>
          Remove
        </Button>
      </div>
    );
  }

  return <Button onClick={onAdd}>Add to cart</Button>;
}
