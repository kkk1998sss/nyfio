"use client";

import { useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const DEFAULT_SIZES = ["S", "M", "L", "XL", "XXL"];
const DEFAULT_COLORS = ["Black", "White", "Navy", "Grey", "Red", "Blue", "Beige"];
const DEFAULT_PATTERNS = ["Solid", "Printed", "Striped", "Checked"];

export type FilterOptions = {
  categories: string[];
  colors: string[];
  patterns: string[];
  sizes: string[];
  priceRange: { min: number; max: number };
};

type ProductFiltersProps = {
  options: FilterOptions;
};

function getArrayParam(searchParams: URLSearchParams, key: string): string[] {
  const v = searchParams.get(key);
  if (!v) return [];
  return v.split(",").filter(Boolean);
}

function setArrayParam(params: URLSearchParams, key: string, values: string[]) {
  if (values.length) params.set(key, values.join(","));
  else params.delete(key);
}

export function ProductFilters({ options }: ProductFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const categories = options.categories.length ? options.categories : ["Underwear", "Tops", "Bottoms"];
  const colors = options.colors.length ? options.colors : DEFAULT_COLORS;
  const patterns = options.patterns.length ? options.patterns : DEFAULT_PATTERNS;
  const sizes = options.sizes.length ? options.sizes : DEFAULT_SIZES;

  const selectedCategory = getArrayParam(searchParams, "category");
  const selectedColor = getArrayParam(searchParams, "color");
  const selectedPattern = getArrayParam(searchParams, "pattern");
  const selectedSize = getArrayParam(searchParams, "size");

  const updateFilters = useCallback(
    (updates: { category?: string[]; color?: string[]; pattern?: string[]; size?: string[] }) => {
      const next = new URLSearchParams(searchParams.toString());
      if (updates.category !== undefined) setArrayParam(next, "category", updates.category);
      if (updates.color !== undefined) setArrayParam(next, "color", updates.color);
      if (updates.pattern !== undefined) setArrayParam(next, "pattern", updates.pattern);
      if (updates.size !== undefined) setArrayParam(next, "size", updates.size);
      router.push(`/products?${next.toString()}`, { scroll: false });
    },
    [router, searchParams]
  );

  const toggle = (key: "category" | "color" | "pattern" | "size", value: string, current: string[]) => {
    const next = current.includes(value) ? current.filter((x) => x !== value) : [...current, value];
    updateFilters({ [key]: next });
  };

  const clearAll = () => router.push("/products", { scroll: false });

  const hasActiveFilters =
    selectedCategory.length > 0 ||
    selectedColor.length > 0 ||
    selectedPattern.length > 0 ||
    selectedSize.length > 0;

  return (
    <div className="space-y-6">
      {/* Left sidebar: Category, Color, Pattern, Size */}
      <div className="space-y-6 border-b border-border pb-6">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-foreground">Filters</h3>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="text-sm text-muted-foreground hover:text-foreground underline"
            >
              Clear all
            </button>
          )}
        </div>

        {/* Category */}
        <div>
          <h4 className="mb-2 text-sm font-medium text-foreground">Category</h4>
          <ul className="space-y-1.5">
            {categories.map((c) => (
              <li key={c}>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedCategory.includes(c)}
                    onChange={() => toggle("category", c, selectedCategory)}
                    className="h-4 w-4 rounded border-border"
                  />
                  <span className="text-sm text-muted-foreground capitalize">{c}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        {/* Color */}
        <div>
          <h4 className="mb-2 text-sm font-medium text-foreground">Color</h4>
          <ul className="space-y-1.5">
            {colors.map((c) => (
              <li key={c}>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedColor.includes(c)}
                    onChange={() => toggle("color", c, selectedColor)}
                    className="h-4 w-4 rounded border-border"
                  />
                  <span className="text-sm text-muted-foreground capitalize">{c}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        {/* Pattern */}
        <div>
          <h4 className="mb-2 text-sm font-medium text-foreground">Pattern</h4>
          <ul className="space-y-1.5">
            {patterns.map((p) => (
              <li key={p}>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedPattern.includes(p)}
                    onChange={() => toggle("pattern", p, selectedPattern)}
                    className="h-4 w-4 rounded border-border"
                  />
                  <span className="text-sm text-muted-foreground capitalize">{p}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        {/* Size */}
        <div>
          <h4 className="mb-2 text-sm font-medium text-foreground">Size</h4>
          <ul className="flex flex-wrap gap-2">
            {sizes.map((s) => (
              <li key={s}>
                <button
                  type="button"
                  onClick={() => toggle("size", s, selectedSize)}
                  className={`rounded border px-3 py-1.5 text-sm transition ${
                    selectedSize.includes(s)
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-foreground/30"
                  }`}
                >
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

    </div>
  );
}
