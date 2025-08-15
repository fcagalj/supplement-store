'use client';

import * as React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { OrderStatus } from '@/types';
import { useOrdersStore } from '@/stores/orders';
import { useToast } from '@/components/ui/use-toast';

const STATUSES: OrderStatus[] = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

export function StatusSelect({ orderId, value }: { orderId: string; value: OrderStatus }) {
  const { toast } = useToast();
  const updateStatus = useOrdersStore((s) => s.updateStatus);

  const onChange = (next: OrderStatus) => {
    updateStatus(orderId, next);
    toast({ title: 'Status updated', description: `Order ${orderId} → ${next}` });
  };

  return (
    <Select value={value} onValueChange={(v) => onChange(v as OrderStatus)}>
      <SelectTrigger className="w-[200px]">
        <SelectValue placeholder="Change status" />
      </SelectTrigger>
      <SelectContent>
        {STATUSES.map((s) => (
          <SelectItem key={s} value={s}>
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
