"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { productService } from "@/services/products";
import type { Product } from "@/types/product";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/utils/format";

interface AdminProductListProps {
  refreshTrigger?: number;
}

export function AdminProductList({ refreshTrigger = 0 }: AdminProductListProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingStockId, setEditingStockId] = useState<string | null>(null);
  const [stockValue, setStockValue] = useState<string>("");

  useEffect(() => {
    productService.getProducts().then(setProducts).finally(() => setLoading(false));
  }, [refreshTrigger]);

  async function handleDelete(id: string) {
    if (!confirm("Delete this product?")) return;
    await productService.deleteProduct(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  function startEditStock(p: Product) {
    setEditingStockId(p.id);
    setStockValue(String(p.stockQuantity ?? 0));
  }

  async function saveStock(id: string) {
    const num = parseInt(stockValue, 10);
    if (Number.isNaN(num) || num < 0) return;
    await productService.updateProduct(id, { stockQuantity: num });
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, stockQuantity: num } : p)));
    setEditingStockId(null);
  }

  function stockStatus(p: Product): "out" | "low" | "ok" {
    const stock = p.stockQuantity ?? 0;
    const threshold = p.lowStockThreshold ?? 5;
    if (stock <= 0) return "out";
    if (stock <= threshold) return "low";
    return "ok";
  }

  if (loading) {
    return (
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="p-8 text-center text-muted-foreground">Loading products…</div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left p-3 font-medium w-14">Image</th>
              <th className="text-left p-3 font-medium">Name</th>
              <th className="text-left p-3 font-medium">Category</th>
              <th className="text-left p-3 font-medium">Price / Discount</th>
              <th className="text-left p-3 font-medium">Stock</th>
              <th className="text-left p-3 font-medium">Status</th>
              <th className="text-right p-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const status = stockStatus(product);
              const img = product.imageUrl ?? product.images?.[0];
              return (
                <tr key={product.id} className="border-b border-border last:border-0 hover:bg-muted/30">
                  <td className="p-3">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-muted shrink-0">
                      {img ? (
                        <Image src={img} alt="" fill className="object-cover" sizes="48px" />
                      ) : (
                        <span className="absolute inset-0 flex items-center justify-center text-muted-foreground text-xs">—</span>
                      )}
                    </div>
                  </td>
                  <td className="p-3">
                    <Link href={`/admin/products/${product.id}/edit`} className="font-medium hover:underline line-clamp-2">
                      {product.name}
                    </Link>
                  </td>
                  <td className="p-3 text-muted-foreground">{product.category ?? "—"}</td>
                  <td className="p-3">
                    <div className="flex flex-col gap-0.5">
                      <span>{formatPrice(product.price)}</span>
                      {product.discountPercent != null && product.discountPercent > 0 && (
                        <span className="text-xs text-muted-foreground">
                          <span className="inline-flex items-center rounded bg-primary/10 text-primary px-1.5 py-0.5 font-medium">
                            {product.discountPercent}% off
                          </span>
                          {product.originalPrice != null && product.originalPrice > product.price && (
                            <span className="ml-1 line-through">{formatPrice(product.originalPrice)}</span>
                          )}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-3">
                    {editingStockId === product.id ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min={0}
                          value={stockValue}
                          onChange={(e) => setStockValue(e.target.value)}
                          className="w-20 rounded border border-border bg-background px-2 py-1 text-sm"
                        />
                        <button
                          type="button"
                          onClick={() => saveStock(product.id)}
                          className="text-primary text-xs font-medium hover:underline"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingStockId(null)}
                          className="text-muted-foreground text-xs hover:underline"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => startEditStock(product)}
                        className="text-left hover:bg-muted rounded px-1 py-0.5"
                      >
                        {product.stockQuantity ?? 0}
                      </button>
                    )}
                  </td>
                  <td className="p-3">
                    <span
                      className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${
                        status === "out"
                          ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                          : status === "low"
                            ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400"
                            : "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                      }`}
                    >
                      {status === "out" ? "Out of stock" : status === "low" ? "Low stock" : "In stock"}
                    </span>
                  </td>
                  <td className="p-3 text-right space-x-2">
                    <Link href={`/admin/products/${product.id}/edit`}>
                      <Button variant="outline" size="sm">Edit</Button>
                    </Link>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(product.id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {products.length === 0 && (
        <div className="p-8 text-center text-muted-foreground">No products yet. Add your first product to get started.</div>
      )}
    </div>
  );
}
