import type { Metadata } from 'next';
import { DM_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { SonnerToaster } from '@/components/ui/sonner';
import { siteContent } from '@/content/site';

const sans = DM_Sans({ subsets: ['latin'], variable: '--font-sans' });
const serif = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });

export const metadata: Metadata = {
  title: {
    default: `${siteContent.name} | Silver Bay Cabin Rental`,
    template: `%s | ${siteContent.name}`
  },
  description: 'Warm North Shore cabin near Palisade Head with direct booking inquiries and family-friendly amenities.',
  openGraph: {
    title: `${siteContent.name} | Silver Bay Cabin Rental`,
    description: 'A cozy direct-booking cabin near Lake Superior and Palisade Head.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${serif.variable}`}>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <SonnerToaster />
      </body>
    </html>
  );
}
