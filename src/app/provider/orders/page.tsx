'use client';

import * as React from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Container } from '@/components/layout/container';
import { useOrdersStore } from '@/stores/orders';
import { useCatalogStore } from '@/stores/catalog';
import { OrdersTable } from '@/components/provider/orders-table';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import type { OrderStatus } from '@/types';

const PAGE_SIZE = 8;
const STATUSES: OrderStatus[] = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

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
        if (v == null || v === '') next.delete(k);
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

export default function OrdersPage() {
  const [mounted, setMounted] = React.useState(false);
  const { read, setParams } = useUrlState();
  const orders = useOrdersStore((s) => s.orders);
  const byId = useCatalogStore((s) => s.byId);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  // URL state
  const qId = read('qid') ?? '';
  const qProd = read('qprod') ?? '';
  const qCust = read('qcust') ?? '';
  const status = (read('status') as OrderStatus | undefined) ?? undefined;
  const from = read('from'); // yyyy-mm-dd
  const to = read('to'); // yyyy-mm-dd
  const page = Math.max(1, Number(read('page') ?? '1') || 1);

  // Local controlled inputs
  const [idInput, setIdInput] = React.useState(qId);
  const [prodInput, setProdInput] = React.useState(qProd);
  const [custInput, setCustInput] = React.useState(qCust);

  // Filter + search
  const filtered = React.useMemo(() => {
    // Convert date strings to boundaries
    const fromDate = from ? new Date(from + 'T00:00:00') : undefined;
    const toDate = to ? new Date(to + 'T23:59:59') : undefined;
    // Start with all, then apply status/date filters
    let base = orders.slice();
    if (status) base = base.filter((o) => o.status === status);
    if (fromDate) base = base.filter((o) => new Date(o.createdAt).getTime() >= fromDate.getTime());
    if (toDate) base = base.filter((o) => new Date(o.createdAt).getTime() <= toDate.getTime());

    // Apply searches (AND semantics across fields)
    const id = qId.trim().toLowerCase();
    const prod = qProd.trim().toLowerCase();
    const cust = qCust.trim().toLowerCase();

    if (id) base = base.filter((o) => o.id.toLowerCase().includes(id));
    if (cust) base = base.filter((o) => o.customer.fullName.toLowerCase().includes(cust));
    if (prod) {
      base = base.filter((o) =>
        o.items.some((it) => byId[it.productId]?.name.toLowerCase().includes(prod)),
      );
    }

    return base;
  }, [orders, status, from, to, qId, qProd, qCust, byId]);

  // Decorate with itemCount for display
  const rows = React.useMemo(
    () => filtered.map((o) => ({ ...o, itemCount: o.items.length })),
    [filtered],
  );

  // Pagination
  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * PAGE_SIZE;
  const paged = rows.slice(start, start + PAGE_SIZE);

  const goPage = (p: number) => setParams({ page: String(p) }, { replace: false });

  const applySearch = () => {
    setParams({
      qid: idInput || null,
      qprod: prodInput || null,
      qcust: custInput || null,
      page: '1',
    });
  };

  const clearAll = () => {
    setIdInput('');
    setProdInput('');
    setCustInput('');
    setParams({
      qid: null,
      qprod: null,
      qcust: null,
      status: null,
      from: null,
      to: null,
      page: '1',
    });
  };

  if (!mounted) {
    return (
      <Container className="py-10 space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Orders</h1>
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Orders</h1>
        <p className="text-sm text-muted-foreground">
          Search by ID, product, or customer. Filter by status and date range. Paginated results.
        </p>
      </div>

      {/* Controls */}
      <div className="grid gap-4 md:grid-cols-4">
        {/* Column 1: Search */}
        <div className="rounded-2xl border p-4 space-y-3">
          <div className="grid gap-2">
            <Label htmlFor="qid">Order ID</Label>
            <Input
              id="qid"
              placeholder="e.g., ord_1001"
              value={idInput}
              onChange={(e) => setIdInput(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="qprod">Product name</Label>
            <Input
              id="qprod"
              placeholder="e.g., Whey Protein"
              value={prodInput}
              onChange={(e) => setProdInput(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="qcust">Customer name</Label>
            <Input
              id="qcust"
              placeholder="e.g., Alex Johnson"
              value={custInput}
              onChange={(e) => setCustInput(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 pt-1">
            <Button onClick={applySearch}>Apply</Button>
            <Button variant="ghost" onClick={clearAll}>
              Reset
            </Button>
          </div>
        </div>

        {/* Column 2: Status */}
        <div className="rounded-2xl border p-4 space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select
            value={status ?? 'all'}
            onValueChange={(v) => setParams({ status: v === 'all' ? null : v, page: '1' })}
          >
            <SelectTrigger id="status">
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              {STATUSES.map((s) => (
                <SelectItem key={s} value={s}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Column 3-4: Date range */}
        <div className="rounded-2xl border p-4 space-y-2 md:col-span-2">
          <Label>Date range</Label>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1">
              <Label htmlFor="from" className="text-xs text-muted-foreground">
                From
              </Label>
              <Input
                id="from"
                type="date"
                value={from ?? ''}
                onChange={(e) => setParams({ from: e.target.value || null, page: '1' })}
              />
            </div>
            <div className="grid gap-1">
              <Label htmlFor="to" className="text-xs text-muted-foreground">
                To
              </Label>
              <Input
                id="to"
                type="date"
                value={to ?? ''}
                onChange={(e) => setParams({ to: e.target.value || null, page: '1' })}
              />
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Showing <span className="font-medium text-foreground">{rows.length}</span> matching
            orders.
          </p>
        </div>
      </div>

      {/* Table */}
      <OrdersTable rows={paged} />

      {/* Pagination */}
      <div className="flex justify-center">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  if (safePage > 1) goPage(safePage - 1);
                }}
              />
            </PaginationItem>
            {Array.from({ length: totalPages }).map((_, i) => {
              const p = i + 1;
              return (
                <PaginationItem key={p}>
                  <PaginationLink
                    href="#"
                    isActive={p === safePage}
                    onClick={(e) => {
                      e.preventDefault();
                      goPage(p);
                    }}
                  >
                    {p}
                  </PaginationLink>
                </PaginationItem>
              );
            })}
            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  if (safePage < totalPages) goPage(safePage + 1);
                }}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </Container>
  );
}
