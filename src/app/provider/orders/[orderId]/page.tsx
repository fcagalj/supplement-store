import { Container } from '@/components/layout/container';

type Props = { params: Promise<{ orderId: string }> };

export const metadata = {
  title: 'Order Details',
};

export default async function OrderDetailsPage({ params }: Props) {
  const { orderId } = await params;
  return (
    <Container className="py-10 space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">Order #{orderId}</h1>
      {/* Step 11 will show order summary, customer, products, and status controls */}
      <div className="rounded-xl border p-6 text-sm text-muted-foreground">
        Order details placeholder
      </div>
    </Container>
  );
}
