"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cart-store";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/utils/format";

const SHIPPING_CHARGE = 50;
const FREE_SHIPPING_THRESHOLD = 500;
const DEMO_COUPON = "SAVE10";
const DEMO_COUPON_DISCOUNT_PERCENT = 10;

export function CartPage() {
  const { items, removeItem, updateQuantity } = useCartStore();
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
  const couponDiscountPercent = appliedCoupon === DEMO_COUPON ? DEMO_COUPON_DISCOUNT_PERCENT : 0;
  const couponDiscountAmount = Math.round((totalSelling * couponDiscountPercent) / 100);
  const subtotalAfterCoupon = totalSelling - couponDiscountAmount;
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

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">Your cart is empty.</p>
        <Link href="/products">
          <Button>Browse products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr,360px] gap-8">
      <div className="space-y-6">
        <ul className="divide-y">
          {items.map((item) => (
            <li key={`${item.productId}-${item.color ?? ""}-${item.size ?? ""}`} className="py-4 flex gap-4 items-center">
              <div className="relative w-20 h-20 rounded overflow-hidden bg-muted shrink-0">
                {(item.product?.imageUrl ?? item.product?.images?.[0]) ? (
                  <Image
                    src={item.product?.imageUrl ?? item.product?.images?.[0] ?? ""}
                    alt={item.product?.name ?? ""}
                    fill
                    className="object-cover"
                  />
                ) : null}
              </div>
              <div className="flex-1 min-w-0">
                <Link href={`/products/${item.productId}`} className="font-medium hover:underline">
                  {item.product?.name ?? `Product ${item.productId}`}
                </Link>
                {(item.color || item.size) && (
                  <p className="text-xs text-muted-foreground">
                    {[item.color, item.size].filter(Boolean).join(" • ")}
                  </p>
                )}
                <p className="text-sm text-muted-foreground">
                  {formatPrice((item.product?.price ?? 0) * item.quantity)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="w-8 h-8 rounded border text-sm hover:bg-muted"
                  onClick={() => updateQuantity(item.productId, item.quantity - 1, { color: item.color, size: item.size })}
                >
                  −
                </button>
                <span className="w-8 text-center">{item.quantity}</span>
                <button
                  type="button"
                  className="w-8 h-8 rounded border text-sm hover:bg-muted"
                  onClick={() => updateQuantity(item.productId, item.quantity + 1, { color: item.color, size: item.size })}
                >
                  +
                </button>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeItem(item.productId, { color: item.color, size: item.size })}
              >
                Remove
              </Button>
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:sticky lg:top-24 self-start">
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Price Details</h3>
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
              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  placeholder="Coupon code"
                  value={couponInput}
                  onChange={(e) => {
                    setCouponInput(e.target.value);
                    setCouponError(null);
                  }}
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
          <Link href="/checkout" className="block">
            <Button className="w-full" size="lg">
              Place Order
            </Button>
          </Link>
          <p className="text-center text-sm text-muted-foreground">{formatPrice(youPay)} Total</p>
        </div>
      </div>
    </div>
  );
}
