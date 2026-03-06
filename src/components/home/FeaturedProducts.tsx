import Link from "next/link";
import type { Product } from "@/types/product";
import { ProductImage } from "./ProductImage";
import { formatPrice } from "@/utils/format";

interface FeaturedProductsProps {
  products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  const [first, second, third] = products;

  if (!first) return null;

  return (
    <section className="container mx-auto px-4 py-12 sm:py-16" aria-label="Featured products">
      <div className="mb-8 flex items-end justify-between gap-4">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Featured
        </h2>
        <Link
          href="/products"
          className="text-sm font-medium text-muted-foreground underline-offset-4 hover:underline"
        >
          View all
        </Link>
      </div>

      <div className="grid gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-6">
        {/* Large featured card */}
        <Link
          href={`/products/${first.id}`}
          className="group relative block overflow-hidden rounded-2xl bg-muted lg:col-span-8"
        >
          <div className="aspect-[16/10] sm:aspect-[2/1] lg:aspect-[3/2] relative">
            <ProductImage
              product={first}
              className="object-cover transition duration-500 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 66vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <p className="text-sm font-medium text-amber-400">Spotlight</p>
              <h3 className="mt-1 text-xl font-bold sm:text-2xl">{first.name}</h3>
              <p className="mt-2 text-lg font-semibold">{formatPrice(first.price)}</p>
            </div>
          </div>
        </Link>

        {/* Two smaller cards stacked on the right (desktop) */}
        <div className="flex flex-col gap-4 sm:flex-row lg:col-span-4 lg:flex-col">
          {second && (
            <Link
              href={`/products/${second.id}`}
              className="group relative flex-1 overflow-hidden rounded-2xl bg-muted"
            >
              <div className="aspect-[2/1] sm:aspect-square lg:aspect-[4/3] relative">
                <ProductImage
                  product={second}
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="font-semibold">{second.name}</h3>
                  <p className="text-sm font-medium">{formatPrice(second.price)}</p>
                </div>
              </div>
            </Link>
          )}
          {third && (
            <Link
              href={`/products/${third.id}`}
              className="group relative flex-1 overflow-hidden rounded-2xl bg-muted"
            >
              <div className="aspect-[2/1] sm:aspect-square lg:aspect-[4/3] relative">
                <ProductImage
                  product={third}
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="font-semibold">{third.name}</h3>
                  <p className="text-sm font-medium">{formatPrice(third.price)}</p>
                </div>
              </div>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
