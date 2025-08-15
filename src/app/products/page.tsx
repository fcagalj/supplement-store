'use client';

import * as React from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { Container } from '@/components/layout/container';
import { useCatalogStore } from '@/stores/catalog';
import { applyCatalogQuery, type SortKey } from '@/lib/filters';
import { categories } from '@/data/products';
import { ProductGrid } from '@/components/storefront/product-grid';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { useDebouncedValue } from '@/lib/hooks';
import { Search } from 'lucide-react';

type CatParam = (typeof categories)[number]; // includes 'All'

const SORT_OPTIONS: Array<{ value: SortKey; label: string }> = [
  { value: 'price_asc', label: 'Price: Low to high' },
  { value: 'price_desc', label: 'Price: High to low' },
  { value: 'alpha_asc', label: 'Alphabetical (A→Z)' },
  { value: 'alpha_desc', label: 'Alphabetical (Z→A)' },
  { value: 'bestsellers', label: 'Best sellers first' },
];

function useUrlState() {
  const router = useRouter();
  const pathname = usePathname();
  const search = useSearchParams();

  const setParams = React.useCallback(
    (
      patch: Record<string, string | undefined | null>,
      opts: { replace?: boolean } = { replace: true },
    ) => {
      const next = new URLSearchParams(search.toString());
      for (const [k, v] of Object.entries(patch)) {
        if (v === undefined || v === null || v === '') next.delete(k);
        else next.set(k, String(v));
      }
      const qs = next.toString();
      const url = qs ? `${pathname}?${qs}` : pathname;
      if (opts.replace) router.replace(url);
      else router.push(url);
    },
    [router, pathname, search],
  );

  const read = React.useCallback((key: string) => search.get(key) ?? undefined, [search]);

  return { read, setParams };
}

export default function ProductsPage() {
  const { read, setParams } = useUrlState();
  const products = useCatalogStore((s) => s.products);

  // Price domain from catalog
  const prices = React.useMemo(() => products.map((p) => p.price), [products]);
  const domainMin = React.useMemo(() => Math.floor(Math.min(...prices)), [prices]);
  const domainMax = React.useMemo(() => Math.ceil(Math.max(...prices)), [prices]);

  // Parse URL -> UI state
  const catParam = (read('cat') as CatParam | undefined) ?? 'All';
  const bestParam = read('best') === '1';
  const sortParam = (read('sort') as SortKey | undefined) ?? undefined;
  const qParam = read('q') ?? '';

  const minParam = read('min') ? Number(read('min')) : undefined;
  const maxParam = read('max') ? Number(read('max')) : undefined;

  // Local UI state for slider (commit to URL on release)
  const [range, setRange] = React.useState<[number, number]>([
    minParam ?? domainMin,
    maxParam ?? domainMax,
  ]);
  React.useEffect(() => {
    // Keep local state in sync with URL (e.g., on back/forward)
    setRange([minParam ?? domainMin, maxParam ?? domainMax]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [minParam, maxParam, domainMin, domainMax]);

  // Search debounced
  const [searchText, setSearchText] = React.useState(qParam);
  const debouncedSearch = useDebouncedValue(searchText, 300);
  React.useEffect(() => {
    setParams({ q: debouncedSearch }, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  // Compute filtered result
  const filtered = React.useMemo(() => {
    return applyCatalogQuery(products, {
      category: catParam,
      minPrice: range[0] ?? undefined,
      maxPrice: range[1] ?? undefined,
      bestseller: bestParam ? true : undefined,
      search: qParam,
      sort: sortParam,
    });
  }, [products, catParam, range, bestParam, qParam, sortParam]);

  const clearAll = () => {
    setSearchText('');
    setParams({ cat: null, min: null, max: null, best: null, q: null, sort: null });
  };

  return (
    <Container className="py-10 space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">All Products</h1>
          <p className="text-sm text-muted-foreground">
            Filter by category, price, and best sellers. Search name & description. Sort results.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Label className="sr-only" htmlFor="sort">
            Sort
          </Label>
          <Select value={sortParam ?? ''} onValueChange={(v) => setParams({ sort: v || null })}>
            <SelectTrigger id="sort" className="w-56">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="ghost" onClick={clearAll}>
            Reset
          </Button>
        </div>
      </div>

      {/* Controls */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-2xl border p-4 md:col-span-1 space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="category">Category</Label>
            <Select
              value={catParam}
              onValueChange={(v) => setParams({ cat: v === 'All' ? null : v })}
            >
              <SelectTrigger id="category">
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label>Price range</Label>
            <div className="px-1">
              <Slider
                value={range}
                min={domainMin}
                max={domainMax}
                step={1}
                onValueChange={(v) => setRange([v[0], v[1]] as [number, number])}
                onValueCommit={(v) => setParams({ min: String(v[0]), max: String(v[1]) })}
              />
              <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                <span>Min: {range[0]}</span>
                <span>Max: {range[1]}</span>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2">
              <div className="grid gap-1">
                <Label htmlFor="min" className="text-xs text-muted-foreground">
                  Min
                </Label>
                <Input
                  id="min"
                  type="number"
                  inputMode="numeric"
                  value={range[0]}
                  onChange={(e) => {
                    const n = Number(e.target.value || domainMin);
                    const clamped = Math.max(domainMin, Math.min(n, range[1]));
                    setRange([clamped, range[1]]);
                  }}
                  onBlur={() => setParams({ min: String(range[0]) })}
                  className="w-24"
                />
              </div>
              <div className="grid gap-1">
                <Label htmlFor="max" className="text-xs text-muted-foreground">
                  Max
                </Label>
                <Input
                  id="max"
                  type="number"
                  inputMode="numeric"
                  value={range[1]}
                  onChange={(e) => {
                    const n = Number(e.target.value || domainMax);
                    const clamped = Math.min(domainMax, Math.max(n, range[0]));
                    setRange([range[0], clamped]);
                  }}
                  onBlur={() => setParams({ max: String(range[1]) })}
                  className="w-24"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="best">Best sellers only</Label>
            <Switch
              id="best"
              checked={bestParam}
              onCheckedChange={(checked) => setParams({ best: checked ? '1' : null })}
            />
          </div>
        </div>

        <div className="md:col-span-3 space-y-4">
          <div className="flex items-center gap-2">
            <Label className="sr-only" htmlFor="search">
              Search
            </Label>
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="search"
                placeholder="Search products (name or description)"
                className="pl-9"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </div>
          </div>

          <div className="text-xs text-muted-foreground">
            Showing <span className="font-medium text-foreground">{filtered.length}</span> of{' '}
            <span className="font-medium text-foreground">{products.length}</span> products
          </div>

          <ProductGrid products={filtered} />
        </div>
      </div>
    </Container>
  );
}
