'use client';

import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/layout/container';
import { useOrdersStore } from '@/stores/orders';
import { StatusBadge } from '@/components/provider/status-badge';
import { StatusSelect } from '@/components/provider/status-select';
import { OrderItemsTable } from '@/components/provider/order-items';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { formatCurrency } from '@/lib/format';
import { Button } from '@/components/ui/button';

type Props = { params: Promise<{ orderId: string }> };

export default function OrderDetailsPage({ params }: Props) {
  const resolvedParams = React.use(params);
  const order = useOrdersStore((s) => s.findById(resolvedParams.orderId));

  if (!order) {
    return (
      <Container className="py-10 space-y-4">
        <h1 className="text-2xl font-bold tracking-tight">Order not found</h1>
        <p className="text-sm text-muted-foreground">
          We couldn&apos;t locate order <span className="font-mono">{resolvedParams.orderId}</span>.
        </p>
        <Button asChild variant="link">
          <Link href="/provider/orders">← Back to Orders</Link>
        </Button>
      </Container>
    );
  }

  const created = new Date(order.createdAt);
  const itemsCount = order.items.length;

  return (
    <Container className="py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Order #{order.id}</h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Created:</span>
            <span className="text-foreground">{created.toLocaleString()}</span>
            <Separator orientation="vertical" className="mx-2 h-4" />
            <span>Status:</span>
            <StatusBadge status={order.status} />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <StatusSelect orderId={order.id} value={order.status} />
          <Button asChild variant="outline">
            <Link href="/provider/orders">Back to list</Link>
          </Button>
        </div>
      </div>

      {/* Overview cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span>Items</span>
              <span className="font-medium">{itemsCount}</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between text-base">
              <span>Total</span>
              <span className="font-semibold">{formatCurrency(order.total)}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl sm:col-span-2">
          <CardHeader>
            <CardTitle>Customer</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2 text-sm">
            <div className="flex flex-wrap gap-x-6">
              <div>
                <span className="text-muted-foreground">Name: </span>
                <span className="font-medium">{order.customer.fullName}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Email: </span>
                <span className="font-medium">{order.customer.email}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-x-6">
              <div>
                <span className="text-muted-foreground">City: </span>
                <span className="font-medium">{order.customer.city}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Country: </span>
                <span className="font-medium">{order.customer.country}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Postal: </span>
                <span className="font-medium">{order.customer.postalCode}</span>
              </div>
            </div>
            <div>
              <span className="text-muted-foreground">Address: </span>
              <span className="font-medium">{order.customer.address}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Items */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold tracking-tight">Products</h2>
        <OrderItemsTable order={order} />
      </section>
    </Container>
  );
}
