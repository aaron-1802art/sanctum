"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, X } from "lucide-react";
import { useBag, type BagItem } from "@/lib/bag/BagContext";
import { formatInr } from "@/lib/store/products";
import { EDITORIAL_EASE } from "@/lib/motion/editorial";

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
}

interface ConfirmedOrder {
  orderNumber: string;
  customerName: string;
  cityPin: string;
  paymentMethod: "UPI" | "CARD" | "COD";
  items: BagItem[];
  totalInr: number;
}

export function CheckoutModal({ open, onClose }: CheckoutModalProps) {
  const { items, subtotalInr, clearBag } = useBag();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [cityPin, setCityPin] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"UPI" | "CARD" | "COD">(
    "UPI"
  );
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(
    null
  );

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    setConfirmedOrder({
      orderNumber: `#SNC-${randomDigits}`,
      customerName: fullName.trim() || "SANCTUM Client",
      cityPin: cityPin.trim(),
      paymentMethod,
      items: [...items],
      totalInr: subtotalInr,
    });
    clearBag();
  };

  const handleClose = () => {
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <AnimatePresence mode="wait">
      {open && (
        <motion.div
          key="checkout-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/42 backdrop-blur-sm p-4 will-change-opacity"
          onClick={handleClose}
        >
          <motion.div
            key="checkout-modal"
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.985 }}
            transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[540px] bg-white text-[#111111] p-6 md:p-8 shadow-2xl max-h-[90vh] overflow-y-auto will-change-[transform,opacity]"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#EBEBEB] mb-6">
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em]">
                {confirmedOrder ? "Order Confirmation" : "Checkout Summary"}
              </h2>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close Checkout"
                className="p-1 text-[#555555] hover:text-[#111111] cursor-pointer"
              >
                <X size={18} strokeWidth={1.6} />
              </button>
            </div>

            {confirmedOrder ? (
              <div className="py-4 space-y-6">
                <div className="text-center space-y-2">
                  <div className="w-11 h-11 rounded-full bg-[#111111] text-white flex items-center justify-center mx-auto mb-3">
                    <Check size={20} strokeWidth={1.8} />
                  </div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#777777]">
                    ORDER {confirmedOrder.orderNumber}
                  </p>
                  <h3 className="font-editorial text-[30px] leading-tight">
                    Thank you, {confirmedOrder.customerName}
                  </h3>
                  <p className="text-[12px] text-[#555555]">
                    Dispatching to {confirmedOrder.cityPin} • Payment:{" "}
                    {confirmedOrder.paymentMethod}
                  </p>
                </div>

                {/* Itemized INR Summary */}
                <div className="bg-[#F5F5F5] p-5 space-y-2.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#777777] mb-1">
                    Itemized Summary
                  </p>
                  {confirmedOrder.items.map((item) => (
                    <div
                      key={`${item.product.id}-${item.size}`}
                      className="flex items-center justify-between text-[12px]"
                    >
                      <span className="text-[#111111]">
                        {item.product.title} ({item.size}) × {item.quantity}
                      </span>
                      <span className="font-medium tabular-nums">
                        {formatInr(item.product.priceInr * item.quantity)}
                      </span>
                    </div>
                  ))}
                  <div className="pt-3 border-t border-[#E2E2E2] flex items-center justify-between text-[13px] font-semibold">
                    <span>Total Paid (INR)</span>
                    <span className="tabular-nums">
                      {formatInr(confirmedOrder.totalInr)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full rounded-full bg-[#111111] text-white py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  CONTINUE SHOPPING
                </button>
              </div>
            ) : (
              <form onSubmit={handlePlaceOrder} className="space-y-6">
                {/* Items summary */}
                <div className="space-y-2.5 bg-[#F5F5F5] p-4">
                  {items.map((item) => (
                    <div
                      key={`${item.product.id}-${item.size}`}
                      className="flex items-center justify-between text-[12px]"
                    >
                      <span className="text-[#111111]">
                        {item.product.title} ({item.size}) × {item.quantity}
                      </span>
                      <span className="font-medium tabular-nums">
                        {formatInr(item.product.priceInr * item.quantity)}
                      </span>
                    </div>
                  ))}
                  <div className="pt-2.5 border-t border-[#E5E5E5] flex items-center justify-between text-[13px] font-semibold">
                    <span>Total (INR)</span>
                    <span className="tabular-nums">{formatInr(subtotalInr)}</span>
                  </div>
                </div>

                {/* Shipping Details */}
                <div className="space-y-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em]">
                    Shipping Details
                  </p>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full border border-[#E2E2E2] px-3.5 py-2.5 text-[12px] focus:outline-none focus:border-[#111111]"
                  />
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone Number"
                    className="w-full border border-[#E2E2E2] px-3.5 py-2.5 text-[12px] focus:outline-none focus:border-[#111111]"
                  />
                  <input
                    required
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Shipping Address"
                    className="w-full border border-[#E2E2E2] px-3.5 py-2.5 text-[12px] focus:outline-none focus:border-[#111111]"
                  />
                  <input
                    required
                    type="text"
                    value={cityPin}
                    onChange={(e) => setCityPin(e.target.value)}
                    placeholder="City / PIN Code"
                    className="w-full border border-[#E2E2E2] px-3.5 py-2.5 text-[12px] focus:outline-none focus:border-[#111111]"
                  />
                </div>

                {/* Payment Options */}
                <div className="space-y-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em]">
                    Payment Method
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: "UPI", label: "UPI" },
                        { id: "CARD", label: "Card" },
                        { id: "COD", label: "Cash on Delivery" },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPaymentMethod(opt.id)}
                        className={`py-2.5 px-2 text-[11px] font-medium rounded-full transition-colors cursor-pointer ${
                          paymentMethod === opt.id
                            ? "bg-[#111111] text-white"
                            : "bg-[#F5F5F5] text-[#111111]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#111111] text-white py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  COMPLETE ORDER — {formatInr(subtotalInr)}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
