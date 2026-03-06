"use client";

import { useState, useEffect } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { productService } from "@/services/products";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/Dialog";

type CategoryOption = { id: string; name: string; slug: string };

const addProductSchema = z.object({
  name: z.string().min(1, "Name is required"),
  price: z.number().min(0, "Price must be 0 or more"),
  category: z.string().optional(),
  categoryId: z.string().optional(),
  description: z.string().optional(),
  imageUrl: z.string().optional(),
});

type AddProductForm = z.infer<typeof addProductSchema>;

interface AddProductModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

export function AddProductModal({ open, onOpenChange, onSuccess }: AddProductModalProps) {
  const [uploading, setUploading] = useState(false);
  const [categories, setCategories] = useState<CategoryOption[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<AddProductForm>({
    resolver: zodResolver(addProductSchema) as Resolver<AddProductForm>,
    defaultValues: { name: "", price: 0, category: "", categoryId: "", description: "", imageUrl: "" },
  });

  const imageUrl = watch("imageUrl");

  useEffect(() => {
    if (open) {
      fetch("/api/categories", { credentials: "include" })
        .then((res) => (res.ok ? res.json() : []))
        .then((list: CategoryOption[]) => setCategories(list || []))
        .catch(() => setCategories([]));
    }
  }, [open]);

  async function handleImageUpload(file: File) {
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      if (!res.ok) {
        const data = await res.json();
        alert(data.error || "Upload failed");
        return;
      }
      const { url } = await res.json();
      setValue("imageUrl", url);
    } catch {
      alert("Failed to upload image");
    } finally {
      setUploading(false);
    }
  }

  async function onSubmit(data: AddProductForm) {
    try {
      await productService.createProduct({
        name: data.name,
        description: data.description ?? "",
        price: data.price,
        category: data.category || null,
        categoryId: data.categoryId || null,
        imageUrl: data.imageUrl || null,
        stockQuantity: 0,
      });
      reset();
      onOpenChange(false);
      onSuccess();
    } catch (e) {
      alert(e instanceof Error ? e.message : "Failed to create product");
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Add product</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name *</label>
            <Input {...register("name")} placeholder="Product name" />
            {errors.name && (
              <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Price *</label>
            <Input
              type="number"
              step="0.01"
              min={0}
              {...register("price", { valueAsNumber: true })}
              placeholder="0"
            />
            {errors.price && (
              <p className="text-sm text-destructive mt-1">{errors.price.message}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              {...register("categoryId")}
              onChange={(e) => {
                const id = e.target.value;
                const cat = categories.find((c) => c.id === id);
                setValue("categoryId", id);
                setValue("category", cat?.name ?? "");
              }}
              className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              aria-label="Category"
            >
              <option value="">— Select category —</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            {categories.length === 0 && open && (
              <p className="text-xs text-muted-foreground mt-1">No categories yet. Add them in Categories.</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              className="flex min-h-[60px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              {...register("description")}
              placeholder="Optional"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleImageUpload(file);
              }}
              disabled={uploading}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm file:mr-2 file:rounded file:border-0 file:bg-primary file:px-3 file:py-1 file:text-xs file:text-primary-foreground"
            />
            {uploading && <p className="text-xs text-muted-foreground mt-1">Uploading…</p>}
            {imageUrl && (
              <div className="mt-2 relative w-20 h-20 rounded border overflow-hidden">
                <img src={imageUrl} alt="" className="w-full h-full object-cover" />
              </div>
            )}
            <div className="text-xs text-muted-foreground mt-1">Or paste URL:</div>
            <Input {...register("imageUrl")} placeholder="https://..." className="mt-1" />
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Creating…" : "Create product"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
