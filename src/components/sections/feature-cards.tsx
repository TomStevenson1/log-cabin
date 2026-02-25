import { Flame, Trees, Waves, Wifi } from "lucide-react";
import { features } from "@/content/site";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const iconMap = { Flame, Waves, Trees, Wifi };

export function FeatureCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {features.map((feature) => {
        const Icon = iconMap[feature.icon as keyof typeof iconMap];
        return (
          <Card key={feature.title} className="bg-[#fbf6ef]">
            <CardHeader>
              <Icon className="h-6 w-6 text-primary" />
              <CardTitle className="text-xl">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{feature.description}</CardContent>
          </Card>
        );
      })}
    </div>
  );
}
