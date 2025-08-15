import type { Order, OrderStatus } from '@/types';
import { products } from './products';

const pick = (ids: number[]) => ids.map((n) => ({ productId: `prod_${n}` }));

const totals = (items: { productId: string }[]) =>
  items.reduce((sum, it) => sum + (products.find((p) => p.id === it.productId)?.price ?? 0), 0);

const now = () => new Date().toISOString();

const base: Array<{
  id: string;
  createdAt: string;
  status: OrderStatus;
  items: { productId: string }[];
  customer: Order['customer'];
}> = [
  {
    id: 'ord_1001',
    createdAt: now(),
    status: 'processing',
    items: pick([1, 3]),
    customer: {
      id: 'cus_1',
      fullName: 'Alex Johnson',
      email: 'alex@example.com',
      address: '123 Market St',
      city: 'San Francisco',
      country: 'US',
      postalCode: '94105',
    },
  },
  {
    id: 'ord_1002',
    createdAt: now(),
    status: 'pending',
    items: pick([5]),
    customer: {
      id: 'cus_2',
      fullName: 'Sam Lee',
      email: 'sam@example.com',
      address: '56 Main Rd',
      city: 'Austin',
      country: 'US',
      postalCode: '73301',
    },
  },
  {
    id: 'ord_1003',
    createdAt: now(),
    status: 'shipped',
    items: pick([2, 11]),
    customer: {
      id: 'cus_3',
      fullName: 'Mia Novak',
      email: 'mia@example.com',
      address: 'Ilica 1',
      city: 'Zagreb',
      country: 'HR',
      postalCode: '10000',
    },
  },
];

export const initialOrders: Order[] = base.map((o) => ({
  ...o,
  total: Number(totals(o.items).toFixed(2)),
}));
