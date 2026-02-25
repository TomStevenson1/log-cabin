import Link from 'next/link';
import { Hero } from '@/components/home/hero';
import { Section } from '@/components/layout/section';
import { FeatureCards } from '@/components/home/feature-cards';
import { TwoColumnFeature } from '@/components/home/two-column-feature';
import { ImageGalleryGrid } from '@/components/media/image-gallery-grid';
import { TestimonialGrid } from '@/components/home/testimonials';
import { FAQAccordion } from '@/components/home/faq-accordion';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Section>
        <FeatureCards />
      </Section>
      <Section>
        <TwoColumnFeature />
      </Section>
      <Section>
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-3xl">Featured Gallery</h2>
          <Link href="/gallery" className="text-sm underline">See full gallery</Link>
        </div>
        <ImageGalleryGrid preview />
      </Section>
      <Section>
        <div className="rounded-2xl border border-border bg-card p-8 md:flex md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl">Minutes from Palisade Head and Tettegouche</h2>
            <p className="mt-2 text-muted-foreground">Explore cliffs, waterfalls, and shoreline trails right from your home base.</p>
          </div>
          <Button asChild className="mt-4 md:mt-0"><Link href="/location">Explore Location</Link></Button>
        </div>
      </Section>
      <Section>
        <h2 className="mb-6 text-3xl">What guests are saying</h2>
        <TestimonialGrid />
      </Section>
      <Section>
        <div className="rounded-2xl bg-secondary p-8 text-secondary-foreground md:flex md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl">Ready for your North Shore weekend?</h2>
            <p className="mt-2 text-secondary-foreground/80">Skip platform fees and book direct with us.</p>
          </div>
          <Button asChild variant="default" className="mt-4 bg-primary md:mt-0"><Link href="/book">Check Availability</Link></Button>
        </div>
      </Section>
      <Section>
        <h2 className="mb-6 text-3xl">FAQ & Policies</h2>
        <FAQAccordion />
      </Section>
    </>
  );
}
