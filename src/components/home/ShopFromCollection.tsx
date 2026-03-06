import Link from "next/link";
import Image from "next/image";

const BANNER_IMAGE =
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=80";

export function ShopFromCollection() {
  return (
    <section className="container mx-auto px-4 py-12 md:py-16">
      <Link
        href="/products"
        className="group relative block overflow-hidden bg-neutral-200"
      >
        <div className="aspect-[3/1] relative min-h-[200px] w-full md:min-h-[280px]">
          <Image
            src={BANNER_IMAGE}
            alt="Shop from amazing collection"
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 1200px"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
            <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">
              Shop from Amazing Collection
            </h2>
            <p className="mt-2 text-sm text-white/90 sm:text-base">
              Curated picks for every style
            </p>
            <span className="mt-4 inline-block bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-dark)]">
              Shop now
            </span>
          </div>
        </div>
      </Link>
    </section>
  );
}
