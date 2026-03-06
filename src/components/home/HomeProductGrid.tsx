import Link from "next/link";
import type { Product } from "@/types/product";
import { ProductCard } from "@/features/products/ProductCard";

interface HomeProductGridProps {
  products: Product[];
}

export function HomeProductGrid({ products }: HomeProductGridProps) {
  if (!products.length) return null;

  return (
    <section className="container mx-auto px-4 py-12 sm:py-16" aria-label="Shop all products">
      <div className="mb-8 flex items-end justify-between gap-4">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Shop all
        </h2>
        <Link
          href="/products"
          className="text-sm font-medium text-muted-foreground underline-offset-4 hover:underline"
        >
          View all
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
