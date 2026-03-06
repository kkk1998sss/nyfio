import Link from "next/link";
import type { Product } from "@/types/product";
import { ProductImage } from "./ProductImage";
import { formatPrice } from "@/utils/format";

interface ProductBentoProps {
  products: Product[];
}

export function ProductBento({ products }: ProductBentoProps) {
  const [lead, ...rest] = products;
  const gridItems = rest.slice(0, 4);

  if (!lead && gridItems.length === 0) return null;

  return (
    <section className="container mx-auto px-4 py-12 sm:py-16" id="new" aria-label="New arrivals">
      <h2 className="mb-8 text-2xl font-bold tracking-tight sm:text-3xl">
        New arrivals
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 sm:grid-rows-3 lg:grid-cols-4 lg:grid-rows-2">
        {lead && (
          <Link
            href={`/products/${lead.id}`}
            className="group relative block h-full min-h-[280px] overflow-hidden rounded-2xl bg-muted sm:col-span-2 lg:row-span-2"
          >
            <div className="relative h-full min-h-[280px] w-full sm:min-h-0">
              <ProductImage
                product={lead}
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <p className="text-xs font-medium uppercase tracking-wider text-amber-400">New</p>
                <h3 className="mt-1 text-xl font-bold">{lead.name}</h3>
                <p className="mt-1 font-medium">{formatPrice(lead.price)}</p>
              </div>
            </div>
          </Link>
        )}

        {gridItems.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="group relative overflow-hidden rounded-2xl bg-muted"
          >
            <div className="aspect-square relative">
              <ProductImage
                product={product}
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition opacity group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white opacity-0 transition opacity group-hover:opacity-100">
                <h3 className="font-semibold">{product.name}</h3>
                <p className="text-sm">{formatPrice(product.price)}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
