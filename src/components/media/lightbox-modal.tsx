'use client';

import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

type ImageItem = { src: string; alt: string; category: string };

export function LightboxModal({ images, openIndex, onClose, onPrev, onNext }: { images: ImageItem[]; openIndex: number | null; onClose: () => void; onPrev: () => void; onNext: () => void }) {
  const current = openIndex === null ? null : images[openIndex];
  return (
    <Dialog open={openIndex !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="p-3">
        {current && (
          <div className="relative">
            <div className="relative h-[70vh] w-full overflow-hidden rounded-xl">
              <Image src={current.src} alt={current.alt} fill className="object-cover" />
            </div>
            <Button type="button" size="sm" variant="secondary" className="absolute left-3 top-1/2 -translate-y-1/2" onClick={onPrev}><ChevronLeft className="h-4 w-4" /></Button>
            <Button type="button" size="sm" variant="secondary" className="absolute right-10 top-1/2 -translate-y-1/2" onClick={onNext}><ChevronRight className="h-4 w-4" /></Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
