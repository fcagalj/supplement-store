import { create } from 'zustand';
import type { Order, OrderStatus, Customer } from '@/types';
import { initialOrders } from '@/data/orders';
import { useCatalogStore } from './catalog';

type OrdersState = {
  orders: Order[];
  createOrder: (payload: { customer: Customer; productIds: string[] }) => Order;
  updateStatus: (orderId: string, status: OrderStatus) => void;
  findById: (orderId: string) => Order | undefined;
  search: (q: { id?: string; productName?: string; customerName?: string }) => Order[];
  filter: (q: { status?: OrderStatus; from?: Date; to?: Date }) => Order[];
};

let __counter = 2000;
const nextId = () => `ord_${++__counter}`;

export const useOrdersStore = create<OrdersState>((set, get) => ({
  orders: initialOrders,
  createOrder: ({ customer, productIds }) => {
    const { byId } = useCatalogStore.getState();
    const total = Number(
      productIds.reduce((sum, id) => sum + (byId[id]?.price ?? 0), 0).toFixed(2),
    );
    const order: Order = {
      id: nextId(),
      createdAt: new Date().toISOString(),
      status: 'pending',
      items: productIds.map((pid) => ({ productId: pid })),
      customer,
      total,
    };
    set((s) => ({ orders: [order, ...s.orders] }));
    return order;
  },
  updateStatus: (orderId, status) =>
    set((s) => ({
      orders: s.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
    })),
  findById: (orderId) => get().orders.find((o) => o.id === orderId),
  search: ({ id, productName, customerName }) => {
    const { byId } = useCatalogStore.getState();
    const nameMatches = (o: Order) =>
      productName
        ? o.items.some((it) =>
            byId[it.productId]?.name.toLowerCase().includes(productName.toLowerCase()),
          )
        : true;
    const customerMatches = (o: Order) =>
      customerName ? o.customer.fullName.toLowerCase().includes(customerName.toLowerCase()) : true;
    const idMatches = (o: Order) => (id ? o.id.toLowerCase().includes(id.toLowerCase()) : true);
    return get().orders.filter((o) => idMatches(o) && nameMatches(o) && customerMatches(o));
  },
  filter: ({ status, from, to }) => {
    return get().orders.filter((o) => {
      const d = new Date(o.createdAt).getTime();
      const after = from ? d >= from.getTime() : true;
      const before = to ? d <= to.getTime() : true;
      const statusOk = status ? o.status === status : true;
      return after && before && statusOk;
    });
  },
}));
