import { Star } from "lucide-react";
import type { Review } from "@/data/company-info";
import { brand } from "@/lib/brand";

export function ReviewList({ reviews }: { reviews: Review[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {reviews.map((r) => (
        <li key={`${r.name}-${r.date}`} className="rounded-xl border border-stone-200 bg-white p-5 text-left">
          <div className="flex gap-0.5" role="img" aria-label={`${r.rating}/5`}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Star
                key={n}
                className="h-4 w-4"
                style={{ color: brand.gold }}
                fill={n <= r.rating ? "currentColor" : "none"}
                aria-hidden
              />
            ))}
          </div>
          <p className="mt-3 whitespace-pre-line text-stone-700">{r.text}</p>
          <p className="mt-3 text-sm font-medium text-stone-500">
            {r.name}, {r.country} · {r.date}
          </p>
        </li>
      ))}
    </ul>
  );
}
