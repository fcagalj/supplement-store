import { Container } from '@/components/layout/container';
import { CartList } from '@/components/storefront/cart-list';
import { CartSummary } from '@/components/storefront/cart-summary';

export const metadata = { title: 'Cart' };

export default function CartPage() {
  return (
    <Container className="py-10 space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Your Cart</h1>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <CartList />
        </div>
        <div className="md:col-span-1">
          <CartSummary />
        </div>
      </div>
    </Container>
  );
}
