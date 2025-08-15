import { Container } from '@/components/layout/container';

export const metadata = {
  title: 'Orders',
};

export default function OrdersPage() {
  return (
    <Container className="py-10 space-y-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Orders</h1>
        <p className="text-sm text-muted-foreground">
          Pagination, search, and filters arrive in Step 10.
        </p>
      </div>
      <div className="rounded-xl border p-6 text-sm text-muted-foreground">
        Orders table placeholder
      </div>
    </Container>
  );
}
