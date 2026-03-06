import Link from "next/link";
import Image from "next/image";

const COMBO_IMAGE =
  "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80";
const NEW_COLLECTION_IMAGE =
  "https://images.unsplash.com/photo-1558769132-cb1aea3c8f5e?w=800&q=80";

export function CollectionBlock() {
  return (
    <section className="container mx-auto px-4 py-12 md:py-16">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        <Link
          href="/products"
          className="group relative block overflow-hidden bg-neutral-200"
        >
          <div className="aspect-[4/3] relative md:aspect-[3/2]">
            <Image
              src={COMBO_IMAGE}
              alt="Latest combo packs"
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-black/30 transition group-hover:bg-black/20" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h3 className="text-xl font-bold md:text-2xl">
                Latest Combo Packs
              </h3>
              <p className="mt-1 text-sm text-white/90">
                Save more when you bundle
              </p>
              <span className="mt-3 inline-block text-sm font-semibold underline underline-offset-4">
                Shop now
              </span>
            </div>
          </div>
        </Link>

        <Link
          href="/products"
          className="group relative block overflow-hidden bg-neutral-200"
        >
          <div className="aspect-[4/3] relative md:aspect-[3/2]">
            <Image
              src={NEW_COLLECTION_IMAGE}
              alt="New collection"
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-black/30 transition group-hover:bg-black/20" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h3 className="text-xl font-bold md:text-2xl">
                New Collection by NYFIO
              </h3>
              <p className="mt-1 text-sm text-white/90">
                Fresh styles, just dropped
              </p>
              <span className="mt-3 inline-block text-sm font-semibold underline underline-offset-4">
                Explore
              </span>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
