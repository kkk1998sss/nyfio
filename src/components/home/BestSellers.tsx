import Link from "next/link";
import type { Product } from "@/types/product";
import { ProductCard } from "@/features/products/ProductCard";

interface BestSellersProps {
  products: Product[];
}

export function BestSellers({ products }: BestSellersProps) {
  if (!products.length) return null;

  return (
    <section className="container mx-auto px-4 py-12 md:py-16" aria-label="Best sellers">
      <div className="mb-8 flex items-end justify-between gap-4">
        <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          NYFIO Best Sellers
        </h2>
        <Link
          href="/products"
          className="text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          View all
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
        {products.slice(0, 8).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
