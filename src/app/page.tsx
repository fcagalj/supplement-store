import { Container } from '@/components/layout/container';
import { BestSellersCarousel } from '@/components/storefront/best-sellers-carousel';
import { Faq } from '@/components/storefront/faq';

export const metadata = {
  title: 'Home',
};

export default function HomePage() {
  return (
    <Container className="py-10 space-y-10">
      <section className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Best Sellers</h1>
        <p className="text-muted-foreground text-sm">
          Our most popular supplements, curated just for you.
        </p>
        <BestSellersCarousel />
      </section>

      <section id="faq" className="space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight">FAQ</h2>
        <Faq />
      </section>
    </Container>
  );
}
