import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const tiers = [
  { title: 'Weeknight', price: '$325', detail: 'Sun–Thu · 2-night minimum' },
  { title: 'Weekend', price: '$425', detail: 'Fri–Sat · 2-night minimum' },
  { title: 'Weekly', price: '$2,150', detail: '7 nights · best value' }
];

export function PricingCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {tiers.map((tier) => (
        <Card key={tier.title}>
          <CardHeader>
            <CardTitle>{tier.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-serif">{tier.price}</p>
            <p className="mt-2 text-sm text-muted-foreground">{tier.detail}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
