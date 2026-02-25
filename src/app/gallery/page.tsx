import { Metadata } from 'next';
import { Section } from '@/components/layout/section';
import { ImageGalleryGrid } from '@/components/media/image-gallery-grid';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Browse interior, exterior, and North Shore views from Palisade Retreat.'
};

export default function GalleryPage() {
  return (
    <Section className="pt-28">
      <h1 className="mb-3 text-4xl">Photo Gallery</h1>
      <p className="mb-8 text-muted-foreground">A look inside the cabin and around Silver Bay.</p>
      <ImageGalleryGrid />
    </Section>
  );
}
