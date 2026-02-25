import { Star } from "lucide-react";
import { testimonials } from "@/content/site";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function TestimonialsGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {testimonials.map((review) => (
        <Card key={review.author}>
          <CardHeader>
            <div className="flex gap-1">{Array.from({ length: 5 }).map((_, idx) => <Star key={idx} className="h-4 w-4 fill-amber-400 text-amber-400" />)}</div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm">“{review.quote}”</p>
            <p className="text-sm text-muted-foreground">{review.author} · {review.date}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
