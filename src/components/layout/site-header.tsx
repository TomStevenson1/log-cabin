"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks, siteContent } from "@/content/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cn("fixed top-0 z-40 w-full transition-all", scrolled ? "bg-background/95 backdrop-blur border-b border-border" : "bg-transparent")}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-serif text-xl text-foreground">{siteContent.cabinName}</Link>
        <nav className="hidden gap-6 md:flex">
          {navLinks.map((link) => (
            <Link className="text-sm font-medium text-foreground/80 hover:text-foreground" key={link.href} href={link.href}>{link.label}</Link>
          ))}
        </nav>
        <Button asChild size="sm"><Link href="/book">Book Now</Link></Button>
      </div>
    </header>
  );
}
