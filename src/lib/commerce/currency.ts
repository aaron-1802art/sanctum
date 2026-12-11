import type { CurrencyCode, Money } from "./types";

export const DEFAULT_STORE_CURRENCY: CurrencyCode = "INR";

/**
 * Formats a Storefront API Money object for the Indian Rupee store locale.
 * Prepared for Phase 02 Shopify Storefront integration.
 */
export function formatMoney(money: Money): string {
  const numericAmount = Number.parseFloat(money.amount);
  if (!Number.isFinite(numericAmount)) {
    return "₹0";
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: money.currencyCode,
    maximumFractionDigits: numericAmount % 1 === 0 ? 0 : 2,
  }).format(numericAmount);
}
