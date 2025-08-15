import { Badge } from '@/components/ui/badge';
import type { OrderStatus } from '@/types';

const MAP: Record<
  OrderStatus,
  { label: string; variant?: React.ComponentProps<typeof Badge>['variant'] }
> = {
  pending: { label: 'Pending', variant: 'secondary' },
  processing: { label: 'Processing', variant: 'default' },
  shipped: { label: 'Shipped', variant: 'default' },
  delivered: { label: 'Delivered', variant: 'default' },
  cancelled: { label: 'Cancelled', variant: 'destructive' },
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  const { label, variant } = MAP[status];
  return <Badge variant={variant}>{label}</Badge>;
}
