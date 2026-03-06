"use client";

import { useCartStore } from "@/store/cart-store";

interface CartButtonProps {
  onOpenCart: () => void;
}

export function CartButton({ onOpenCart }: CartButtonProps) {
  const itemCount = useCartStore((s) =>
    s.items.reduce((acc, i) => acc + i.quantity, 0)
  );

  return (
    <button
      type="button"
      onClick={onOpenCart}
      className="relative rounded-md p-2 text-foreground/80 hover:bg-muted hover:text-foreground transition-colors"
      aria-label="Open cart"
    >
      <svg
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
      {itemCount > 0 && (
        <span
          key={itemCount}
          className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent text-white text-xs font-bold flex items-center justify-center animate-cart-count-bump"
        >
          {itemCount}
        </span>
      )}
    </button>
  );
}
