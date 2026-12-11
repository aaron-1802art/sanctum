export type CurrencyCode = "INR";

export interface Money {
  amount: string;
  currencyCode: CurrencyCode;
}

export interface StorefrontMedia {
  url: string;
  altText: string | null;
  width: number;
  height: number;
}

export interface ProductSummary {
  id: string;
  handle: string;
  title: string;
  subtitle?: string;
  availableForSale: boolean;
  priceRange: {
    minVariantPrice: Money;
    maxVariantPrice: Money;
  };
  featuredImage: StorefrontMedia | null;
}

export interface CollectionSummary {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: StorefrontMedia | null;
}

export type CatalogStatus = "unreleased" | "ready" | "error";

export interface CatalogResponse<T> {
  items: T[];
  status: CatalogStatus;
  currency: CurrencyCode;
  storefrontConnected: boolean;
  notice: string;
}
