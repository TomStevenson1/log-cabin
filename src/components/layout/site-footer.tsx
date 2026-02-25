import Link from 'next/link';
import { siteContent } from '@/content/site';

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="font-serif text-lg">{siteContent.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">{siteContent.location}</p>
        </div>
        <div className="text-sm text-muted-foreground">
          <p>{siteContent.contact.email}</p>
          <p>{siteContent.contact.phone}</p>
        </div>
        <div className="flex gap-4 text-sm">
          <Link href="/book">Booking</Link>
          <Link href="/location">Location</Link>
          <Link href="/">Policies</Link>
        </div>
      </div>
    </footer>
  );
}
