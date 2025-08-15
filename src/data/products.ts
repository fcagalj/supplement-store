import type { Product } from '@/types';
import { slugify } from '@/lib/format';

// Using placeholder images via picsum based on slug seed
const img = (slug: string) => `https://picsum.photos/seed/${slug}/600/600`;

const base: Array<Omit<Product, 'id' | 'slug' | 'description' | 'image'>> = [
  { name: 'Whey Protein Vanilla', price: 29.99, category: 'Protein', bestseller: true },
  { name: 'Whey Protein Chocolate', price: 29.99, category: 'Protein', bestseller: true },
  { name: 'Creatine Monohydrate 300g', price: 19.99, category: 'Creatine', bestseller: true },
  { name: 'Pre-Workout Citrus Blast', price: 24.99, category: 'Pre-Workout' },
  { name: 'Vitamin D3 2000 IU', price: 9.99, category: 'Vitamins' },
  { name: 'Omega-3 Fish Oil', price: 14.99, category: 'Wellness' },
  { name: 'Multivitamin Men', price: 12.99, category: 'Vitamins' },
  { name: 'Multivitamin Women', price: 12.99, category: 'Vitamins' },
  { name: 'BCAA Raspberry', price: 16.99, category: 'Pre-Workout' },
  { name: 'Casein Protein Vanilla', price: 27.99, category: 'Protein' },
  { name: 'Magnesium Glycinate', price: 11.99, category: 'Wellness' },
  { name: 'Electrolyte Mix Lemon', price: 8.99, category: 'Wellness' },
];

export const products: Product[] = base.map((p, i) => {
  const slug = slugify(p.name);
  return {
    id: `prod_${i + 1}`,
    slug,
    name: p.name,
    description:
      'High-quality supplement formulated to support your fitness and wellness goals. (Dummy description)',
    price: p.price,
    category: p.category,
    bestseller: p.bestseller,
    image: img(slug),
  };
});

export const categories = [
  'All',
  'Vitamins',
  'Protein',
  'Creatine',
  'Pre-Workout',
  'Wellness',
] as const;
