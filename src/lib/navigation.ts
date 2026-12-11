export interface NavItem {
  label: string;
  href: string;
  index: string;
  description: string;
}

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  {
    label: "Shop",
    href: "/shop",
    index: "01",
    description: "Garments & seasonal editions",
  },
  {
    label: "Collections",
    href: "/collections",
    index: "02",
    description: "Capsules & uniform studies",
  },
  {
    label: "Archive",
    href: "/archive",
    index: "03",
    description: "Visual research & graphic plates",
  },
  {
    label: "About",
    href: "/about",
    index: "04",
    description: "Label thesis & construction ethos",
  },
] as const;

export const BRAND_META = {
  name: "SANCTUM",
  phase: "PHASE 01",
  archiveCode: "ARC-00 // UNIFORM STUDY",
  currency: "INR" as const,
  tagline: "Dark luxury × vintage athletic heritage.",
} as const;
