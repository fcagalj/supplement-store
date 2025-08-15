import { Container } from '@/components/layout/container';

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
        {/* Step 5 will add the real carousel here */}
        <div className="h-40 rounded-xl border bg-muted/30 grid place-items-center">
          Carousel placeholder
        </div>
      </section>

      <section id="faq" className="space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight">FAQ</h2>
        {/* Step 5 will add the real FAQ accordion here */}
        <div className="rounded-xl border p-6 text-sm text-muted-foreground">
          FAQ accordion placeholder
        </div>
      </section>
    </Container>
  );
}
