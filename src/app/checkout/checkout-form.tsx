'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { checkoutSchema, type CheckoutValues } from './schema';
import { useCartStore } from '@/stores/cart';
import { useOrdersStore } from '@/stores/orders';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const COUNTRIES = ['United States', 'Croatia', 'Germany', 'United Kingdom', 'Canada'] as const;

export function CheckoutForm() {
  const router = useRouter();
  const { toast } = useToast();

  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clear);
  const createOrder = useOrdersStore((s) => s.createOrder);

  const form = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: '',
      email: '',
      address: '',
      city: '',
      country: 'Croatia',
      postalCode: '',
    },
    mode: 'onTouched',
  });

  const onSubmit = (values: CheckoutValues) => {
    if (items.length === 0) {
      toast({ title: 'Cart is empty', description: 'Add items to your cart before checking out.' });
      return;
    }

    const order = createOrder({
      customer: {
        id: 'anon',
        fullName: values.fullName,
        email: values.email,
        address: values.address,
        city: values.city,
        country: values.country,
        postalCode: values.postalCode,
      },
      productIds: items,
    });

    clearCart();
    toast({ title: 'Order placed', description: `Order #${order.id} created.` });
    router.push(`/provider/orders/${order.id}`);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Ana Kovač" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input inputMode="email" type="email" placeholder="you@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Address</FormLabel>
              <FormControl>
                <Input placeholder="Street and number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem className="sm:col-span-1">
                <FormLabel>City</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Zagreb" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="country"
            render={({ field }) => (
              <FormItem className="sm:col-span-1">
                <FormLabel>Country</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a country" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {COUNTRIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="postalCode"
            render={({ field }) => (
              <FormItem className="sm:col-span-1">
                <FormLabel>Postal code</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., 10000" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="pt-2">
          <Button type="submit" disabled={items.length === 0}>
            Place order
          </Button>
        </div>

        <p className="text-xs text-muted-foreground">
          * This is a demo checkout. No payment is processed. Orders exist only in-memory.
        </p>
      </form>
    </Form>
  );
}
