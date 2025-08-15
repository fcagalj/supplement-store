'use client';

import Link from 'next/link';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { Container } from './container';
import { MainNav } from './main-nav';
import { MobileNav } from './mobile-nav';
import { CartNavButton } from '@/components/storefront/cart-nav';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
      <Container className="flex h-14 items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <MobileNav />
          <Link href="/" className="font-semibold tracking-tight">
            SuppleMint
          </Link>
          <MainNav />
        </div>
        <div className="flex items-center gap-1.5">
          <CartNavButton />
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
