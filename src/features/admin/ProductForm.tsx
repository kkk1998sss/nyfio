"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productSchema, type ProductInput } from "@/schemas/product";
import { productService } from "@/services/products";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { formatPrice } from "@/utils/format";

type CategoryOption = { id: string; name: string; slug: string };

interface ProductFormProps {
  productId?: string;
}

export function ProductForm({ productId }: ProductFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(!!productId);
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [uploadingImage1, setUploadingImage1] = useState(false);
  const [uploadingImage2, setUploadingImage2] = useState(false);
  const [image1Preview, setImage1Preview] = useState<string | null>(null);
  const [image2Preview, setImage2Preview] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ProductInput>({
    resolver: zodResolver(productSchema) as Resolver<ProductInput>,
  });

  const imageUrl1 = watch("imageUrl");
  const imageUrl2 = watch("imageUrl2");
  const category = watch("category");
  const originalPrice = watch("originalPrice");
  const discountPercent = watch("discountPercent");
  const price = watch("price");

  // Fetch categories for select
  useEffect(() => {
    fetch("/api/categories", { credentials: "include" })
      .then((res) => (res.ok ? res.json() : []))
      .then((list: CategoryOption[]) => setCategories(list || []))
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    if (!productId) return;
    productService.getProductById(productId).then((p) => {
      if (p) {
        reset({
          name: p.name,
          description: p.description ?? "",
          price: p.price,
          originalPrice: p.originalPrice ?? undefined,
          discountPercent: p.discountPercent ?? undefined,
          imageUrl: p.imageUrl ?? "",
          imageUrl2: p.imageUrl2 ?? "",
          category: p.category ?? "",
          categoryId: p.categoryId ?? "",
          color: p.color ?? "",
          pattern: p.pattern ?? "",
          size: p.size ?? "",
          stockQuantity: p.stockQuantity ?? 0,
          lowStockThreshold: p.lowStockThreshold ?? undefined,
        });
        if (p.imageUrl) setImage1Preview(p.imageUrl);
        if (p.imageUrl2) setImage2Preview(p.imageUrl2);
      }
      setLoading(false);
    });
  }, [productId, reset]);

  // When categories load after product, sync categoryId from category name if missing
  const categoryId = watch("categoryId");
  useEffect(() => {
    if (categoryId || !category || categories.length === 0) return;
    const found = categories.find((c) => c.name.toLowerCase() === category.toLowerCase());
    if (found) setValue("categoryId", found.id);
  }, [categories, category, categoryId, setValue]);

  // Live discount: when original price and discount % are set, compute selling price
  useEffect(() => {
    const orig = typeof originalPrice === "number" && originalPrice > 0 ? originalPrice : null;
    const pct = typeof discountPercent === "number" && discountPercent >= 0 && discountPercent <= 100 ? discountPercent : null;
    if (orig != null && pct != null) {
      const selling = Math.round(orig * (1 - pct / 100) * 100) / 100;
      setValue("price", selling);
    }
  }, [originalPrice, discountPercent, setValue]);

  async function handleImageUpload(file: File, setUploading: (v: boolean) => void, setPreview: (url: string) => void, setValueFn: (url: string) => void, categoryForPath?: string) {
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      if (categoryForPath?.trim()) formData.append("category", categoryForPath.trim());
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      if (!res.ok) {
        const error = await res.json();
        alert(error.error || "Upload failed");
        return;
      }
      const { url } = await res.json();
      setPreview(url);
      setValueFn(url);
    } catch (error) {
      alert("Failed to upload image");
    } finally {
      setUploading(false);
    }
  }

  async function onSubmit(data: ProductInput) {
    try {
      if (productId) {
        await productService.updateProduct(productId, data);
      } else {
        await productService.createProduct(data);
      }
      router.push("/admin/products");
      router.refresh();
    } catch {
      // Handle error
    }
  }

  if (loading) return <p className="text-muted-foreground">Loading...</p>;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-md space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Name</label>
        <Input {...register("name")} />
        {errors.name && (
          <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
        )}
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea
          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          {...register("description")}
        />
        {errors.description && (
          <p className="text-sm text-destructive mt-1">{errors.description.message}</p>
        )}
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Price (selling price)</label>
        <Input type="number" step="0.01" {...register("price", { valueAsNumber: true })} />
        {errors.price && (
          <p className="text-sm text-destructive mt-1">{errors.price.message}</p>
        )}
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Primary Image</label>
        <div className="space-y-2">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleImageUpload(file, setUploadingImage1, setImage1Preview, (url) => setValue("imageUrl", url), category ?? undefined);
            }}
            disabled={uploadingImage1}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm file:mr-4 file:rounded-md file:border-0 file:bg-primary file:px-4 file:py-2 file:text-sm file:font-medium file:text-primary-foreground hover:file:bg-primary/90"
          />
          {uploadingImage1 && <p className="text-xs text-muted-foreground">Uploading...</p>}
          {(image1Preview || imageUrl1) && (
            <div className="relative w-32 h-32 rounded-lg overflow-hidden border border-border">
              <img src={image1Preview || imageUrl1 || ""} alt="Preview" className="w-full h-full object-cover" />
            </div>
          )}
          <div className="text-xs text-muted-foreground">Or enter URL:</div>
          <Input {...register("imageUrl")} placeholder="https://..." />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Secondary Image (optional)</label>
        <div className="space-y-2">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleImageUpload(file, setUploadingImage2, setImage2Preview, (url) => setValue("imageUrl2", url), category ?? undefined);
            }}
            disabled={uploadingImage2}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm file:mr-4 file:rounded-md file:border-0 file:bg-primary file:px-4 file:py-2 file:text-sm file:font-medium file:text-primary-foreground hover:file:bg-primary/90"
          />
          {uploadingImage2 && <p className="text-xs text-muted-foreground">Uploading...</p>}
          {(image2Preview || imageUrl2) && (
            <div className="relative w-32 h-32 rounded-lg overflow-hidden border border-border">
              <img src={image2Preview || imageUrl2 || ""} alt="Preview" className="w-full h-full object-cover" />
            </div>
          )}
          <div className="text-xs text-muted-foreground">Or enter URL:</div>
          <Input {...register("imageUrl2")} placeholder="https://..." />
        </div>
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
        <p className="text-xs text-muted-foreground mt-1">Display: {category || "—"}</p>
      </div>
      <div className="space-y-2">
        <label className="block text-sm font-medium mb-1">Discount</label>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-muted-foreground mb-0.5">Original price (MRP)</label>
            <Input type="number" step="0.01" min={0} {...register("originalPrice", { valueAsNumber: true, setValueAs: (v) => (v === "" || Number.isNaN(v) ? undefined : v) })} placeholder="e.g. 999" />
          </div>
          <div>
            <label className="block text-xs text-muted-foreground mb-0.5">Discount %</label>
            <Input type="number" min={0} max={100} step={1} {...register("discountPercent", { valueAsNumber: true, setValueAs: (v) => (v === "" || Number.isNaN(v) ? undefined : v) })} placeholder="e.g. 20" />
          </div>
        </div>
        {typeof originalPrice === "number" && originalPrice > 0 && typeof discountPercent === "number" && discountPercent > 0 && (
          <p className="text-sm text-muted-foreground">
            Selling price: <strong className="text-foreground">{formatPrice(price)}</strong>
            {" "}({discountPercent}% off)
          </p>
        )}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Stock quantity</label>
          <Input type="number" min={0} {...register("stockQuantity", { valueAsNumber: true })} />
          {errors.stockQuantity && <p className="text-sm text-destructive mt-1">{errors.stockQuantity.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Low stock alert at</label>
          <Input type="number" min={0} {...register("lowStockThreshold", { valueAsNumber: true, setValueAs: (v) => (v === "" || Number.isNaN(v) ? undefined : v) })} placeholder="Optional" />
        </div>
      </div>
      <div className="flex gap-2">
        <Button type="submit" disabled={isSubmitting}>
          {productId ? "Update" : "Create"} product
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
