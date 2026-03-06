import { Suspense } from "react";
import { productsData } from "@/lib/data/products";
import { ProductsPageContent } from "@/features/products/ProductsPageContent";
import { ProductCardSkeleton } from "@/features/products/ProductCardSkeleton";
import { dummyProducts, getDummyFilterOptions } from "@/data/dummy-products";

export const metadata = {
  title: "Products | NYFIO",
  description: "Browse all products. Filter by category, color, pattern, size and price.",
};

const SKELETON_COUNT = 6;

function ProductsPageLoader() {
  return (
    <div className="container mx-auto px-4 py-4 sm:py-6">
      <div className="mb-4 hidden flex-col gap-4 sm:mb-6 sm:flex sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="h-8 w-48 rounded bg-muted animate-pulse" />
          <div className="h-4 w-24 rounded bg-muted/80 animate-pulse" />
        </div>
        <div className="h-10 w-32 rounded border border-border bg-muted/50 animate-pulse" />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: SKELETON_COUNT }, (_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

export default async function ProductsPage() {
  const [dbProducts, dbFilterOptions] = await Promise.all([
    productsData.getAll(),
    productsData.getFilterOptions(),
  ]);

  const products = dbProducts.length > 0 ? dbProducts : dummyProducts;
  const filterOptions =
    dbProducts.length > 0 ? dbFilterOptions : getDummyFilterOptions();

  return (
    <Suspense fallback={<ProductsPageLoader />}>
      <ProductsPageContent
        products={products}
        filterOptions={filterOptions}
      />
    </Suspense>
  );
}
