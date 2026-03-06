import Link from "next/link";
import Image from "next/image";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80";

export function HeroBanner() {
  return (
    <section className="relative w-full bg-neutral-100">
      <div className="relative aspect-[16/9] w-full min-h-[320px] sm:aspect-[21/9] sm:min-h-[380px] md:min-h-[420px]">
        <Image
          src={HERO_IMAGE}
          alt="Trending fashion collection"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Trending Fashion by NYFIO
          </h1>
          <p className="mt-3 text-base sm:text-lg text-white/90">
            Discover our best sellers and new arrivals
          </p>
          <Link
            href="/products"
            className="mt-6 inline-block bg-[var(--accent)] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-dark)]"
          >
            Shop the collection
          </Link>
        </div>
      </div>
    </section>
  );
}
