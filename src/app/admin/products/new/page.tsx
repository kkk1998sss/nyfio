import { ProductForm } from "@/features/admin/ProductForm";

export const metadata = {
  title: "New Product | NYFIO Admin",
};

export default function NewProductPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Create Product</h1>
      <ProductForm />
    </div>
  );
}
