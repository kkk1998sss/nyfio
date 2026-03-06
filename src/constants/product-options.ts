/** Default color options shown on product cards when product has no colors array */
export const DEFAULT_COLORS = [
  "Black",
  "White",
  "Navy",
  "Grey",
  "Red",
  "Blue",
  "Beige",
];

/** Default size options shown on product cards when product has no sizes array */
export const DEFAULT_SIZES = ["S", "M", "L", "XL", "XXL"];

/** Map color names to hex for filled circle swatches */
export const COLOR_HEX: Record<string, string> = {
  Black: "#1a1a1a",
  White: "#f5f5f5",
  Navy: "#1e3a5f",
  Grey: "#9ca3af",
  Gray: "#9ca3af",
  Red: "#dc2626",
  Blue: "#2563eb",
  Beige: "#d4b896",
  Assorted: "linear-gradient(135deg, #dc2626 0%, #2563eb 50%, #1a1a1a 100%)",
};
