"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type { ProductSize, SanctumProduct } from "@/lib/store/products";

export interface BagItem {
  product: SanctumProduct;
  size: ProductSize;
  quantity: number;
}

export type ActiveDrawer =
  | "bag"
  | "search"
  | "account"
  | "size-guide"
  | "shop-the-look"
  | null;

interface BagContextValue {
  items: BagItem[];
  totalCount: number;
  subtotalInr: number;
  activeDrawer: ActiveDrawer;
  openDrawer: (drawer: Exclude<ActiveDrawer, null>) => void;
  closeDrawer: () => void;
  addItem: (product: SanctumProduct, size: ProductSize) => void;
  updateQuantity: (productId: string, size: ProductSize, delta: number) => void;
  removeItem: (productId: string, size: ProductSize) => void;
  clearBag: () => void;
}

const BagContext = createContext<BagContextValue | undefined>(undefined);

export function BagProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [activeDrawer, setActiveDrawer] = useState<ActiveDrawer>(null);

  const openDrawer = useCallback((drawer: Exclude<ActiveDrawer, null>) => {
    setActiveDrawer(drawer);
  }, []);

  const closeDrawer = useCallback(() => {
    setActiveDrawer(null);
  }, []);

  const addItem = useCallback((product: SanctumProduct, size: ProductSize) => {
    setItems((prev) => {
      const idx = prev.findIndex(
        (entry) => entry.product.id === product.id && entry.size === size
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { product, size, quantity: 1 }];
    });
  }, []);

  const updateQuantity = useCallback(
    (productId: string, size: ProductSize, delta: number) => {
      setItems((prev) =>
        prev
          .map((entry) =>
            entry.product.id === productId && entry.size === size
              ? { ...entry, quantity: entry.quantity + delta }
              : entry
          )
          .filter((entry) => entry.quantity > 0)
      );
    },
    []
  );

  const removeItem = useCallback((productId: string, size: ProductSize) => {
    setItems((prev) =>
      prev.filter(
        (entry) => !(entry.product.id === productId && entry.size === size)
      )
    );
  }, []);

  const clearBag = useCallback(() => {
    setItems([]);
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotalInr = useMemo(
    () => items.reduce((sum, item) => sum + item.product.priceInr * item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      totalCount,
      subtotalInr,
      activeDrawer,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearBag,
    }),
    [
      items,
      totalCount,
      subtotalInr,
      activeDrawer,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearBag,
    ]
  );

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag(): BagContextValue {
  const ctx = useContext(BagContext);
  if (!ctx) {
    throw new Error("useBag must be used within a BagProvider");
  }
  return ctx;
}
