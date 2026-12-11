export type ProductSize = "S" | "M" | "L" | "XL" | "XXL";

export const PRODUCT_SIZES: ProductSize[] = ["S", "M", "L", "XL", "XXL"];

export interface SanctumProduct {
  id: string;
  title: string;
  priceInr: number;
  studioImage: string;
  hoverImage: string;
  galleryImages: { label: string; src: string }[];
  section: "capsule" | "edit";
  badge: string;
  colorway: string;
  fabricWeight: string;
  fit: string;
  description: string;
  careSpecs: string[];
}

export const DENIM_CAPSULE_PRODUCTS: SanctumProduct[] = [
  {
    id: "denim-patch-tee-black",
    title: "Denim Patch Oversized Tee — Black",
    priceInr: 1299,
    studioImage: "/images/products/tee-black-front.png",
    hoverImage: "/images/lookbook/laundromat-overhead.png",
    galleryImages: [
      { label: "Studio Front", src: "/images/products/tee-black-front.png" },
      { label: "Lookbook", src: "/images/lookbook/laundromat-overhead.png" },
      { label: "Front & Back Spec", src: "/images/products/tee-black-flatlay.png" },
    ],
    section: "capsule",
    badge: "NEW",
    colorway: "Washed Black / Raw Indigo",
    fabricWeight: "240 GSM Combed Cotton",
    fit: "Boxy Drop-Shoulder Oversized",
    description:
      "Cut from custom-milled 240 GSM combed cotton jersey with a relaxed boxy silhouette, thick ribbed crew collar, and our signature oval indigo denim twill chest patch finished with saddle stitching.",
    careSpecs: [
      "100% heavy combed cotton jersey (240 GSM)",
      "Stitched raw indigo denim oval appliqué with tan woven tab",
      "Cold gentle machine wash inside out; do not tumble dry",
    ],
  },
  {
    id: "denim-patch-tee-white",
    title: "Denim Patch Oversized Tee — White",
    priceInr: 1299,
    studioImage: "/images/products/tee-white-front.png",
    hoverImage: "/images/lookbook/studio-white-front.png",
    galleryImages: [
      { label: "Studio Front", src: "/images/products/tee-white-front.png" },
      { label: "Lookbook Front", src: "/images/lookbook/studio-white-front.png" },
      { label: "Lookbook Back", src: "/images/lookbook/studio-white-back.png" },
    ],
    section: "capsule",
    badge: "NEW",
    colorway: "Optical White / Raw Indigo",
    fabricWeight: "240 GSM Combed Cotton",
    fit: "Boxy Drop-Shoulder Oversized",
    description:
      "Crisp optical white 240 GSM heavyweight tee featuring dropped shoulders, structured drape, and a centered raw indigo denim SANCTUM patch.",
    careSpecs: [
      "100% heavy combed cotton jersey (240 GSM)",
      "Pre-shrunk enzyme wash for zero-twist durability",
      "Cold gentle wash with like colors",
    ],
  },
  {
    id: "denim-patch-tee-crimson",
    title: "Denim Patch Oversized Tee — Crimson",
    priceInr: 1299,
    studioImage: "/images/products/tee-red-front.png",
    hoverImage: "/images/lookbook/plaster-red.png",
    galleryImages: [
      { label: "Studio Front", src: "/images/products/tee-red-front.png" },
      { label: "Lookbook", src: "/images/lookbook/plaster-red.png" },
      { label: "Front & Back Spec", src: "/images/products/tee-red-flatlay.png" },
    ],
    section: "capsule",
    badge: "NEW",
    colorway: "Deep Crimson / Raw Indigo",
    fabricWeight: "240 GSM Combed Cotton",
    fit: "Boxy Drop-Shoulder Oversized",
    description:
      "Garment-dyed crimson heavyweight jersey contrasted against our signature indigo twill chest patch and amber saddle-stitch tab.",
    careSpecs: [
      "100% heavy combed cotton jersey (240 GSM)",
      "Thick 1.2-inch high-density ribbed collar",
      "Wash cold separately on first cycle",
    ],
  },
  {
    id: "denim-capsule-3pack",
    title: "Denim Capsule 3-Pack Archive",
    priceInr: 3499,
    studioImage: "/images/products/trio-rack.png",
    hoverImage: "/images/lookbook/hero-laundromat.png",
    galleryImages: [
      { label: "3-Pack Bundle", src: "/images/products/trio-rack.png" },
      { label: "Black Edition", src: "/images/products/tee-black-front.png" },
      { label: "White Edition", src: "/images/products/tee-white-front.png" },
      { label: "Crimson Edition", src: "/images/products/tee-red-front.png" },
    ],
    section: "capsule",
    badge: "NEW",
    colorway: "Black / White / Crimson",
    fabricWeight: "240 GSM Combed Cotton",
    fit: "Boxy Drop-Shoulder Oversized",
    description:
      "Complete collector set featuring all three Drop 01 Denim Capsule colorways—Washed Black, Optical White, and Deep Crimson—in matching selected size.",
    careSpecs: [
      "Includes all 3 Denim Patch Oversized Tees",
      "Numbered Drop 01 archival garment packaging",
      "Save ₹398 compared to individual pieces",
    ],
  },
];

export const STUDIO_EDIT_PRODUCTS: SanctumProduct[] = [
  {
    id: "indigo-patch-black-spec",
    title: "Indigo Patch Tee — Black (Front & Back Spec)",
    priceInr: 1299,
    studioImage: "/images/products/tee-black-flatlay.png",
    hoverImage: "/images/lookbook/hero-laundromat.png",
    galleryImages: [
      { label: "Flat-Lay Spec", src: "/images/products/tee-black-flatlay.png" },
      { label: "Studio Front", src: "/images/products/tee-black-front.png" },
      { label: "Campaign View", src: "/images/lookbook/hero-laundromat.png" },
    ],
    section: "edit",
    badge: "NEW",
    colorway: "Washed Black",
    fabricWeight: "240 GSM Combed Cotton",
    fit: "Boxy Drop-Shoulder Oversized",
    description:
      "Full front-and-back architectural spec of the Washed Black Indigo Patch tee, showcasing clean back drape and double-needle hem finishing.",
    careSpecs: [
      "Double-needle sleeve and bottom hems",
      "Zero-twist 240 GSM cotton jersey",
      "Cold machine wash, hang dry in shade",
    ],
  },
  {
    id: "indigo-patch-crimson-spec",
    title: "Indigo Patch Tee — Crimson (Front & Back Spec)",
    priceInr: 1299,
    studioImage: "/images/products/tee-red-flatlay.png",
    hoverImage: "/images/lookbook/plaster-red.png",
    galleryImages: [
      { label: "Flat-Lay Spec", src: "/images/products/tee-red-flatlay.png" },
      { label: "Studio Front", src: "/images/products/tee-red-front.png" },
      { label: "Lookbook", src: "/images/lookbook/plaster-red.png" },
    ],
    section: "edit",
    badge: "NEW",
    colorway: "Deep Crimson",
    fabricWeight: "240 GSM Combed Cotton",
    fit: "Boxy Drop-Shoulder Oversized",
    description:
      "Studio flat-lay specification of the Deep Crimson edition highlighting its structured shoulder seam and clean rear profile.",
    careSpecs: [
      "100% heavy combed cotton jersey (240 GSM)",
      "Stitched indigo denim chest appliqué",
      "Cold gentle wash inside out",
    ],
  },
  {
    id: "blank-heavyweight-white-back",
    title: "Blank Heavyweight Back-Print Base — White",
    priceInr: 1199,
    studioImage: "/images/lookbook/studio-white-back.png",
    hoverImage: "/images/lookbook/studio-white-front.png",
    galleryImages: [
      { label: "Back Silhouette", src: "/images/lookbook/studio-white-back.png" },
      { label: "Front Silhouette", src: "/images/lookbook/studio-white-front.png" },
      { label: "Studio Front", src: "/images/products/tee-white-front.png" },
    ],
    section: "edit",
    badge: "NEW",
    colorway: "Optical White",
    fabricWeight: "240 GSM Combed Cotton",
    fit: "Boxy Drop-Shoulder Oversized",
    description:
      "Minimalist studio-cut white tee engineered for an architectural boxy drape across the upper back and dropped shoulder line.",
    careSpecs: [
      "240 GSM heavyweight combed cotton",
      "Reinforced shoulder-to-shoulder tape",
      "Cold wash, warm iron on reverse",
    ],
  },
];

export const ALL_PRODUCTS: SanctumProduct[] = [
  ...DENIM_CAPSULE_PRODUCTS,
  ...STUDIO_EDIT_PRODUCTS,
];

export interface SizeChartRow {
  size: ProductSize;
  chestCm: number;
  lengthCm: number;
  shoulderCm: number;
  chestIn: number;
  lengthIn: number;
  shoulderIn: number;
}

export const BOXY_TEE_SIZE_GUIDE: SizeChartRow[] = [
  { size: "S", chestCm: 114, lengthCm: 69, shoulderCm: 54, chestIn: 44.9, lengthIn: 27.2, shoulderIn: 21.3 },
  { size: "M", chestCm: 120, lengthCm: 72, shoulderCm: 56, chestIn: 47.2, lengthIn: 28.3, shoulderIn: 22.0 },
  { size: "L", chestCm: 126, lengthCm: 74, shoulderCm: 58, chestIn: 49.6, lengthIn: 29.1, shoulderIn: 22.8 },
  { size: "XL", chestCm: 132, lengthCm: 77, shoulderCm: 60, chestIn: 52.0, lengthIn: 30.3, shoulderIn: 23.6 },
  { size: "XXL", chestCm: 138, lengthCm: 79, shoulderCm: 62, chestIn: 54.3, lengthIn: 31.1, shoulderIn: 24.4 },
];

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
