'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { Order } from '@/types';
import { useCatalogStore } from '@/stores/catalog';
import { formatCurrency } from '@/lib/format';

export function OrderItemsTable({ order }: { order: Order }) {
  const byId = useCatalogStore((s) => s.byId);
  if (order.items.length === 0) {
    return (
      <div className="rounded-xl border p-6 text-sm text-muted-foreground">
        No items for this order.
      </div>
    );
  }
  return (
    <div className="rounded-2xl border overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Product</TableHead>
            <TableHead>Category</TableHead>
            <TableHead className="text-right">Price</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {order.items.map((it, idx) => {
            const p = byId[it.productId];
            if (!p) return null;
            return (
              <TableRow key={`${it.productId}_${idx}`} className="hover:bg-muted/30">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-12 overflow-hidden rounded-md border bg-muted/20">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <Link className="underline underline-offset-4" href={`/products/${p.slug}`}>
                      {p.name}
                    </Link>
                  </div>
                </TableCell>
                <TableCell className="whitespace-nowrap">{p.category}</TableCell>
                <TableCell className="text-right font-medium">{formatCurrency(p.price)}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
