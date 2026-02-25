"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { galleryImages } from "@/content/site";
import { Button } from "@/components/ui/button";
import { LightboxModal } from "@/components/media/lightbox-modal";

const filters = ["All", "Interior", "Exterior", "Views", "Nearby"];

export function ImageGalleryGrid({ limit }: { limit?: number }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [open, setOpen] = useState(false);

  const filteredImages = useMemo(() => {
    const base = activeFilter === "All" ? galleryImages : galleryImages.filter((img) => img.category === activeFilter);
    return limit ? base.slice(0, limit) : base;
  }, [activeFilter, limit]);

  return (
    <div className="space-y-4">
      {!limit && (
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <Button key={filter} size="sm" variant={activeFilter === filter ? "default" : "outline"} onClick={() => setActiveFilter(filter)}>{filter}</Button>
          ))}
        </div>
      )}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {filteredImages.map((image, idx) => (
          <button key={`${image.src}-${idx}`} onClick={() => { setSelectedIndex(idx); setOpen(true); }} className="group relative aspect-square overflow-hidden rounded-2xl">
            <Image src={image.src} alt={image.alt} fill className="object-cover transition duration-300 group-hover:scale-105" />
          </button>
        ))}
      </div>
      <LightboxModal open={open} onOpenChange={setOpen} images={filteredImages} index={selectedIndex} onChange={setSelectedIndex} />
    </div>
  );
}
