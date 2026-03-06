import Link from "next/link";

export function PromoBar() {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="container mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 py-2.5 text-center text-sm">
        <span>Free Shipping on Orders Above $50</span>
        <span className="hidden opacity-70 sm:inline">|</span>
        <Link
          href="/products"
          className="font-medium underline underline-offset-4 hover:no-underline"
        >
          Easy Checkout &amp; Free Shipping — Shop Now
        </Link>
      </div>
    </div>
  );
}
