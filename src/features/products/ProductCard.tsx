"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/types/product";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/utils/format";
import { DEFAULT_COLORS, DEFAULT_SIZES, COLOR_HEX } from "@/constants/product-options";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

function getProductColors(product: Product): string[] {
  if (product.colors && product.colors.length > 0) return product.colors;
  if (product.color) return [product.color];
  return DEFAULT_COLORS;
}

function getProductSizes(product: Product): string[] {
  if (product.sizes && product.sizes.length > 0) return product.sizes;
  if (product.size) return [product.size];
  return DEFAULT_SIZES;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);

  const colorOptions = getProductColors(product);
  const sizeOptions = getProductSizes(product);
  const [selectedColor, setSelectedColor] = useState<string>(colorOptions[0] ?? "");
  const [selectedSize, setSelectedSize] = useState<string>(sizeOptions[0] ?? "");
  const [addButtonAnimating, setAddButtonAnimating] = useState(false);

  const primaryImage =
    product.images?.[0] ?? product.imageUrl;

  const hasDiscount =
    product.originalPrice != null &&
    product.originalPrice > product.price &&
    product.originalPrice > 0;
  const discountPercent = hasDiscount
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : 0;

  return (
    <article className="group relative flex flex-col rounded-lg border bg-card overflow-hidden h-full">
      {hasDiscount && (
        <span className="absolute top-1.5 left-1.5 z-10 rounded bg-destructive px-1.5 py-0.5 text-[10px] font-semibold text-destructive-foreground md:top-2 md:left-2 md:px-2 md:py-0.5 md:text-xs">
          {discountPercent}% OFF
        </span>
      )}
      <Link
        href={`/products/${product.id}`}
        className="block aspect-[4/5] md:aspect-square relative bg-muted shrink-0"
      >
        {primaryImage ? (
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center text-muted-foreground text-xs md:text-sm">
            No image
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-2 md:p-4">
        <Link href={`/products/${product.id}`} className="mb-1 md:mb-2">
          <h2 className="text-xs font-medium hover:underline line-clamp-2 md:text-base md:font-semibold">{product.name}</h2>
        </Link>
        <div className="mb-2 md:mb-3 flex flex-wrap items-center gap-1.5 md:gap-2">
          <span className="text-xs font-semibold text-foreground md:text-base">{formatPrice(product.price)}</span>
          {hasDiscount && (
            <span className="text-[10px] md:text-sm text-muted-foreground line-through">
              {formatPrice(product.originalPrice!)}
            </span>
          )}
        </div>

        {/* Color swatches - hidden on mobile */}
        <div className="mb-2 hidden flex-wrap justify-center items-center gap-2 min-h-[1.5rem] md:flex">
          {colorOptions.map((c) => {
            const hex = COLOR_HEX[c] ?? "#9ca3af";
            const isGradient = hex.startsWith("linear-gradient");
            const isSelected = selectedColor === c;
            return (
              <button
                key={c}
                type="button"
                suppressHydrationWarning
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedColor(c);
                }}
                className={`rounded-full w-5 h-5 shrink-0 border-2 transition ${
                  isSelected ? "border-primary scale-110" : "border-border hover:border-foreground/40"
                }`}
                style={{
                  background: isGradient ? hex : hex,
                  boxShadow: !isGradient && hex === "#f5f5f5" ? "inset 0 0 0 1px rgba(0,0,0,0.1)" : undefined,
                }}
                title={c}
                aria-label={c}
              />
            );
          })}
        </div>

        {/* Size options - hidden on mobile */}
        <div className="mb-4 hidden flex-wrap justify-center items-center gap-2 min-h-8 md:flex">
          {sizeOptions.map((s) => (
            <button
              key={s}
              type="button"
              suppressHydrationWarning
              onClick={(e) => {
                e.preventDefault();
                setSelectedSize(s);
              }}
              className={`rounded border px-2.5 py-1 text-xs font-medium transition ${
                selectedSize === s
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-background text-muted-foreground hover:border-foreground/30"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-1.5 md:gap-2">
          <button
            type="button"
            suppressHydrationWarning
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleItem(product);
            }}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground transition-colors md:h-8 md:w-8"
            aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
          >
            <svg
              className={`h-5 w-5 transition-colors md:h-4 md:w-4 ${
                inWishlist
                  ? "fill-accent text-accent"
                  : "fill-none text-muted-foreground hover:text-accent"
              }`}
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
          </button>
          <Button
            size="sm"
            className={`min-w-0 flex-1 gap-1 md:gap-2 justify-center text-xs md:text-sm h-8 transition-transform ${addButtonAnimating ? "animate-add-btn-bump" : ""}`}
            suppressHydrationWarning
            aria-label="Add to cart"
            onClick={(e) => {
              e.preventDefault();
              addItem({
                productId: product.id,
                quantity: 1,
                product,
                color: selectedColor || null,
                size: selectedSize || null,
              });
              setAddButtonAnimating(true);
              setTimeout(() => setAddButtonAnimating(false), 400);
            }}
          >
            <svg className="h-4 w-4 shrink-0 md:h-3.5 md:w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="hidden md:inline">Add to cart</span>
          </Button>
          {onQuickView && (
            <Button
              size="sm"
              variant="outline"
              className="min-w-0 flex-1 gap-1 md:gap-2 justify-center text-xs md:text-sm h-8"
              suppressHydrationWarning
              aria-label="Quick view"
              onClick={(e) => {
                e.preventDefault();
                onQuickView(product);
              }}
            >
              <svg className="h-4 w-4 shrink-0 md:h-3.5 md:w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <span className="hidden md:inline">Quick view</span>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
