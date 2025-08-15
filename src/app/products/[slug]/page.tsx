import { Container } from '@/components/layout/container';

type Props = { params: Promise<{ slug: string }> };

export const metadata = {
  title: 'Product',
};

export default async function ProductDetailsPage({ params }: Props) {
  const { slug } = await params;
  return (
    <Container className="py-10 space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">Product: {slug}</h1>
      {/* Step 7 will render real product details and Add to cart */}
      <div className="rounded-xl border p-6 text-sm text-muted-foreground">
        Product details placeholder
      </div>
    </Container>
  );
}
