import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { siteContent } from '@/content/site';

export function AvailabilityBadge() {
  return <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm text-white">{siteContent.hero.badge}</span>;
}

export function CTAButtons() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button asChild size="lg">
        <Link href="/book">Check Availability</Link>
      </Button>
      <Button asChild size="lg" variant="outline" className="border-white/50 bg-white/10 text-white hover:bg-white/20">
        <Link href="/gallery">View Gallery</Link>
      </Button>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-[88vh] overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1434082033009-b81d41d32e1c?auto=format&fit=crop&w=1800&q=80"
        alt="Cabin near Lake Superior"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/45" />
      <div className="relative mx-auto flex min-h-[88vh] max-w-6xl items-center px-4 pt-20">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl space-y-6">
          <AvailabilityBadge />
          <h1 className="text-4xl text-white md:text-6xl">{siteContent.hero.headline}</h1>
          <p className="text-lg text-white/90">{siteContent.hero.subheadline}</p>
          <CTAButtons />
        </motion.div>
      </div>
    </section>
  );
}
