"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

type GalleryImage = { src: string; alt: string; category: string };

export function LightboxModal({
  open,
  onOpenChange,
  images,
  index,
  onChange
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  images: GalleryImage[];
  index: number;
  onChange: (index: number) => void;
}) {
  const image = images[index];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-2">
        <DialogTitle className="sr-only">Gallery image viewer</DialogTitle>
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
          <Image src={image.src} alt={image.alt} fill className="object-cover" />
        </div>
        <div className="flex items-center justify-between p-2">
          <Button variant="outline" size="sm" onClick={() => onChange((index - 1 + images.length) % images.length)}><ChevronLeft className="h-4 w-4" /> Prev</Button>
          <p className="text-sm text-muted-foreground">{index + 1} / {images.length}</p>
          <Button variant="outline" size="sm" onClick={() => onChange((index + 1) % images.length)}>Next <ChevronRight className="h-4 w-4" /></Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
