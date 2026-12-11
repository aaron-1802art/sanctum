import type {
  CatalogResponse,
  CollectionSummary,
  ProductSummary,
} from "./types";
import { DEFAULT_STORE_CURRENCY } from "./currency";

/**
 * Phase 01 repository stubs.
 * Shopify Storefront API integration will replace these queries in Phase 02.
 * No products, prices, variants, or inventory are fabricated before live store connection.
 */
export async function getCatalogProducts(): Promise<
  CatalogResponse<ProductSummary>
> {
  return {
    items: [],
    status: "unreleased",
    currency: DEFAULT_STORE_CURRENCY,
    storefrontConnected: false,
    notice:
      "Catalog release pending. Pieces will appear once the inaugural drop is published.",
  };
}

export async function getFeaturedProducts(): Promise<
  CatalogResponse<ProductSummary>
> {
  return {
    items: [],
    status: "unreleased",
    currency: DEFAULT_STORE_CURRENCY,
    storefrontConnected: false,
    notice:
      "No garments are currently listed. Phase 02 connects live Shopify Storefront inventory in INR.",
  };
}

export async function getCollections(): Promise<
  CatalogResponse<CollectionSummary>
> {
  return {
    items: [],
    status: "unreleased",
    currency: DEFAULT_STORE_CURRENCY,
    storefrontConnected: false,
    notice:
      "Seasonal capsule index is in preparation. Visual frameworks are staged ahead of release.",
  };
}
