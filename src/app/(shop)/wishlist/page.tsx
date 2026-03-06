"use client";

import Link from "next/link";
import Image from "next/image";
import { useWishlistStore } from "@/store/wishlist-store";
import { useCartStore } from "@/store/cart-store";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/utils/format";

export default function WishlistPage() {
  const { items, removeItem, clearWishlist } = useWishlistStore();
  const addItem = useCartStore((s) => s.addItem);

  if (items.length === 0) {
    return (
      <section className="container mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold mb-6">Wishlist</h1>
        <div className="text-center py-12">
          <svg
            className="mx-auto h-16 w-16 text-muted-foreground mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
          <p className="text-lg text-muted-foreground mb-4">Your wishlist is empty</p>
          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Browse Products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Wishlist</h1>
          <p className="text-sm text-muted-foreground">
            {items.length} {items.length === 1 ? "item" : "items"}
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={clearWishlist}
          className="text-destructive hover:text-destructive"
        >
          Clear all
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((product) => (
          <article key={product.id} className="group relative rounded-lg border bg-card overflow-hidden">
            <Link href={`/products/${product.id}`} className="block aspect-square relative bg-muted">
              {product.imageUrl ? (
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              ) : (
                <span className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                  No image
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => removeItem(product.id)}
              className="absolute top-2 right-2 z-10 rounded-full bg-background/80 p-2 backdrop-blur-sm hover:bg-background"
              aria-label="Remove from wishlist"
            >
              <svg
                className="h-5 w-5 fill-primary text-primary"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>
            <div className="p-4 space-y-2">
              <Link href={`/products/${product.id}`}>
                <h2 className="font-semibold hover:underline">{product.name}</h2>
              </Link>
              <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
              <p className="font-medium">{formatPrice(product.price)}</p>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  className="flex-1"
                  onClick={() => addItem({ productId: product.id, quantity: 1, product })}
                >
                  Add to cart
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => removeItem(product.id)}
                  className="px-3"
                  aria-label="Remove"
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
