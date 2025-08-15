'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export const links = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'All Products' },
  { href: '/cart', label: 'Cart' },
  { href: '/provider/orders', label: 'Provider Portal' },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <nav className="hidden md:flex items-center gap-2">
      {links.map((l) => {
        const active = pathname === l.href || (l.href !== '/' && pathname.startsWith(l.href));
        return (
          <Link
            key={l.href}
            href={l.href}
            className={cn(
              'px-3 py-2 text-sm font-medium rounded-xl hover:bg-accent hover:text-accent-foreground',
              active ? 'bg-accent text-accent-foreground' : 'text-muted-foreground',
            )}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
