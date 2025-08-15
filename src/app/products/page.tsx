import { Container } from '@/components/layout/container';

export const metadata = {
  title: 'All Products',
};

export default function ProductsPage() {
  return (
    <Container className="py-10 space-y-6">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">All Products</h1>
          <p className="text-sm text-muted-foreground">
            Browse our catalog. Filters, search, and sorting land in Step 6.
          </p>
        </div>
      </div>
      {/* Step 6 will render the real grid with filters/search/sort */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-40 rounded-xl border bg-muted/30" />
        ))}
      </div>
    </Container>
  );
}
