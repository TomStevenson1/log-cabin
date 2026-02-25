import Image from 'next/image';
import { amenities } from '@/content/site';
import { Wifi, Flame, Car, KeyRound, CookingPot, BedDouble, Mountain } from 'lucide-react';

const icons = [Flame, Mountain, BedDouble, CookingPot, Wifi, Car, KeyRound];

export function AmenitiesList() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {amenities.map((item, index) => {
        const Icon = icons[index] ?? Mountain;
        return (
          <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon className="h-4 w-4 text-secondary" /> {item}
          </li>
        );
      })}
    </ul>
  );
}

export function TwoColumnFeature() {
  return (
    <div className="grid items-center gap-8 md:grid-cols-2">
      <div className="relative h-80 overflow-hidden rounded-2xl">
        <Image src="https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=80" alt="Warm cabin interior" fill className="object-cover" />
      </div>
      <div className="space-y-4 prose-warm">
        <h2 className="text-3xl">About the Cabin</h2>
        <p>Palisade Retreat is designed for slow mornings, long trail days, and relaxed dinners around the table. You get the comfort of a cared-for family cabin with easy access to North Shore highlights.</p>
        <AmenitiesList />
      </div>
    </div>
  );
}
