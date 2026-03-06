import { NextResponse } from "next/server";
import { productsData } from "@/lib/data/products";
import { productSchema } from "@/schemas/product";

export async function GET() {
  try {
    const products = await productsData.getAll();
    return NextResponse.json(products);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = productSchema.safeParse({
      ...body,
      price: typeof body.price === "string" ? parseFloat(body.price) : body.price,
      originalPrice: body.originalPrice != null ? (typeof body.originalPrice === "string" ? parseFloat(body.originalPrice) : body.originalPrice) : undefined,
      stockQuantity: body.stockQuantity != null ? (typeof body.stockQuantity === "string" ? parseInt(body.stockQuantity, 10) : body.stockQuantity) : undefined,
      lowStockThreshold: body.lowStockThreshold != null ? (typeof body.lowStockThreshold === "string" ? parseInt(body.lowStockThreshold, 10) : body.lowStockThreshold) : undefined,
    });
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }
    const product = await productsData.create(parsed.data);
    return NextResponse.json(product, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}
