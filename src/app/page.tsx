import Link from "next/link";
import { Hero } from "@/components/sections/hero";
import { Section } from "@/components/layout/section";
import { FeatureCards } from "@/components/sections/feature-cards";
import { TwoColumnFeature } from "@/components/sections/two-column-feature";
import { ImageGalleryGrid } from "@/components/media/image-gallery-grid";
import { TestimonialsGrid } from "@/components/sections/testimonials-grid";
import { FAQAccordion } from "@/components/sections/faq-accordion";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Section>
        <FeatureCards />
      </Section>
      <Section className="pt-0">
        <TwoColumnFeature />
      </Section>
      <Section>
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-serif text-3xl">Featured Gallery</h2>
          <Button asChild variant="outline"><Link href="/gallery">View Full Gallery</Link></Button>
        </div>
        <ImageGalleryGrid limit={6} />
      </Section>
      <Section>
        <div className="rounded-2xl bg-[#eadcc8] p-8">
          <h2 className="font-serif text-3xl">Minutes from the North Shore’s best stops</h2>
          <p className="mt-2 text-muted-foreground">Explore cliffs, forest trails, and Lake Superior shoreline—then come home to a cozy fire.</p>
          <Button asChild className="mt-4"><Link href="/location">See Location Details</Link></Button>
        </div>
      </Section>
      <Section>
        <h2 className="mb-6 font-serif text-3xl">Guest Reviews</h2>
        <TestimonialsGrid />
      </Section>
      <Section>
        <div className="rounded-2xl bg-secondary p-8 text-secondary-foreground">
          <h2 className="font-serif text-3xl">Ready for your North Shore reset?</h2>
          <p className="mt-2">Book direct and get personal local tips from our family.</p>
          <Button asChild variant="default" className="mt-4 bg-primary text-primary-foreground"><Link href="/book">Check Availability</Link></Button>
        </div>
      </Section>
      <Section>
        <h2 className="mb-4 font-serif text-3xl">FAQ & Policies</h2>
        <FAQAccordion />
      </Section>
    </>
  );
}
