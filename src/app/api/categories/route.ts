import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { categoriesData } from "@/lib/data/categories";

export async function GET() {
  try {
    const list = await categoriesData.getAll();
    return NextResponse.json(list);
  } catch {
    return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const slug = typeof body.slug === "string" ? body.slug.trim() : name.toLowerCase().replace(/\s+/g, "-");
    const description = typeof body.description === "string" ? body.description.trim() : null;
    if (!name) return NextResponse.json({ error: "Name is required" }, { status: 400 });
    const category = await categoriesData.create({ name, slug: slug || name, description });
    return NextResponse.json(category, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create category" }, { status: 500 });
  }
}
