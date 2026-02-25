import { Metadata } from 'next';
import { Section } from '@/components/layout/section';
import { attractions } from '@/content/site';
import { Card, CardContent } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Location',
  description: 'Discover nearby attractions near Palisade Head and Lake Superior.'
};

export default function LocationPage() {
  return (
    <Section className="pt-28 space-y-8">
      <div>
        <h1 className="text-4xl">Location & Nearby Adventures</h1>
        <p className="mt-2 text-muted-foreground">Use the cabin as your basecamp for North Shore exploring.</p>
      </div>
      <div className="overflow-hidden rounded-2xl border border-border">
        <iframe
          title="Map to Silver Bay"
          src="https://maps.google.com/maps?q=Silver%20Bay%20MN&t=&z=10&ie=UTF8&iwloc=&output=embed"
          className="h-[420px] w-full"
          loading="lazy"
        />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Card><CardContent className="p-6"><h2 className="mb-3 text-2xl">Nearby Attractions</h2><ul className="list-disc space-y-2 pl-5 text-muted-foreground">{attractions.map((item) => <li key={item}>{item}</li>)}</ul></CardContent></Card>
        <Card><CardContent className="p-6"><h2 className="mb-3 text-2xl">Driving & Access</h2><p className="text-muted-foreground">The cabin is about 80 minutes from Duluth. Roads are maintained year-round; AWD recommended in winter. Check-in begins at 4:00 PM and check-out is 10:00 AM.</p></CardContent></Card>
      </div>
    </Section>
  );
}
