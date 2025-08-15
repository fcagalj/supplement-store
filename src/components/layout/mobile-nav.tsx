'use client';

import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { links } from './main-nav';

export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Open menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="bg-background border-border p-6">
        <SheetHeader>
          <SheetTitle>SuppleMint</SheetTitle>
        </SheetHeader>
        <div className="mt-6 grid gap-2">
          {links.map((l) => (
            <Button key={l.href} variant="ghost" asChild className="justify-start">
              <Link href={l.href}>{l.label}</Link>
            </Button>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
