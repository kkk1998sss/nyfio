/**
 * Nav bar menu: Inner wear, Under wear, Women under wear, Other.
 * Each has a hover dropdown with categories, sub-categories, and an image.
 */
export type NavCategory = {
  name: string;
  href: string;
  subCategories?: { name: string; href: string }[];
};

export type NavMenuItem = {
  label: string;
  href: string;
  imageUrl: string;
  imageAlt: string;
  categories: NavCategory[];
};

export const NAV_MENU_ITEMS: NavMenuItem[] = [
  {
    label: "Inner Wear",
    href: "/products?category=Innerwear",
    imageUrl: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=400&q=80",
    imageAlt: "Inner wear",
    categories: [
      {
        name: "Briefs",
        href: "/products?category=Underwear&q=brief",
        subCategories: [
          { name: "Classic Briefs", href: "/products?category=Underwear&q=classic+brief" },
          { name: "Low Rise", href: "/products?category=Underwear&q=low+rise" },
          { name: "High Waist", href: "/products?category=Underwear&q=high+waist" },
        ],
      },
      {
        name: "Boxers",
        href: "/products?category=Underwear&q=boxer",
        subCategories: [
          { name: "Classic Boxers", href: "/products?category=Underwear&q=boxer" },
          { name: "Boxer Briefs", href: "/products?category=Underwear&q=boxer+brief" },
        ],
      },
      {
        name: "Trunks",
        href: "/products?category=Underwear&q=trunk",
        subCategories: [
          { name: "Sport Trunks", href: "/products?category=Underwear&q=sport+trunk" },
          { name: "Everyday Trunks", href: "/products?category=Underwear&q=trunk" },
        ],
      },
    ],
  },
  {
    label: "Under Wear",
    href: "/products?category=Underwear",
    imageUrl: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&q=80",
    imageAlt: "Under wear",
    categories: [
      {
        name: "Cotton",
        href: "/products?category=Underwear&q=cotton",
        subCategories: [
          { name: "Cotton Briefs", href: "/products?category=Underwear&q=cotton+brief" },
          { name: "Cotton Boxers", href: "/products?category=Underwear&q=cotton+boxer" },
        ],
      },
      {
        name: "Modal",
        href: "/products?category=Underwear&q=modal",
        subCategories: [
          { name: "Modal Briefs", href: "/products?category=Underwear&q=modal" },
          { name: "Modal Trunks", href: "/products?category=Underwear&q=modal+trunk" },
        ],
      },
      {
        name: "Sport",
        href: "/products?category=Underwear&q=sport",
        subCategories: [
          { name: "Sport Briefs", href: "/products?category=Underwear&q=sport" },
          { name: "Moisture Wicking", href: "/products?category=Underwear&q=sport" },
        ],
      },
    ],
  },
  {
    label: "Women Under Wear",
    href: "/products?category=Women",
    imageUrl: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&q=80",
    imageAlt: "Women under wear",
    categories: [
      {
        name: "Briefs & Panties",
        href: "/products?category=Women",
        subCategories: [
          { name: "Hipster", href: "/products?category=Women&q=hipster" },
          { name: "Bikini", href: "/products?category=Women&q=bikini" },
          { name: "Thong", href: "/products?category=Women&q=thong" },
        ],
      },
      {
        name: "Bras & Bralettes",
        href: "/products?category=Women&q=bra",
        subCategories: [
          { name: "Everyday", href: "/products?category=Women&q=bra" },
          { name: "Sports", href: "/products?category=Women&q=sport+bra" },
        ],
      },
      {
        name: "Shapewear",
        href: "/products?category=Women&q=shapewear",
        subCategories: [
          { name: "Bodysuits", href: "/products?category=Women&q=shapewear" },
          { name: "Shorts", href: "/products?category=Women&q=shapewear+short" },
        ],
      },
    ],
  },
  {
    label: "Other",
    href: "/products",
    imageUrl: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&q=80",
    imageAlt: "Other categories",
    categories: [
      {
        name: "Accessories",
        href: "/products?category=Accessories",
        subCategories: [
          { name: "Socks", href: "/products?q=sock" },
          { name: "Bags", href: "/products?q=bag" },
        ],
      },
      {
        name: "New Arrivals",
        href: "/products?sort=price-asc",
        subCategories: [
          { name: "Latest", href: "/products" },
          { name: "Best Sellers", href: "/products" },
        ],
      },
      {
        name: "Offers",
        href: "/products",
        subCategories: [
          { name: "Sale", href: "/products" },
          { name: "Combo Packs", href: "/products?q=combo" },
        ],
      },
    ],
  },
];
