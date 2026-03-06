"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cart-store";
import type { CartItem } from "@/store/cart-store";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/utils/format";
import { dummyProducts } from "@/data/dummy-products";
import type { Product } from "@/types/product";

const QUICK_ADD_PRODUCTS: Product[] = dummyProducts.slice(0, 5);

const SHIPPING_CHARGE = 50;
const FREE_SHIPPING_THRESHOLD = 500;

const AVAILABLE_COUPONS = [
  { code: "NIFIONEW", label: "10% off", discountPercent: 10 },
] as const;

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

function getItemImage(item: CartItem): string | null {
  const p = item.product;
  if (!p) return null;
  if (p.imageUrl) return p.imageUrl;
  if (p.images?.[0]) return p.images[0];
  return null;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, addItem } = useCartStore();
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);

  const totalMRP = items.reduce(
    (acc, i) => acc + ((i.product?.originalPrice ?? i.product?.price) ?? 0) * i.quantity,
    0
  );
  const totalSelling = items.reduce(
    (acc, i) => acc + (i.product?.price ?? 0) * i.quantity,
    0
  );
  const discountOnMrp = Math.max(0, totalMRP - totalSelling);
  const appliedCouponInfo = appliedCoupon
    ? AVAILABLE_COUPONS.find((c) => c.code === appliedCoupon)
    : null;
  const couponDiscountPercent = appliedCouponInfo?.discountPercent ?? 0;
  const couponDiscountAmount = Math.round((totalSelling * couponDiscountPercent) / 100);
  const subtotalAfterCoupon = totalSelling - couponDiscountAmount;
  const shippingCharge = subtotalAfterCoupon >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_CHARGE;
  const youPay = subtotalAfterCoupon + shippingCharge;

  function applyCoupon(code?: string) {
    setCouponError(null);
    const toApply = (code ?? couponInput).trim().toUpperCase();
    if (!toApply) {
      setCouponError("Enter a coupon code");
      return;
    }
    const found = AVAILABLE_COUPONS.find((c) => c.code === toApply);
    if (found) {
      setAppliedCoupon(found.code);
      setCouponInput("");
      return;
    }
    setCouponError("Invalid coupon");
  }

  function removeCoupon() {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponError(null);
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden
      />
      <div className="absolute right-0 top-0 h-full w-full lg:w-[30vw] lg:min-w-[280px] lg:max-w-[420px] bg-background border-l shadow-xl flex flex-col">
        <div className="p-4 border-b flex justify-between items-center shrink-0">
          <h2 className="font-semibold text-lg">Cart</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-muted-foreground hover:text-foreground rounded-full hover:bg-muted"
            aria-label="Close cart"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 flex flex-col min-h-0">
          {/* Scrollable: items + price details */}
          <div className="flex-1 overflow-auto min-h-0">
            {items.length === 0 ? (
              <div className="p-6 text-center">
                <p className="text-muted-foreground mb-4">Your cart is empty.</p>
                <Link
                  href="/products"
                  onClick={onClose}
                  className="inline-flex items-center justify-center rounded-md font-medium h-10 px-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  Browse products
                </Link>
              </div>
            ) : (
              <div className="p-4 space-y-4">
                <ul className="space-y-4">
                  {items.map((item) => {
                    const img = getItemImage(item);
                    const price = item.product?.price ?? 0;
                    const lineTotal = price * item.quantity;
                    return (
                      <li
                        key={`${item.productId}-${item.color ?? ""}-${item.size ?? ""}`}
                        className="flex gap-3 pb-4 border-b border-border last:border-0"
                      >
                        <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-muted shrink-0">
                          {img ? (
                            <Image
                              src={img}
                              alt={item.product?.name ?? ""}
                              fill
                              className="object-cover"
                              sizes="80px"
                            />
                          ) : (
                            <span className="absolute inset-0 flex items-center justify-center text-muted-foreground text-xs">
                              No image
                            </span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <Link
                            href={`/products/${item.productId}`}
                            onClick={onClose}
                            className="font-medium text-sm hover:underline line-clamp-2"
                          >
                            {item.product?.name ?? item.productId}
                          </Link>
                          {(item.color || item.size) && (
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {[item.color, item.size].filter(Boolean).join(" • ")}
                            </p>
                          )}
                          <p className="text-sm font-medium mt-1">{formatPrice(lineTotal)}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <div className="flex items-center border border-border rounded">
                              <button
                                type="button"
                                className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted"
                                onClick={() => updateQuantity(item.productId, item.quantity - 1, { color: item.color, size: item.size })}
                              >
                                −
                              </button>
                              <span className="w-8 text-center text-sm">{item.quantity}</span>
                              <button
                                type="button"
                                className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted"
                                onClick={() => updateQuantity(item.productId, item.quantity + 1, { color: item.color, size: item.size })}
                              >
                                +
                              </button>
                            </div>
                            <button
                              type="button"
                              className="text-xs text-destructive hover:underline"
                              onClick={() => removeItem(item.productId, { color: item.color, size: item.size })}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {/* Quick add - full image cards, details on hover, bottom bar: price + plus */}
                <div className="pt-4 space-y-2">
                  <p className="text-sm font-semibold text-foreground">Quick add</p>
                  <div className="flex gap-3 overflow-x-auto pb-2 -mx-1">
                    {QUICK_ADD_PRODUCTS.map((product) => {
                      const img = product.imageUrl ?? product.images?.[0] ?? null;
                      return (
                        <div
                          key={product.id}
                          className="group shrink-0 w-[130px] rounded-xl overflow-hidden border border-border shadow-sm"
                        >
                          <Link
                            href={`/products/${product.id}`}
                            onClick={onClose}
                            className="relative block aspect-[3/4] bg-muted"
                          >
                            {img ? (
                              <Image
                                src={img}
                                alt={product.name}
                                fill
                                className="object-cover"
                                sizes="130px"
                              />
                            ) : (
                              <span className="absolute inset-0 flex items-center justify-center text-muted-foreground text-xs px-2 text-center">
                                No image
                              </span>
                            )}
                            {/* Hover overlay: gradient + product name */}
                            <span
                              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
                              aria-hidden
                            />
                            <span className="absolute inset-x-0 top-0 pt-6 px-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                              <span className="text-white text-xs font-medium line-clamp-3 drop-shadow-md">
                                {product.name}
                              </span>
                            </span>
                            {/* Bottom bar: amount left, plus button right */}
                            <span className="absolute bottom-0 left-0 right-0 flex items-center justify-between gap-2 bg-black/10 px-2.5 py-2">
                              <span className="text-white font-semibold text-sm truncate">
                                {formatPrice(product.price)}
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  addItem({
                                    productId: product.id,
                                    quantity: 1,
                                    product,
                                    color: product.color ?? null,
                                    size: product.size ?? null,
                                  });
                                }}
                                className="shrink-0 w-8 h-8 rounded-full bg-white text-primary flex items-center justify-center hover:bg-white/95 active:scale-95 transition-all shadow"
                                aria-label={`Add ${product.name} to cart`}
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                                </svg>
                              </button>
                            </span>
                          </Link>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Price Details - inside scroll */}
                <div className="pt-2 space-y-3">
                  <h3 className="font-semibold text-foreground text-sm">Price Details</h3>
                  <p className="text-xs text-muted-foreground">Prices are inclusive of all taxes</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total MRP</span>
                      <span>{formatPrice(totalMRP)}</span>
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
                      <>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Enter coupon code"
                            value={couponInput}
                            onChange={(e) => {
                              setCouponInput(e.target.value);
                              setCouponError(null);
                            }}
                            className="flex-1 rounded border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                          <Button type="button" variant="outline" size="sm" onClick={() => applyCoupon()}>
                            Apply
                          </Button>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-medium text-muted-foreground">Available coupons</p>
                          <ul className="space-y-1">
                            {AVAILABLE_COUPONS.map((coupon) => (
                              <li key={coupon.code}>
                                <button
                                  type="button"
                                  onClick={() => applyCoupon(coupon.code)}
                                  className="text-left w-full rounded border border-border bg-muted/50 hover:bg-muted px-3 py-2 text-sm flex justify-between items-center"
                                >
                                  <span className="font-medium">{coupon.code}</span>
                                  <span className="text-muted-foreground text-xs">{coupon.label}</span>
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </>
                    )}
                    {couponError && <p className="text-xs text-destructive">{couponError}</p>}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shipping Charges</span>
                      <span>{shippingCharge === 0 ? "FREE" : formatPrice(shippingCharge)}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sticky bottom: You pay + CTA only */}
          {items.length > 0 && (
            <div className="shrink-0 border-t border-border bg-background p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-foreground">You pay</span>
                <span className="text-lg font-bold text-foreground">{formatPrice(youPay)}</span>
              </div>
              <Link href="/checkout" onClick={onClose} className="block">
                <Button className="w-full" size="lg">
                  Proceed to checkout · {formatPrice(youPay)}
                </Button>
              </Link>
              <p className="text-center text-xs text-muted-foreground">Total</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
