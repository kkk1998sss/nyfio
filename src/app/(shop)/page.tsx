import { productsData } from "@/lib/data/products";
import { HeroBanner } from "@/components/home/HeroBanner";
import { BestSellers } from "@/components/home/BestSellers";
import { TrustBadges } from "@/components/home/TrustBadges";
import { CollectionBlock } from "@/components/home/CollectionBlock";
import { ShopFromCollection } from "@/components/home/ShopFromCollection";

export const metadata = {
  title: "NYFIO | Trending Fashion — Best Sellers & New Arrivals",
  description:
    "Shop trending fashion at NYFIO. Best sellers, combo packs, new collection. Free shipping on orders above $50. Easy returns.",
};

export default async function HomePage() {
  const products = await productsData.getAll();

  return (
    <>
      <HeroBanner />
      <BestSellers products={products} />
      <TrustBadges />
      <CollectionBlock />
      <ShopFromCollection />
    </>
  );
}
