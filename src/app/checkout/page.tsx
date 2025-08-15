import { Container } from '@/components/layout/container';

export const metadata = {
  title: 'Checkout',
};

export default function CheckoutPage() {
  return (
    <Container className="py-10 space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">Checkout</h1>
      {/* Step 9 will add shipping form + summary and create order */}
      <div className="rounded-xl border p-6 text-sm text-muted-foreground">
        Checkout placeholder
      </div>
    </Container>
  );
}
