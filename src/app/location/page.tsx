import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { Section } from "@/components/layout/section";
import { attractions } from "@/content/site";

export const metadata: Metadata = {
  title: "Location",
  description: "See where Palisade Retreat is located and nearby North Shore attractions."
};

export default function LocationPage() {
  return (
    <Section className="pt-32 space-y-8">
      <div>
        <h1 className="font-serif text-4xl">Location & Nearby Attractions</h1>
        <p className="mt-2 text-muted-foreground">Near Silver Bay, tucked into the pines with quick access to trails and shoreline.</p>
      </div>
      <div className="overflow-hidden rounded-2xl border border-border">
        <iframe
          title="Map near Silver Bay, MN"
          src="https://www.google.com/maps?q=Silver%20Bay%20MN&output=embed"
          className="h-[420px] w-full"
          loading="lazy"
        />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-serif text-2xl">Nearby Highlights</h2>
          <ul className="mt-4 space-y-3">
            {attractions.map((place) => (
              <li key={place} className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" />{place}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-serif text-2xl">Driving & Access</h2>
          <p className="mt-4 text-sm text-muted-foreground">Paved access road with private driveway parking for up to 3 vehicles. Check-in after 4:00 PM and check-out by 10:00 AM. Winter arrivals are welcome; AWD recommended after snow events.</p>
        </div>
      </div>
    </Section>
  );
}
