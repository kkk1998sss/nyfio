"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Product } from "@/types/product";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/utils/format";
import { DEFAULT_COLORS, DEFAULT_SIZES, COLOR_HEX } from "@/constants/product-options";

const SWIPE_THRESHOLD = 50;
const DRAG_CLOSE_THRESHOLD = 60;
/** On mobile: sheet can expand to 80vh; drag up by 20% of viewport to “go to details” */
const MOBILE_OPEN_HEIGHT_VH = 90;
const DRAG_COMMIT_PX = 10; // movement (px) before treating as sheet drag so taps still work

function IconCart({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}
function IconArrowRight({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}
function IconChevronLeft({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}
function IconChevronRight({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}
function IconHeart({ className, filled }: { className?: string; filled?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

type QuickViewProps = {
  product: Product | null;
  onClose: () => void;
};

function getProductImages(product: Product): string[] {
  if (product.images && product.images.length >= 2) return product.images;
  const list: string[] = [];
  if (product.imageUrl) list.push(product.imageUrl);
  if (product.imageUrl2) list.push(product.imageUrl2);
  if (list.length >= 2) return list;
  if (product.imageUrl) return [product.imageUrl, product.imageUrl];
  return [];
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

export function QuickView({ product, onClose }: QuickViewProps) {
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [dragOffsetY, setDragOffsetY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const wishlistItems = useWishlistStore((s) => s.items);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const router = useRouter();
  const inWishlist = product ? wishlistItems.some((p) => p.id === product.id) : false;
  const touchStartX = useRef(0);
  const barDragStartY = useRef(0);
  const barDragStartX = useRef(0);
  const barDragStartHeightPx = useRef(0);
  const touchStartedOnImageRef = useRef(false);
  const dragCommittedRef = useRef(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  /** When set, sheet stays at this height (px); null = default 60vh. Lets sheet stick where user releases. */
  const [sheetHeightPx, setSheetHeightPx] = useState<number | null>(null);

  useEffect(() => {
    if (product) {
      const colors = getProductColors(product);
      const sizes = getProductSizes(product);
      setSelectedColor(colors[0] ?? "");
      setSelectedSize(sizes[0] ?? "");
      setSelectedImageIndex(0);
      setDragOffsetY(0);
      setSheetHeightPx(null);
      if (sheetRef.current) {
        sheetRef.current.style.transform = "";
        sheetRef.current.style.transition = "";
        sheetRef.current.style.height = "";
        sheetRef.current.style.maxHeight = "";
      }
    }
  }, [product]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (!product) return;
      const imgs = getProductImages(product);
      if (imgs.length <= 1) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setSelectedImageIndex((i) => (i <= 0 ? imgs.length - 1 : i - 1));
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setSelectedImageIndex((i) => (i >= imgs.length - 1 ? 0 : i + 1));
      }
    };
    if (product) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKey);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [product, onClose]);

  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet || !product) return;
    const onMove = (e: TouchEvent) => {
      if (dragCommittedRef.current) e.preventDefault();
    };
    sheet.addEventListener("touchmove", onMove, { passive: false });
    return () => sheet.removeEventListener("touchmove", onMove);
  }, [product]);

  if (!product) return null;

  const images = getProductImages(product);
  const displayImages = images.length >= 1 ? images : [product.imageUrl].filter(Boolean) as string[];
  const mainImage = displayImages[selectedImageIndex] ?? product.imageUrl;
  const colorOptions = getProductColors(product);
  const sizeOptions = getProductSizes(product);
  const hasDiscount =
    product.originalPrice != null &&
    product.originalPrice > product.price &&
    product.originalPrice > 0;

  const imageCount = displayImages.length;
  const goToPrevImage = () => {
    setSelectedImageIndex((i) => (i <= 0 ? imageCount - 1 : i - 1));
  };
  const goToNextImage = () => {
    setSelectedImageIndex((i) => (i >= imageCount - 1 ? 0 : i + 1));
  };

  const handleImageTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleImageTouchEnd = (e: React.TouchEvent) => {
    if (imageCount <= 1) return;
    const endX = e.changedTouches[0].clientX;
    const delta = endX - touchStartX.current;
    if (delta > SWIPE_THRESHOLD) goToPrevImage();
    else if (delta < -SWIPE_THRESHOLD) goToNextImage();
  };

  const handleBarTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    barDragStartY.current = t.clientY;
    barDragStartX.current = t.clientX;
    const defaultHeightPx = typeof window !== "undefined" ? window.innerHeight * 0.6 : 400;
    barDragStartHeightPx.current = sheetHeightPx ?? defaultHeightPx;
    touchStartedOnImageRef.current = (e.target as HTMLElement).closest?.("[data-quickview-image-area]") != null;
    dragCommittedRef.current = false;
  };
  const handleBarTouchMove = (e: React.TouchEvent) => {
    const el = sheetRef.current;
    if (!el) return;
    const t = e.touches[0];
    const currentY = t.clientY;
    const currentX = t.clientX;
    const deltaY = currentY - barDragStartY.current;
    const deltaX = currentX - barDragStartX.current;
    if (!dragCommittedRef.current) {
      if (Math.abs(deltaY) < DRAG_COMMIT_PX && Math.abs(deltaX) < DRAG_COMMIT_PX) return;
      dragCommittedRef.current = true;
      setIsDragging(true);
    }
    if (touchStartedOnImageRef.current && Math.abs(deltaX) > Math.abs(deltaY)) return;
    e.preventDefault();
    el.style.transition = "none";
    if (deltaY >= 0) {
      el.style.height = `${barDragStartHeightPx.current}px`;
      el.style.maxHeight = "";
      el.style.transform = `translateY(${deltaY}px)`;
    } else {
      const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
      const minHeightPx = window.innerHeight * 0.6;
      const maxHeightPx = isMobile
        ? window.innerHeight * (MOBILE_OPEN_HEIGHT_VH / 100)
        : window.innerHeight * 0.95;
      const newHeightPx = Math.min(
        maxHeightPx,
        Math.max(minHeightPx, barDragStartHeightPx.current - deltaY)
      );
      el.style.height = `${newHeightPx}px`;
      el.style.maxHeight = `${maxHeightPx}px`;
      el.style.transform = "translateY(0)";
    }
  };
  const handleBarTouchEnd = (e: React.TouchEvent) => {
    const wasDragging = dragCommittedRef.current;
    setIsDragging(false);
    dragCommittedRef.current = false;
    if (!wasDragging) return;
    const endY = e.changedTouches[0].clientY;
    const deltaY = endY - barDragStartY.current;
    const el = sheetRef.current;
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const minHeightPx = window.innerHeight * 0.6;
    const maxHeightPx = isMobile
      ? window.innerHeight * (MOBILE_OPEN_HEIGHT_VH / 100)
      : window.innerHeight * 0.95;
    const detailsThresholdPx = isMobile
      ? window.innerHeight * (MOBILE_OPEN_HEIGHT_VH / 100)
      : minHeightPx + 60;
    const endHeightPx =
      deltaY < 0
        ? Math.min(maxHeightPx, Math.max(minHeightPx, barDragStartHeightPx.current - deltaY))
        : barDragStartHeightPx.current;
    if (deltaY > DRAG_CLOSE_THRESHOLD) {
      onClose();
    } else if (isMobile && endHeightPx >= detailsThresholdPx) {
      onClose();
      router.push(`/products/${product.id}`);
    } else if (!isMobile && deltaY < -60) {
      onClose();
      router.push(`/products/${product.id}`);
    } else if (el) {
      setSheetHeightPx(endHeightPx);
      el.style.transition = "height 0.2s ease-out, transform 0.2s ease-out";
      el.style.height = `${endHeightPx}px`;
      el.style.maxHeight = `${maxHeightPx}px`;
      el.style.transform = "translateY(0)";
      setDragOffsetY(0);
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden
      />
      <div
        ref={sheetRef}
        className="fixed inset-x-0 bottom-0 z-50 flex h-[60vh] max-h-[600px] flex-col overflow-hidden rounded-t-2xl border-t border-border bg-card shadow-2xl animate-in slide-in-from-bottom duration-300 will-change-transform cursor-grab active:cursor-grabbing"
        style={{
          ...(sheetHeightPx != null && {
            height: sheetHeightPx,
            maxHeight: "95vh",
          }),
          transform: dragOffsetY ? `translateY(${dragOffsetY}px)` : undefined,
          transition: isDragging ? "none" : "height 0.2s ease-out, transform 0.25s ease-out",
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Quick view"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleBarTouchStart}
        onTouchMove={handleBarTouchMove}
        onTouchEnd={handleBarTouchEnd}
      >
        <div
          ref={barRef}
          className="flex flex-none flex-col items-center justify-center border-b border-border py-2 md:py-1.5 pointer-events-none"
          aria-hidden
        >
          <span className="h-1 w-12 rounded-full bg-muted-foreground/40 md:h-0.5 md:w-10 md:bg-muted-foreground/30" />
        </div>
        <div className="flex min-h-0 flex-1 flex-col md:flex-row md:gap-0">
          {/* Left: image + thumb strip — no divider line on desktop */}
          <div className="relative flex w-full shrink-0 flex-col bg-muted/10 min-h-[32vh] md:min-h-0 md:w-[48%] lg:w-[50%] md:flex-1 md:rounded-l-xl overflow-hidden">
            <div
              data-quickview-image-area
              className="relative flex-1 min-h-[24vh] md:min-h-0 touch-pan-y"
              onTouchStart={handleImageTouchStart}
              onTouchEnd={handleImageTouchEnd}
            >
              {mainImage ? (
                <Image
                  src={mainImage}
                  alt={product.name}
                  fill
                  className="select-none object-contain object-center p-2 md:p-3"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  draggable={false}
                />
              ) : (
                <div className="flex h-full items-center justify-center text-muted-foreground text-sm">
                  No image
                </div>
              )}
              {imageCount > 1 && (
                <>
                  <p className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-2 py-0.5 text-[10px] text-white backdrop-blur-sm md:hidden">
                    Swipe
                  </p>
                  <div className="absolute inset-y-0 left-0 flex items-center justify-start pl-1 md:pl-2">
                    <button
                      type="button"
                      onClick={goToPrevImage}
                      className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/80 text-foreground shadow-sm hover:bg-white md:flex"
                      aria-label="Previous image"
                    >
                      <IconChevronLeft className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="absolute inset-y-0 right-0 flex items-center justify-end pr-1 md:pr-2">
                    <button
                      type="button"
                      onClick={goToNextImage}
                      className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/80 text-foreground shadow-sm hover:bg-white md:flex"
                      aria-label="Next image"
                    >
                      <IconChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </>
              )}
            </div>
            {displayImages.length > 1 && (
              <div className="flex justify-center gap-1 border-t border-border/50 md:border-border/30 bg-card/90 px-2 py-1 md:py-2">
                {displayImages.map((src, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedImageIndex(i)}
                    className={`relative h-9 w-9 shrink-0 overflow-hidden rounded-md border transition md:h-8 md:w-8 ${
                      selectedImageIndex === i
                        ? "border-primary ring-1 ring-primary/30"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image src={src} alt="" fill className="object-cover" sizes="40px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: details — no divider line on desktop, bigger type & controls */}
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden border-t border-border md:border-0 min-w-0">
            <div className="flex flex-col justify-center p-3 sm:p-4 md:p-6 lg:p-8 min-h-0">
              {product.bestseller && (
                <span className="mb-1 inline-block w-fit rounded-full bg-primary/15 px-2 py-0.5 text-[10px] md:text-xs font-semibold text-primary">
                  Bestseller
                </span>
              )}
              <h2 className="text-sm font-bold tracking-tight text-foreground line-clamp-2 md:text-xl lg:text-2xl md:leading-tight">
                {product.name}
              </h2>
              {product.rating != null && (
                <p className="mt-1 flex items-center gap-1 text-[10px] md:text-sm text-muted-foreground">
                  <span className="font-medium text-amber-500">★ {product.rating}</span>
                  {product.reviewCount != null && `(${product.reviewCount})`}
                </p>
              )}
              <div className="mt-1 md:mt-2 flex flex-wrap items-baseline gap-2">
                <span className="text-base md:text-xl font-bold text-foreground">{formatPrice(product.price)}</span>
                {hasDiscount && (
                  <>
                    <span className="text-[10px] md:text-sm text-muted-foreground line-through">
                      {formatPrice(product.originalPrice!)}
                    </span>
                    <span className="rounded-full bg-destructive/15 px-1.5 py-0.5 text-[10px] md:text-xs font-semibold text-destructive">
                      {Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)}% off
                    </span>
                  </>
                )}
              </div>
              <p className="text-[9px] md:text-xs text-muted-foreground">Inclusive of all taxes</p>

              <p className="mt-1.5 md:mt-2 line-clamp-2 text-[10px] md:text-sm text-muted-foreground">
                {product.description ?? "—"}
              </p>

              <div className="mt-2 md:mt-4 space-y-2 md:space-y-3">
                <div>
                  <p className="mb-1 md:mb-2 text-[9px] md:text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Colour · {selectedColor || "—"}
                  </p>
                  <div className="flex flex-wrap gap-1.5 md:gap-2">
                    {colorOptions.map((c) => {
                      const hex = COLOR_HEX[c] ?? "#9ca3af";
                      const isSelected = selectedColor === c;
                      return (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setSelectedColor(c)}
                          className={`h-5 w-5 md:h-9 md:w-9 rounded-full border-2 shrink-0 transition ${
                            isSelected ? "border-primary ring-2 ring-primary/30 scale-110 md:scale-105" : "border-border hover:border-foreground/40"
                          }`}
                          style={{
                            background: hex.startsWith("linear") ? undefined : hex,
                            boxShadow: hex === "#f5f5f5" ? "inset 0 0 0 1px rgba(0,0,0,0.12)" : undefined,
                          }}
                          title={c}
                        />
                      );
                    })}
                  </div>
                </div>
                <div>
                  <p className="mb-1 md:mb-2 text-[9px] md:text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Size
                  </p>
                  <div className="flex flex-wrap gap-1.5 md:gap-2">
                    {sizeOptions.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSelectedSize(s)}
                        className={`rounded-md border px-2 py-1 md:px-4 md:py-2 text-[10px] md:text-sm font-medium transition ${
                          selectedSize === s
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border hover:border-foreground/30"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-3 md:mt-5 flex flex-wrap gap-2 items-center">
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (product) toggleWishlist(product);
                  }}
                  className={`flex h-8 w-8 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-full border border-border bg-background hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${inWishlist ? "text-accent hover:text-accent" : "text-muted-foreground hover:text-foreground"}`}
                  aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
                >
                  <IconHeart className="h-4 w-4 md:h-5 md:w-5" filled={inWishlist} />
                </button>
                <Button
                  size="sm"
                  className="h-7 md:h-10 flex-1 min-w-0 gap-1.5 md:gap-2 px-3 md:px-4 text-[10px] sm:text-xs md:text-sm"
                  onClick={() => {
                    addItem({
                      productId: product.id,
                      quantity: 1,
                      product,
                      color: selectedColor || null,
                      size: selectedSize || null,
                    });
                    onClose();
                  }}
                >
                  <IconCart className="h-3 w-3 md:h-4 md:w-4 shrink-0" />
                  Add to cart
                </Button>
                <Link
                  href={`/products/${product.id}`}
                  onClick={onClose}
                  className="flex min-w-0 flex-1 items-center justify-center gap-1.5 md:gap-2 rounded-md border border-input bg-background h-7 md:h-10 px-3 md:px-4 text-[10px] sm:text-xs md:text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2"
                >
                  <IconArrowRight className="h-3 w-3 md:h-4 md:w-4 shrink-0" />
                  Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
