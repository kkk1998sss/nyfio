"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Product } from "@/types/product";
import { ProductFilters, type FilterOptions } from "./ProductFilters";
import { PriceFilter } from "./PriceFilter";
import { ProductCard } from "./ProductCard";
import { ProductCardSkeleton } from "./ProductCardSkeleton";
import { QuickView } from "./QuickView";

const SEARCH_SKELETON_COUNT = 6;

function FilterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
    </svg>
  );
}

export type PriceSort = "price-asc" | "price-desc" | "";

type ProductsPageContentProps = {
  products: Product[];
  filterOptions: FilterOptions;
};

function getArrayParam(searchParams: URLSearchParams, key: string): string[] {
  const v = searchParams.get(key);
  if (!v) return [];
  return v.split(",").filter(Boolean);
}

function filterProducts(
  products: Product[],
  params: URLSearchParams
): Product[] {
  const category = getArrayParam(params, "category");
  const color = getArrayParam(params, "color");
  const pattern = getArrayParam(params, "pattern");
  const size = getArrayParam(params, "size");
  const minPrice = params.get("minPrice") ? Number(params.get("minPrice")) : null;
  const maxPrice = params.get("maxPrice") ? Number(params.get("maxPrice")) : null;
  const q = (params.get("q") ?? "").trim().toLowerCase();

  return products.filter((p) => {
    if (q) {
      const name = (p.name ?? "").toLowerCase();
      const desc = (p.description ?? "").toLowerCase();
      const cat = (p.category ?? "").toLowerCase();
      const col = (p.color ?? "").toLowerCase();
      const pat = (p.pattern ?? "").toLowerCase();
      const sz = (p.size ?? "").toLowerCase();
      const match =
        name.includes(q) ||
        desc.includes(q) ||
        cat.includes(q) ||
        col.includes(q) ||
        pat.includes(q) ||
        sz.includes(q);
      if (!match) return false;
    }
    if (category.length) {
      const c = (p.category ?? "").toLowerCase();
      if (!category.some((x) => x.toLowerCase() === c)) return false;
    }
    if (color.length) {
      const col = (p.color ?? "").toLowerCase();
      if (!color.some((x) => x.toLowerCase() === col)) return false;
    }
    if (pattern.length) {
      const pat = (p.pattern ?? "").toLowerCase();
      if (!pattern.some((x) => x.toLowerCase() === pat)) return false;
    }
    if (size.length) {
      const sz = (p.size ?? "").toLowerCase();
      if (!size.some((x) => x.toLowerCase() === sz)) return false;
    }
    if (minPrice != null && !Number.isNaN(minPrice) && p.price < minPrice) return false;
    if (maxPrice != null && !Number.isNaN(maxPrice) && p.price > maxPrice) return false;
    return true;
  });
}

function sortProducts(products: Product[], sort: PriceSort): Product[] {
  if (sort === "price-asc") return [...products].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") return [...products].sort((a, b) => b.price - a.price);
  return products;
}

export function ProductsPageContent({ products, filterOptions }: ProductsPageContentProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sort = (searchParams.get("sort") as PriceSort) || "";
  const searchQuery = searchParams.get("q") ?? "";
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setIsSearching(false);
      return;
    }
    setIsSearching(true);
    const t = setTimeout(() => setIsSearching(false), 400);
    return () => clearTimeout(t);
  }, [searchQuery]);

  const filtered = useMemo(
    () => filterProducts(products, searchParams),
    [products, searchParams]
  );
  const sorted = useMemo(
    () => sortProducts(filtered, sort),
    [filtered, sort]
  );

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const next = new URLSearchParams(searchParams.toString());
    const value = e.target.value as PriceSort;
    if (value) next.set("sort", value);
    else next.delete("sort");
    router.push(`/products?${next.toString()}`, { scroll: false });
  };

  return (
    <div className="container mx-auto px-4 py-4 sm:py-6">
      {/* Desktop: Product category details + sort (hidden on mobile; small bar used instead) */}
      <div className="mb-4 hidden flex-col gap-4 sm:mb-6 sm:flex sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {searchQuery ? `Search: "${searchQuery}"` : "All Products"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? "product" : "products"}
            {searchQuery && " found"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="price-sort" className="text-sm font-medium text-foreground whitespace-nowrap">
            Sort by price
          </label>
          <select
            id="price-sort"
            value={sort}
            onChange={handleSortChange}
            className="rounded border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Default</option>
            <option value="price-asc">Low to High</option>
            <option value="price-desc">High to Low</option>
          </select>
        </div>
      </div>

      {/* Mobile: small Filter / Sort / All products bar */}
      <div className="mb-3 flex lg:hidden items-center gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setMobileFiltersOpen((o) => !o)}
          className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
            mobileFiltersOpen ? "border-primary bg-primary/10 text-primary" : "border-border bg-muted/50 text-foreground"
          }`}
        >
          <FilterIcon className="h-3.5 w-3.5" />
          Filter
        </button>
        <select
          value={sort}
          onChange={handleSortChange}
          className="h-8 shrink-0 rounded-full border border-border bg-muted/50 px-3 text-xs font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          aria-label="Sort"
        >
          <option value="">Sort</option>
          <option value="price-asc">Price ↑</option>
          <option value="price-desc">Price ↓</option>
        </select>
        <span className="shrink-0 text-xs text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? "product" : "products"}
        </span>
      </div>

      {/* Mobile: expandable filter panel (toggled by Filter button) */}
      {mobileFiltersOpen && (
        <div className="mb-4 rounded-lg border border-border bg-card px-4 py-4 lg:hidden">
          <ProductFilters options={filterOptions} />
          <PriceFilter priceRange={filterOptions.priceRange} />
        </div>
      )}

      <div className="flex gap-8">
        {/* Left: Category, Color, Pattern, Size + Price filter */}
        <aside className="hidden w-56 shrink-0 lg:block space-y-4">
          <ProductFilters options={filterOptions} />
          <PriceFilter priceRange={filterOptions.priceRange} />
        </aside>

        {/* Center: Product grid — 2 per row on mobile, then 2/3 on larger */}
        <main className="min-w-0 flex-1">
          <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {isSearching ? (
              Array.from({ length: SEARCH_SKELETON_COUNT }, (_, i) => (
                <ProductCardSkeleton key={i} />
              ))
            ) : sorted.length === 0 ? (
              <p className="col-span-full py-12 text-center text-muted-foreground">
                No products match your filters. Try adjusting or clear filters.
              </p>
            ) : (
              sorted.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              ))
            )}
          </div>
        </main>
      </div>

      <QuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}