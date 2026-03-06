"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cart-store";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { formatPrice } from "@/utils/format";

export function CheckoutForm() {
  const router = useRouter();
  const { items, clearCart } = useCartStore();
  const total = useCartStore((s) =>
    s.items.reduce((acc, i) => acc + (i.product?.price ?? 0) * i.quantity, 0)
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (items.length === 0 && !loading) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">Your cart is empty.</p>
        <Button onClick={() => router.push("/products")}>Browse products</Button>
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      // TODO: Call order API (e.g. Stripe checkout or orders API)
      await new Promise((r) => setTimeout(r, 800));
      clearCart();
      router.push("/?order=success");
    } catch {
      setError("Checkout failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-6">
      {error && <p className="text-sm text-destructive">{error}</p>}
      <div className="space-y-2">
        <label className="block text-sm font-medium">Email</label>
        <Input type="email" name="email" required placeholder="you@example.com" />
      </div>
      <div className="space-y-2">
        <label className="block text-sm font-medium">Shipping address</label>
        <Input name="address" required placeholder="Street, City, ZIP" />
      </div>
      <div className="border-t pt-4">
        <p className="text-lg font-semibold mb-4">Total: {formatPrice(total)}</p>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Processing..." : "Place order"}
        </Button>
      </div>
    </form>
  );
}
