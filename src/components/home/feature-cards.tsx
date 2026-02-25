import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { valueProps } from '@/content/site';

export function FeatureCards() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {valueProps.map((prop) => (
        <Card key={prop.title}>
          <CardHeader>
            <CardTitle>{prop.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{prop.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
