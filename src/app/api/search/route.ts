import { NextResponse } from "next/server";
import { productsData } from "@/lib/data/products";
import { dummyProducts } from "@/data/dummy-products";
import type { Product } from "@/types/product";

function searchProducts(products: Product[], q: string): Product[] {
  const term = q.trim().toLowerCase();
  if (!term) return products.slice(0, 10);
  return products.filter((p) => {
    const name = (p.name ?? "").toLowerCase();
    const desc = (p.description ?? "").toLowerCase();
    const cat = (p.category ?? "").toLowerCase();
    const color = (p.color ?? "").toLowerCase();
    const pattern = (p.pattern ?? "").toLowerCase();
    const size = (p.size ?? "").toLowerCase();
    return (
      name.includes(term) ||
      desc.includes(term) ||
      cat.includes(term) ||
      color.includes(term) ||
      pattern.includes(term) ||
      size.includes(term)
    );
  });
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q") ?? "";
    const products = await productsData.getAll();
    const list = products.length > 0 ? products : dummyProducts;
    const results = searchProducts(list, q);
    return NextResponse.json({ results: results.slice(0, 12) });
  } catch {
    return NextResponse.json({ results: [] });
  }
}
