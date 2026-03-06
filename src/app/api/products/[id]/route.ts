import { NextResponse } from "next/server";
import { productsData } from "@/lib/data/products";
import { productSchema } from "@/schemas/product";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const product = await productsData.getById(id);
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json(product);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch product" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const parsed = productSchema.partial().safeParse({
      ...body,
      price: body.price != null ? (typeof body.price === "string" ? parseFloat(body.price) : body.price) : undefined,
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
    const product = await productsData.update(id, parsed.data);
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json(product);
  } catch {
    return NextResponse.json(
      { error: "Failed to update product" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const deleted = await productsData.delete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete product" },
      { status: 500 }
    );
  }
}
