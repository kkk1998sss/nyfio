import Image from "next/image";
import type { Product } from "@/types/product";

interface ProductImageProps {
  product: Product;
  fill?: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

const PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect fill='%231f1f1f' width='400' height='400'/%3E%3Ctext fill='%23737373' font-family='sans-serif' font-size='18' x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle'%3ENo image%3C/text%3E%3C/svg%3E";

export function ProductImage({
  product,
  fill = true,
  className = "object-cover",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
}: ProductImageProps) {
  const src = product.imageUrl || PLACEHOLDER;

  return (
    <Image
      src={src}
      alt={product.name}
      fill={fill}
      className={className}
      sizes={sizes}
      priority={priority}
      unoptimized={!product.imageUrl || product.imageUrl.startsWith("data:")}
    />
  );
}
