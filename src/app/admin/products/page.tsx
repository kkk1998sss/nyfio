"use client";

import { useState } from "react";
import { AdminProductList } from "@/features/admin/AdminProductList";
import { AddProductModal } from "@/features/admin/AddProductModal";

export default function AdminProductsPage() {
  const [addOpen, setAddOpen] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Products</h1>
          <p className="text-muted-foreground mt-0.5">Manage inventory and product details</p>
        </div>
        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors shrink-0"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Product
        </button>
      </div>

      <AdminProductList refreshTrigger={refreshTrigger} />

      <AddProductModal
        open={addOpen}
        onOpenChange={setAddOpen}
        onSuccess={() => setRefreshTrigger((t) => t + 1)}
      />
    </div>
  );
}
