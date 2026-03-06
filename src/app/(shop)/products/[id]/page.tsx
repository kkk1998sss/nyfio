import { ProductDetails } from "@/features/products/ProductDetails";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return {
    title: `Product ${id} | NYFIO`,
    description: "Product details",
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <section className="container mx-auto px-4 py-8">
      <ProductDetails productId={id} />
    </section>
  );
}
