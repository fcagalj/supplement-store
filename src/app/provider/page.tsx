import Link from 'next/link';
import { Container } from '@/components/layout/container';

export const metadata = {
  title: 'Provider Portal',
};

export default function ProviderIndexPage() {
  return (
    <Container className="py-10 space-y-3">
      <h1 className="text-2xl font-bold tracking-tight">Provider Portal</h1>
      <p className="text-sm text-muted-foreground">Manage store operations. Use the links below.</p>
      <ul className="list-disc pl-5 text-sm">
        <li>
          <Link className="underline" href="/provider/orders">
            All Orders
          </Link>
        </li>
      </ul>
    </Container>
  );
}
