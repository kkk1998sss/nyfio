"use client";

import Link from "next/link";
import type { Product } from "@/types/product";
import { ProductImage } from "./ProductImage";
import { formatPrice } from "@/utils/format";

interface ProductStripProps {
  products: Product[];
  title?: string;
}

export function ProductStrip({ products, title = "Browse more" }: ProductStripProps) {
  if (!products.length) return null;

  return (
    <section className="border-y bg-muted/30 py-12 sm:py-16" aria-label={title}>
      <div className="container mx-auto px-4">
        <h2 className="mb-6 text-2xl font-bold tracking-tight sm:text-3xl">
          {title}
        </h2>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group flex min-w-[180px] max-w-[200px] flex-shrink-0 flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition hover:shadow-md sm:min-w-[220px] sm:max-w-[240px]"
            >
              <div className="aspect-square relative bg-muted">
                <ProductImage
                  product={product}
                  className="object-cover transition duration-300 group-hover:scale-105"
                  sizes="200px"
                />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-semibold line-clamp-2 group-hover:text-primary">
                  {product.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  {formatPrice(product.price)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
