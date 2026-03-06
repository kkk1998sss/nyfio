import { NextResponse } from "next/server";
import { productsData } from "@/lib/data/products";

export async function GET() {
  try {
    const options = await productsData.getFilterOptions();
    return NextResponse.json(options);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch filter options" },
      { status: 500 }
    );
  }
}
