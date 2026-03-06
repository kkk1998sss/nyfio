"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { productService } from "@/services/products";
import type { Product } from "@/types/product";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/utils/format";
import { DEFAULT_COLORS, DEFAULT_SIZES, COLOR_HEX } from "@/constants/product-options";

const SHIPPING_CHARGE = 50;
const FREE_SHIPPING_THRESHOLD = 500;
const DEMO_COUPON = "SAVE10";
const DEMO_COUPON_DISCOUNT_PERCENT = 10;

interface ProductDetailsProps {
  productId: string;
}

function getProductImages(product: Product): string[] {
  if (product.images && product.images.length >= 2) return product.images;
  const list: string[] = [];
  if (product.imageUrl) list.push(product.imageUrl);
  if (product.imageUrl2) list.push(product.imageUrl2);
  if (list.length >= 2) return list;
  if (product.imageUrl) return [product.imageUrl, product.imageUrl];
  return [];
}

function getProductColors(product: Product): { name: string; imageUrl?: string | null }[] {
  if (product.colorSwatches && product.colorSwatches.length > 0) {
    return product.colorSwatches;
  }
  const names = product.colors?.length ? product.colors : product.color ? [product.color] : DEFAULT_COLORS;
  return names.map((name) => ({ name }));
}

function getProductSizes(product: Product): string[] {
  if (product.sizes && product.sizes.length > 0) return product.sizes;
  if (product.size) return [product.size];
  return DEFAULT_SIZES;
}

export function ProductDetails({ productId }: ProductDetailsProps) {
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [pincode, setPincode] = useState("");
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const addItem = useCartStore((s) => s.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();

  const colorOptions = product ? getProductColors(product) : [];
  const sizeOptions = product ? getProductSizes(product) : [];
  const images = product ? getProductImages(product) : [];
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");

  useEffect(() => {
    productService
      .getProductById(productId)
      .then((p) => {
        setProduct(p);
        if (p) {
          const colors = getProductColors(p);
          const sizes = getProductSizes(p);
          setSelectedColor(colors[0]?.name ?? "");
          setSelectedSize(sizes[0] ?? "");
        }
      })
      .finally(() => setLoading(false));
  }, [productId]);

  if (loading) return <p className="text-muted-foreground">Loading...</p>;
  if (!product) return <p className="text-muted-foreground">Product not found.</p>;

  const inWishlist = isInWishlist(product.id);
  const displayImages = images.length >= 2 ? images : [product.imageUrl, product.imageUrl].filter(Boolean) as string[];
  const mrp = product.originalPrice ?? product.price;
  const hasDiscount = mrp > product.price && mrp > 0;
  const discountPercent = hasDiscount ? Math.round(((mrp - product.price) / mrp) * 100) : 0;

  const discountOnMrp = Math.max(0, mrp - product.price);
  const couponDiscountPercent = appliedCoupon === DEMO_COUPON ? DEMO_COUPON_DISCOUNT_PERCENT : 0;
  const couponDiscountAmount = Math.round((product.price * couponDiscountPercent) / 100);
  const subtotalAfterCoupon = product.price - couponDiscountAmount;
  const shippingCharge = subtotalAfterCoupon >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_CHARGE;
  const youPay = subtotalAfterCoupon + shippingCharge;

  function applyCoupon() {
    setCouponError(null);
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setCouponError("Enter a coupon code");
      return;
    }
    if (code === DEMO_COUPON) {
      setAppliedCoupon(DEMO_COUPON);
      return;
    }
    setCouponError("Invalid coupon");
  }

  function removeCoupon() {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponError(null);
  }

  function placeOrder() {
    if (!product) return;
    addItem({
      productId: product.id,
      quantity: 1,
      product,
      color: selectedColor || null,
      size: selectedSize || null,
    });
    router.push("/checkout");
  }

  return (
    <div className="container mx-auto px-4 py-6 max-w-6xl">
      {/* Breadcrumbs */}
      {product.breadcrumbs && product.breadcrumbs.length > 0 && (
        <nav className="text-sm text-muted-foreground mb-4 flex flex-wrap gap-1">
          {product.breadcrumbs.map((crumb, i) => (
            <span key={i}>
              {i > 0 && <span className="mx-1">›</span>}
              <span className="hover:text-foreground">{crumb}</span>
            </span>
          ))}
        </nav>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[1fr,360px] gap-8">
        {/* Left: images + product details */}
        <div className="space-y-6">
        {/* Image gallery */}
        <div className="space-y-3">
          {product.bestseller && (
            <span className="inline-block rounded bg-primary/15 px-2 py-1 text-xs font-semibold text-primary">
              Bestseller
            </span>
          )}
          <div className="aspect-square relative rounded-lg overflow-hidden bg-muted">
            {displayImages[selectedImageIndex] ? (
              <Image
                src={displayImages[selectedImageIndex]}
                alt={`${product.name} - ${selectedImageIndex + 1}`}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            ) : (
              <span className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                No image
              </span>
            )}
          </div>
          {displayImages.length >= 2 && (
            <div className="flex gap-2">
              {displayImages.map((src, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedImageIndex(i)}
                  className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 shrink-0 ${
                    selectedImageIndex === i ? "border-primary" : "border-border"
                  }`}
                >
                  <Image src={src} alt="" fill className="object-cover" sizes="80px" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">{product.name}</h1>
            <button
              type="button"
              onClick={() => toggleItem(product)}
              className="rounded-full p-2 hover:bg-muted transition-colors shrink-0"
              aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
            >
              <svg
                className={`h-6 w-6 ${inWishlist ? "fill-primary text-primary" : "fill-none text-muted-foreground"}`}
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
          </div>

          {product.rating != null && (
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 text-sm font-medium">
                <svg className="h-4 w-4 fill-amber-400 text-amber-400" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {product.rating}
              </span>
              {product.reviewCount != null && (
                <span className="text-sm text-muted-foreground">({product.reviewCount})</span>
              )}
            </div>
          )}

          <div className="space-y-1">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-2xl font-semibold text-foreground">{formatPrice(product.price)}</span>
              {hasDiscount && (
                <>
                  <span className="text-muted-foreground">
                    MRP <span className="line-through">{formatPrice(mrp)}</span>
                  </span>
                  <span className="rounded bg-destructive/15 px-2 py-0.5 text-sm font-semibold text-destructive">
                    {discountPercent}% off
                  </span>
                </>
              )}
            </div>
            <p className="text-xs text-muted-foreground">Inclusive of all taxes</p>
          </div>

          {product.emiInfo && (
            <p className="text-sm text-muted-foreground">
              or{" "}
              <span className="font-semibold text-foreground">{formatPrice(product.emiInfo.amountPerMonth)}</span>
              /month ({product.emiInfo.months} months) {product.emiInfo.ratePercent}% EMI on via
            </p>
          )}

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-2">
              Colour <span className="text-muted-foreground font-normal">: {selectedColor || "—"}</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {colorOptions.map((opt) => {
                const isSelected = selectedColor === opt.name;
                if (opt.imageUrl) {
                  return (
                    <button
                      key={opt.name}
                      type="button"
                      onClick={() => setSelectedColor(opt.name)}
                      className={`relative w-10 h-10 rounded-full overflow-hidden border-2 shrink-0 ${
                        isSelected ? "border-primary ring-2 ring-primary/30" : "border-border"
                      }`}
                      title={opt.name}
                    >
                      <Image src={opt.imageUrl} alt={opt.name} fill className="object-cover" sizes="40px" />
                    </button>
                  );
                }
                const hex = COLOR_HEX[opt.name] ?? "#9ca3af";
                return (
                  <button
                    key={opt.name}
                    type="button"
                    onClick={() => setSelectedColor(opt.name)}
                    className={`rounded-full w-8 h-8 border-2 shrink-0 ${
                      isSelected ? "border-primary scale-110" : "border-border"
                    }`}
                    style={{
                      background: hex,
                      boxShadow: hex === "#f5f5f5" ? "inset 0 0 0 1px rgba(0,0,0,0.1)" : undefined,
                    }}
                    title={opt.name}
                  />
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-1">Size</h3>
            {product.sizeChart && (
              <p className="text-xs text-muted-foreground mb-2">Size Chart: {product.sizeChart}</p>
            )}
            <div className="flex flex-wrap gap-2">
              {sizeOptions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSelectedSize(s)}
                  className={`rounded border px-4 py-2 text-sm font-medium transition ${
                    selectedSize === s
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-background hover:border-foreground/30"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              className="min-w-[140px]"
              onClick={() =>
                addItem({
                  productId: product.id,
                  quantity: 1,
                  product,
                  color: selectedColor || null,
                  size: selectedSize || null,
                })
              }
            >
              Add to bag
            </Button>
            <Link href="/products">
              <Button variant="outline">Back to products</Button>
            </Link>
          </div>

          {product.deliveryInfo && (
            <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-2">
              <p className="text-sm font-medium text-foreground">{product.deliveryInfo}</p>
              <div className="flex flex-wrap gap-2">
                <input
                  type="text"
                  placeholder="Enter Pincode"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="rounded border border-border bg-background px-3 py-2 text-sm w-36 focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button type="button" className="text-sm font-medium text-primary hover:underline">
                  {pincode ? "Change" : "Check"}
                </button>
              </div>
            </div>
          )}

          {product.returnPolicy && (
            <div className="flex items-start gap-2 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground shrink-0">15 Day</span>
              <span>{product.returnPolicy}</span>
            </div>
          )}
        </div>
        </div>

        {/* Right: sticky Price Details (DaMENSCH-style) */}
        <div className="lg:sticky lg:top-24 self-start">
          <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Price Details</h3>
            <p className="text-xs text-muted-foreground">Prices are inclusive of all taxes</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total MRP</span>
                <span>{formatPrice(mrp)}</span>
              </div>
              {discountOnMrp > 0 && (
                <div className="flex justify-between text-green-600 dark:text-green-400">
                  <span>Discount on MRP</span>
                  <span>-{formatPrice(discountOnMrp)}</span>
                </div>
              )}
              <div className="flex justify-between items-center gap-2">
                <span className="text-muted-foreground">Coupon Discount</span>
                {appliedCoupon ? (
                  <span className="text-green-600 dark:text-green-400 text-right">
                    -{formatPrice(couponDiscountAmount)}
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="ml-1 text-xs underline hover:no-underline"
                    >
                      Remove
                    </button>
                  </span>
                ) : (
                  <span className="text-muted-foreground">Apply Coupon</span>
                )}
              </div>
              {!appliedCoupon && (
                <div className="flex gap-2 pt-1">
                  <input
                    type="text"
                    placeholder="Coupon code"
                    value={couponInput}
                    onChange={(e) => { setCouponInput(e.target.value); setCouponError(null); }}
                    className="flex-1 rounded border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <Button type="button" variant="outline" size="sm" onClick={applyCoupon}>
                    Apply
                  </Button>
                </div>
              )}
              {couponError && <p className="text-xs text-destructive">{couponError}</p>}
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping Charges</span>
                <span>{shippingCharge === 0 ? "FREE" : formatPrice(shippingCharge)}</span>
              </div>
            </div>
            <div className="border-t border-border pt-4 flex justify-between items-center">
              <span className="font-semibold text-foreground">You pay</span>
              <span className="text-xl font-bold text-foreground">{formatPrice(youPay)}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              or {formatPrice(Math.ceil(youPay / 3))}/month (3 months) via EMI
            </p>
            <Button className="w-full" size="lg" onClick={placeOrder}>
              Place Order
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              {formatPrice(youPay)} Total
            </p>
          </div>
        </div>
      </div>

      {product.specifications && product.specifications.length > 0 && (
        <section className="mt-10 pt-8 border-t border-border">
          <h2 className="text-lg font-semibold text-foreground mb-4">Specifications</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            {product.specifications.map((spec, i) => (
              <li key={i} className="flex gap-2">
                <span className="font-medium text-foreground shrink-0">{spec.label}:</span>
                {spec.value != null && spec.value !== "" ? (
                  <span className="text-muted-foreground">{spec.value}</span>
                ) : (
                  <span className="text-muted-foreground">—</span>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {product.productDetails && (
        <section className="mt-8 pt-6 border-t border-border">
          <h2 className="text-lg font-semibold text-foreground mb-4">Product Details</h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {product.productDetails.styleId && (
              <>
                <dt className="text-muted-foreground">Style Id:</dt>
                <dd className="font-medium">{product.productDetails.styleId}</dd>
              </>
            )}
            {product.productDetails.stockCode && (
              <>
                <dt className="text-muted-foreground">Stock Code:</dt>
                <dd className="font-medium">{product.productDetails.stockCode}</dd>
              </>
            )}
            {product.productDetails.countryOfOrigin && (
              <>
                <dt className="text-muted-foreground">Country of Origin:</dt>
                <dd className="font-medium">{product.productDetails.countryOfOrigin}</dd>
              </>
            )}
            {product.productDetails.genericName && (
              <>
                <dt className="text-muted-foreground">Generic Name:</dt>
                <dd className="font-medium">{product.productDetails.genericName}</dd>
              </>
            )}
            {product.productDetails.quantity && (
              <>
                <dt className="text-muted-foreground">Quantity:</dt>
                <dd className="font-medium">{product.productDetails.quantity}</dd>
              </>
            )}
            {product.productDetails.manufacturer && (
              <>
                <dt className="text-muted-foreground">Manufactured and Marketed by:</dt>
                <dd className="font-medium">{product.productDetails.manufacturer}</dd>
              </>
            )}
          </dl>
        </section>
      )}

      {product.description && (!product.specifications || product.specifications.length === 0) && (
        <section className="mt-8 pt-6 border-t border-border">
          <h2 className="text-lg font-semibold text-foreground mb-2">Description</h2>
          <p className="text-muted-foreground whitespace-pre-wrap">{product.description}</p>
        </section>
      )}
    </div>
  );
}
