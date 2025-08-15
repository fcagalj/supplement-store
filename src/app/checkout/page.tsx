import { Container } from '@/components/layout/container';
import { CheckoutForm } from './checkout-form';
import { OrderSummary } from './order-summary';

export const metadata = { title: 'Checkout' };

export default function CheckoutPage() {
  return (
    <Container className="py-10 space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Checkout</h1>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 rounded-2xl border p-6">
          <h2 className="text-lg font-semibold mb-4">Shipping information</h2>
          <CheckoutForm />
        </div>
        <div className="md:col-span-1">
          <OrderSummary />
        </div>
      </div>
    </Container>
  );
}
