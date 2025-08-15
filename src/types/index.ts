export type Category = 'Vitamins' | 'Protein' | 'Creatine' | 'Pre-Workout' | 'Wellness';

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number; // currency units
  category: Category;
  image: string; // URL or /public path
  bestseller?: boolean;
};

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export type Customer = {
  id: string;
  fullName: string;
  email: string;
  address: string;
  city: string;
  country: string;
  postalCode: string;
};

export type OrderItem = {
  productId: string; // quantity always 1 per requirements
};

export type Order = {
  id: string;
  createdAt: string; // ISO string
  status: OrderStatus;
  items: OrderItem[];
  customer: Customer;
  total: number;
};
