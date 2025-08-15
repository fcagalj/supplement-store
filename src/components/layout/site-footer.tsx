import Link from 'next/link';
import { Container } from './container';

export function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <Container className="py-8 grid gap-6 md:grid-cols-3">
        <div>
          <div className="font-semibold">SuppleMint</div>
          <p className="text-sm text-muted-foreground mt-2">
            A demo supplements storefront and provider portal.
          </p>
        </div>
        <div>
          <div className="font-semibold mb-2">Company</div>
          <ul className="space-y-1 text-sm">
            <li>
              <Link href="/#faq" className="text-muted-foreground hover:underline">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/terms" className="text-muted-foreground hover:underline">
                Terms
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="text-muted-foreground hover:underline">
                Privacy
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2">Get in touch</div>
          <ul className="space-y-1 text-sm">
            <li>
              <a className="text-muted-foreground hover:underline" href="mailto:hello@example.com">
                hello@example.com
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t">
        <Container className="py-4 text-xs text-muted-foreground">
          © {new Date().getFullYear()} SuppleMint. All rights reserved.
        </Container>
      </div>
    </footer>
  );
}
