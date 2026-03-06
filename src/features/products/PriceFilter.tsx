"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { formatPrice } from "@/utils/format";

type PriceFilterProps = {
  priceRange: { min: number; max: number };
};

export function PriceFilter({ priceRange }: PriceFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const minParam = searchParams.get("minPrice");
  const maxParam = searchParams.get("maxPrice");
  const minPrice = minParam ? Number(minParam) : null;
  const maxPrice = maxParam ? Number(maxParam) : null;

  const currentMin =
    minPrice != null && !Number.isNaN(minPrice)
      ? Math.max(priceRange.min, Math.min(minPrice, maxPrice != null && !Number.isNaN(maxPrice) ? maxPrice : priceRange.max))
      : priceRange.min;
  const currentMax =
    maxPrice != null && !Number.isNaN(maxPrice)
      ? Math.min(priceRange.max, Math.max(maxPrice, currentMin))
      : priceRange.max;

  const updatePrice = (key: "minPrice" | "maxPrice", value: number) => {
    const next = new URLSearchParams(searchParams.toString());
    const num = Math.round(value);
    if (key === "minPrice") {
      if (num <= priceRange.min) next.delete("minPrice");
      else next.set("minPrice", String(num));
    } else {
      if (num >= priceRange.max) next.delete("maxPrice");
      else next.set("maxPrice", String(num));
    }
    router.push(`/products?${next.toString()}`, { scroll: false });
  };

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h4 className="mb-3 text-sm font-semibold text-foreground">Price</h4>
      <div className="flex flex-col gap-3">
        <div>
          <input
            type="range"
            min={priceRange.min}
            max={currentMax}
            step={50}
            value={currentMin}
            onChange={(e) => updatePrice("minPrice", Number(e.target.value))}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-muted accent-primary"
            aria-label="Minimum price"
          />
          <p className="text-xs text-muted-foreground mt-0.5">{formatPrice(currentMin)}</p>
        </div>
        <div>
          <input
            type="range"
            min={currentMin}
            max={priceRange.max}
            step={50}
            value={currentMax}
            onChange={(e) => updatePrice("maxPrice", Number(e.target.value))}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-muted accent-primary"
            aria-label="Maximum price"
          />
          <p className="text-xs text-muted-foreground mt-0.5">{formatPrice(currentMax)}</p>
        </div>
      </div>
    </div>
  );
}
