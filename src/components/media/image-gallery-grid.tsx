'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { galleryImages } from '@/content/site';
import { Button } from '@/components/ui/button';
import { LightboxModal } from './lightbox-modal';

const categories = ['All', 'Interior', 'Exterior', 'Views', 'Nearby'];

export function ImageGalleryGrid({ preview = false }: { preview?: boolean }) {
  const [selected, setSelected] = useState<string>('All');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const images = useMemo(() => {
    const filtered = selected === 'All' ? galleryImages : galleryImages.filter((image) => image.category === selected);
    return preview ? filtered.slice(0, 6) : filtered;
  }, [selected, preview]);

  return (
    <>
      {!preview && (
        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button key={category} type="button" variant={selected === category ? 'default' : 'outline'} size="sm" onClick={() => setSelected(category)}>
              {category}
            </Button>
          ))}
        </div>
      )}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {images.map((image, index) => (
          <button key={image.src} className="group relative h-44 overflow-hidden rounded-2xl md:h-56" onClick={() => setOpenIndex(index)}>
            <Image src={image.src} alt={image.alt} fill className="object-cover transition duration-300 group-hover:scale-105" />
          </button>
        ))}
      </div>
      <LightboxModal
        images={images}
        openIndex={openIndex}
        onClose={() => setOpenIndex(null)}
        onPrev={() => setOpenIndex((prev) => (prev === null ? null : (prev - 1 + images.length) % images.length))}
        onNext={() => setOpenIndex((prev) => (prev === null ? null : (prev + 1) % images.length))}
      />
    </>
  );
}
