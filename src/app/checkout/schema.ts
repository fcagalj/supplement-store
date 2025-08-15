import { z } from 'zod';

export const checkoutSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Enter a valid email'),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  country: z.string().min(2, 'Country is required'),
  postalCode: z
    .string()
    .min(3, 'Postal code is required')
    .regex(/^[A-Za-z0-9 -]+$/, 'Invalid postal code'),
});

export type CheckoutValues = z.infer<typeof checkoutSchema>;
