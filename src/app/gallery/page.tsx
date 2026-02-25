import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { ImageGalleryGrid } from "@/components/media/image-gallery-grid";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Explore interiors, exteriors, and North Shore views at Palisade Retreat."
};

export default function GalleryPage() {
  return (
    <Section className="pt-32">
      <h1 className="mb-2 font-serif text-4xl">Cabin Gallery</h1>
      <p className="mb-6 text-muted-foreground">A peek at the cabin and surrounding Lake Superior landscapes.</p>
      <ImageGalleryGrid />
    </Section>
  );
}
