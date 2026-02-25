import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

export function Section({ className, children, id }: { className?: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className={cn('mx-auto w-full max-w-6xl px-4 py-16 md:py-24', className)}>
      {children}
    </section>
  );
}
