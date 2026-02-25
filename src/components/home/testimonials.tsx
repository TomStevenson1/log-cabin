import { Star } from 'lucide-react';
import { testimonials } from '@/content/site';
import { Card, CardContent } from '@/components/ui/card';

export function TestimonialGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {testimonials.map((review) => (
        <Card key={review.name}>
          <CardContent className="space-y-3 p-6">
            <div className="flex gap-1 text-primary">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
            <p className="text-sm text-muted-foreground">“{review.quote}”</p>
            <p className="text-sm font-medium">{review.name} · {review.date}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
