import { NextResponse } from "next/server";
import { cartService } from "@/services/cart";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get("sessionId");
    if (!sessionId) {
      return NextResponse.json({ error: "Session required" }, { status: 400 });
    }
    const cart = await cartService.getCart(sessionId);
    return NextResponse.json(cart);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to get cart" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const cart = await cartService.addItem(body);
    return NextResponse.json(cart);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to add to cart" },
      { status: 500 }
    );
  }
}
