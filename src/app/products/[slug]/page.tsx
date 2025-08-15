import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container } from '@/components/layout/container';
import { products } from '@/data/products';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { formatCurrency } from '@/lib/format';
import { AddToCartButton } from '@/components/storefront/add-to-cart';

type Props = { params: Promise<{ slug: string }> };

export const metadata = { title: 'Product' };

export default async function ProductDetailsPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return notFound();

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <Container className="py-10 space-y-10">
      {/* Top: name and meta */}
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">{product.name}</h1>
          <div className="flex items-center gap-2">
            <Badge variant="secondary">{product.category}</Badge>
            {product.bestseller ? <Badge>Best seller</Badge> : null}
          </div>
        </div>
        <div className="text-2xl font-semibold">{formatCurrency(product.price)}</div>
      </div>

      {/* Main content */}
      <div className="grid gap-8 md:grid-cols-2">
        {/* Image */}
        <div className="rounded-2xl overflow-hidden border bg-muted/20">
          <div className="relative aspect-square">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              priority={false}
            />
          </div>
        </div>

        {/* Details + CTA */}
        <div className="space-y-6">
          <div className="prose prose-sm dark:prose-invert">
            <p>{product.description}</p>
          </div>

          <Separator />

          <div className="space-y-3">
            <div className="text-sm text-muted-foreground">
              Category:{' '}
              <Link
                className="underline underline-offset-4"
                href={`/products?cat=${encodeURIComponent(product.category)}`}
              >
                {product.category}
              </Link>
            </div>
            <div className="text-sm text-muted-foreground">
              Price:{' '}
              <span className="font-medium text-foreground">{formatCurrency(product.price)}</span>
            </div>
          </div>

          <div className="pt-2">
            <AddToCartButton productId={product.id} productName={product.name} />
          </div>

          <div className="text-xs text-muted-foreground">
            * Single-quantity per product is enforced in this demo cart.
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length ? (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight">You may also like</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/products/${r.slug}`}
                className="group rounded-2xl border overflow-hidden"
              >
                <div className="relative aspect-square">
                  <Image
                    src={r.image}
                    alt={r.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-3 space-y-1">
                  <div className="text-sm font-medium line-clamp-1">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{formatCurrency(r.price)}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* Back link */}
      <div>
        <Link href="/products" className="text-sm underline underline-offset-4">
          ← Back to all products
        </Link>
      </div>
    </Container>
  );
}
