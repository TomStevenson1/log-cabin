import { Check } from "lucide-react";

export function AmenitiesList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li className="flex items-center gap-2 text-sm" key={item}>
          <Check className="h-4 w-4 text-primary" />
          {item}
        </li>
      ))}
    </ul>
  );
}
