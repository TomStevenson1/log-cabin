import type { ReactNode } from "react";
import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Sonner } from "@/components/ui/sonner";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });
const serif = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: {
    default: "Palisade Retreat | Silver Bay Cabin",
    template: "%s | Palisade Retreat"
  },
  description: "Warm family cabin near Silver Bay and Palisade Head. Book direct for your North Shore getaway.",
  openGraph: {
    title: "Palisade Retreat",
    description: "A warm North Shore cabin near Lake Superior.",
    images: ["https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80"]
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <Sonner />
      </body>
    </html>
  );
}
