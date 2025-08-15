import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Product } from '@/types';
import { formatCurrency } from '@/lib/format';

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="overflow-hidden rounded-2xl">
      <Link href={`/products/${product.slug}`} aria-label={`View ${product.name}`}>
        <div className="relative aspect-square">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
            priority={false}
          />
        </div>
      </Link>
      <CardHeader className="py-3">
        <CardTitle className="text-base leading-tight line-clamp-2">{product.name}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="text-sm text-muted-foreground line-clamp-2">{product.description}</div>
      </CardContent>
      <CardFooter className="flex items-center justify-between">
        <div className="font-semibold">{formatCurrency(product.price)}</div>
        <Link href={`/products/${product.slug}`} className="text-sm underline underline-offset-4">
          View
        </Link>
      </CardFooter>
    </Card>
  );
}
