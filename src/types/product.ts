/** Color option with optional swatch image URL */
export interface ColorSwatch {
  name: string;
  imageUrl?: string | null;
}

/** Single spec line: either a label + value or just a label (e.g. "Ultra lightweight fabric") */
export interface ProductSpec {
  label: string;
  value?: string | null;
}

/** Structured product details for PDP (style id, origin, manufacturer, etc.) */
export interface ProductDetailInfo {
  styleId?: string | null;
  stockCode?: string | null;
  countryOfOrigin?: string | null;
  genericName?: string | null;
  quantity?: string | null;
  manufacturer?: string | null;
}

/** EMI option for display */
export interface ProductEmiInfo {
  amountPerMonth: number;
  months: number;
  ratePercent: number;
}

export interface Product {
  id: string;
  name: string;
  description?: string | null;
  price: number;
  /** Original price before discount; when set and > price, discount is shown */
  originalPrice?: number | null;
  /** Discount percentage 0–100; selling price = originalPrice * (1 - discountPercent/100) */
  discountPercent?: number | null;
  imageUrl?: string | null;
  imageUrl2?: string | null;
  images?: string[];
  category?: string | null;
  color?: string | null;
  pattern?: string | null;
  size?: string | null;
  colors?: string[];
  sizes?: string[];
  createdAt?: string;
  updatedAt?: string;
  /** Inventory */
  stockQuantity?: number;
  lowStockThreshold?: number | null;
  categoryId?: string | null;
  /** PDP extras */
  bestseller?: boolean;
  rating?: number | null;
  reviewCount?: number | null;
  brand?: string | null;
  breadcrumbs?: string[];
  colorSwatches?: ColorSwatch[];
  sizeChart?: string | null;
  specifications?: ProductSpec[];
  productDetails?: ProductDetailInfo | null;
  deliveryInfo?: string | null;
  returnPolicy?: string | null;
  emiInfo?: ProductEmiInfo | null;
}
