import Image from "next/image";
import { amenities } from "@/content/site";
import { AmenitiesList } from "@/components/sections/amenities-list";

export function TwoColumnFeature() {
  return (
    <div className="grid items-center gap-8 md:grid-cols-2">
      <div className="relative h-80 overflow-hidden rounded-2xl">
        <Image src="https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80" alt="Cabin interior" fill className="object-cover" />
      </div>
      <div className="space-y-4">
        <h2 className="font-serif text-3xl">About the Cabin</h2>
        <p className="text-muted-foreground">Palisade Retreat is a warm, family-owned getaway built for slow coffee mornings, Superior sunsets, and easy adventure days.</p>
        <AmenitiesList items={amenities} />
      </div>
    </div>
  );
}
