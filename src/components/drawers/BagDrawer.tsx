"use client";

import React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { useBag } from "@/lib/bag/BagContext";
import { formatInr } from "@/lib/store/products";
import { EDITORIAL_EASE } from "@/lib/motion/editorial";

interface BagDrawerProps {
  onProceedToCheckout: () => void;
}

export function BagDrawer({ onProceedToCheckout }: BagDrawerProps) {
  const {
    items,
    totalCount,
    subtotalInr,
    activeDrawer,
    closeDrawer,
    updateQuantity,
    removeItem,
  } = useBag();

  const isOpen = activeDrawer === "bag";

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          key="bag-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 flex justify-end bg-black/42 backdrop-blur-xs will-change-opacity"
          onClick={closeDrawer}
        >
          <motion.aside
            key="bag-panel"
            initial={{ x: "100%" }}
            animate={{
              x: "0%",
              transition: { duration: 0.38, ease: EDITORIAL_EASE },
            }}
            exit={{
              x: "100%",
              transition: { duration: 0.3, ease: EDITORIAL_EASE },
            }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[420px] h-full bg-white text-[#111111] flex flex-col justify-between shadow-2xl will-change-transform"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#EBEBEB] flex items-center justify-between">
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em]">
                Shopping Bag ({totalCount})
              </h2>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close Shopping Bag"
                className="p-1 text-[#555555] hover:text-[#111111] cursor-pointer"
              >
                <X size={18} strokeWidth={1.6} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <p className="font-editorial text-[24px] text-[#111111] mb-2">
                    Your bag is empty
                  </p>
                  <p className="text-[12px] text-[#777777] max-w-[240px]">
                    Select any size from The Denim Capsule or Studio Edit to add pieces.
                  </p>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {items.map((item) => {
                    const isCutout =
                      item.product.studioImage.includes("/images/products/");

                    return (
                      <motion.div
                        layout
                        key={`${item.product.id}-${item.size}`}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 24 }}
                        transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                        className="flex gap-4 pb-5 border-b border-[#F2F2F2] will-change-[transform,opacity]"
                      >
                        <div className="relative w-20 h-24 bg-[#F5F5F5] shrink-0 overflow-hidden">
                          <Image
                            src={item.product.studioImage}
                            alt={item.product.title}
                            fill
                            unoptimized={true}
                            sizes="80px"
                            className={
                              isCutout
                                ? "object-contain p-2"
                                : "object-cover object-top"
                            }
                          />
                        </div>

                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-[12px] font-medium text-[#111111] leading-snug">
                                {item.product.title}
                              </h3>
                              <button
                                type="button"
                                onClick={() =>
                                  removeItem(item.product.id, item.size)
                                }
                                aria-label={`Remove ${item.product.title}`}
                                className="text-[#999999] hover:text-[#111111] cursor-pointer"
                              >
                                <Trash2 size={14} strokeWidth={1.5} />
                              </button>
                            </div>
                            <p className="text-[11px] text-[#777777] mt-1">
                              Size: {item.size}
                            </p>
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center border border-[#E5E5E5] rounded-full px-2 py-1 gap-3">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.product.id, item.size, -1)
                                }
                                aria-label="Decrease quantity"
                                className="text-[#555555] hover:text-[#111111] cursor-pointer"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="text-[11px] font-medium tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.product.id, item.size, 1)
                                }
                                aria-label="Increase quantity"
                                className="text-[#555555] hover:text-[#111111] cursor-pointer"
                              >
                                <Plus size={12} />
                              </button>
                            </div>

                            <p className="text-[12px] font-medium tabular-nums">
                              {formatInr(item.product.priceInr * item.quantity)}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-[#EBEBEB] bg-white space-y-4">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="text-[#777777]">Shipping</span>
                  <span className="text-[#111111] font-medium">Complimentary</span>
                </div>
                <div className="flex items-center justify-between text-[13px] font-semibold">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatInr(subtotalInr)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    closeDrawer();
                    onProceedToCheckout();
                  }}
                  className="w-full rounded-full bg-[#111111] text-white py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  PROCEED TO CHECKOUT
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
