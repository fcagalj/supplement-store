import { Container } from '@/components/layout/container';

export const metadata = {
  title: 'Cart',
};

export default function CartPage() {
  return (
    <Container className="py-10 space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">Your Cart</h1>
      {/* Step 8 will render items, summary, clear/proceed actions */}
      <div className="rounded-xl border p-6 text-sm text-muted-foreground">Cart placeholder</div>
    </Container>
  );
}
