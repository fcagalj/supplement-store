import Link from 'next/link';
import { format } from 'date-fns';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { Order } from '@/types';
import { StatusBadge } from './status-badge';
import { formatCurrency } from '@/lib/format';

type Row = Order & { itemCount: number };

export function OrdersTable({ rows }: { rows: Row[] }) {
  if (!rows.length) {
    return (
      <div className="rounded-2xl border p-8 text-center text-sm text-muted-foreground">
        No orders match your filters.
      </div>
    );
  }

  return (
    <div className="rounded-2xl border overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order ID</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead className="text-right">Items</TableHead>
            <TableHead className="text-right">Total</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((o) => (
            <TableRow key={o.id} className="hover:bg-muted/30">
              <TableCell className="font-medium">
                <Link className="underline underline-offset-4" href={`/provider/orders/${o.id}`}>
                  {o.id}
                </Link>
              </TableCell>
              <TableCell className="whitespace-nowrap">
                {format(new Date(o.createdAt), 'MMM dd, yyyy HH:mm')}
              </TableCell>
              <TableCell className="truncate">{o.customer.fullName}</TableCell>
              <TableCell className="text-right">{o.itemCount}</TableCell>
              <TableCell className="text-right font-semibold">{formatCurrency(o.total)}</TableCell>
              <TableCell>
                <StatusBadge status={o.status} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
