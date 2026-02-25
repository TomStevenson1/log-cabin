"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { siteContent } from "@/content/site";
import { Button } from "@/components/ui/button";

export function AvailabilityBadge() {
  return <div className="inline-flex rounded-full border border-white/30 bg-black/25 px-4 py-1 text-sm text-white">{siteContent.availabilityNote}</div>;
}

export function CTAButtons() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button asChild><Link href="/book">Check Availability</Link></Button>
      <Button asChild variant="secondary"><Link href="/gallery">View Gallery</Link></Button>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative h-[85vh] min-h-[560px] w-full overflow-hidden">
      <Image src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1800&q=80" alt="Palisade Retreat exterior" fill className="object-cover" priority />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/65" />
      <div className="relative mx-auto flex h-full max-w-6xl items-center px-4 pt-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-2xl space-y-6 text-white">
          <AvailabilityBadge />
          <h1 className="font-serif text-4xl leading-tight md:text-6xl">{siteContent.tagline}</h1>
          <p className="text-lg text-white/90">{siteContent.subTagline}</p>
          <CTAButtons />
        </motion.div>
      </div>
    </section>
  );
}
