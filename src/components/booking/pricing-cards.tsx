import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const pricing = [
  { tier: "Weeknight", rate: "$285", notes: "Sun–Thu · 2 night minimum" },
  { tier: "Weekend", rate: "$365", notes: "Fri–Sat · 2 night minimum" },
  { tier: "Weekly", rate: "$1,920", notes: "Best value for longer stays" }
];

export function PricingCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {pricing.map((item) => (
        <Card key={item.tier}>
          <CardHeader>
            <CardTitle className="text-xl">{item.tier}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-serif text-3xl text-primary">{item.rate}</p>
            <p className="mt-2 text-sm text-muted-foreground">{item.notes}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
