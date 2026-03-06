import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const dummyProducts = [
  {
    name: "Classic Cotton Briefs (Pack of 3)",
    description: "Soft cotton briefs for everyday comfort. Breathable fabric, secure fit. Easy care, durable stitching. Ideal for daily wear.",
    price: 899,
    imageUrl: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=600&q=80",
    imageUrl2: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
    category: "Underwear",
    color: "Black",
    pattern: "Solid",
    size: "M",
  },
  {
    name: "Premium Boxer Shorts",
    description: "Relaxed fit boxer shorts in premium cotton. Perfect for lounging. Soft waistband, roomy leg.",
    price: 649,
    imageUrl: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
    imageUrl2: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=600&q=80",
    category: "Underwear",
    color: "Navy",
    pattern: "Solid",
    size: "L",
  },
  {
    name: "Sport Trunk - Grey",
    description: "Lightweight, moisture-wicking trunk for active wear. Stays in place. Quick-dry, no ride-up.",
    price: 749,
    imageUrl: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=600&q=80",
    imageUrl2: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&q=80",
    category: "Underwear",
    color: "Grey",
    pattern: "Solid",
    size: "M",
  },
  {
    name: "Printed Boxer Briefs",
    description: "Fun printed boxer briefs. Soft stretch fabric, all-day comfort. Unique designs, great fit.",
    price: 549,
    imageUrl: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",
    imageUrl2: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&q=80",
    category: "Underwear",
    color: "Blue",
    pattern: "Printed",
    size: "S",
  },
  {
    name: "Striped Cotton Brief",
    description: "Classic striped brief in breathable cotton. Timeless style. Comfortable waist, lasting quality.",
    price: 499,
    imageUrl: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&q=80",
    imageUrl2: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",
    category: "Underwear",
    color: "White",
    pattern: "Striped",
    size: "M",
  },
  {
    name: "Luxury Modal Trunk",
    description: "Ultra-soft modal fabric trunk. Smooth finish, premium feel. Eco-friendly modal, tagless design.",
    price: 1099,
    imageUrl: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&q=80",
    imageUrl2: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=600&q=80",
    category: "Underwear",
    color: "Black",
    pattern: "Solid",
    size: "L",
  },
  {
    name: "Combo Pack - 5 Assorted",
    description: "Best value: 5 assorted briefs in mixed colors. Cotton blend. One pack, multiple options.",
    price: 1999,
    imageUrl: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",
    imageUrl2: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80",
    category: "Underwear",
    color: "Blue",
    pattern: "Solid",
    size: "M",
  },
  {
    name: "Checked Boxer Shorts",
    description: "Casual checked pattern boxers. Lightweight and comfortable. Perfect for weekend wear.",
    price: 599,
    imageUrl: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&q=80",
    imageUrl2: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",
    category: "Underwear",
    color: "Beige",
    pattern: "Checked",
    size: "XL",
  },
  {
    name: "Red Sport Brief",
    description: "Bold red sport brief. Quick-dry fabric for gym and travel. Supportive fit, breathable.",
    price: 699,
    imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
    imageUrl2: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=600&q=80",
    category: "Underwear",
    color: "Red",
    pattern: "Solid",
    size: "M",
  },
  {
    name: "Everyday White Brief (Pack of 2)",
    description: "Essential white briefs. Clean, simple, comfortable. Everyday essential, great value.",
    price: 449,
    imageUrl: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80",
    imageUrl2: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=600&q=80",
    category: "Underwear",
    color: "White",
    pattern: "Solid",
    size: "S",
  },
];

async function main() {
  console.log("Seeding dummy products...");
  const existing = await prisma.product.count();
  if (existing > 0) {
    console.log(`Database already has ${existing} products. Clearing and reseeding.`);
    await prisma.cartItem.deleteMany({});
    await prisma.orderItem.deleteMany({});
    await prisma.product.deleteMany({});
  }
  await prisma.product.createMany({ data: dummyProducts });
  console.log(`Created ${dummyProducts.length} dummy products.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
