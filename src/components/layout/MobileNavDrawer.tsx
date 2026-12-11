"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { X, ArrowUpRight } from "lucide-react";
import { BRAND_META, PRIMARY_NAV_ITEMS } from "@/lib/navigation";
import { Wordmark } from "@/components/editorial/Wordmark";

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

export function MobileNavDrawer({
  isOpen,
  onClose,
  pathname,
}: MobileNavDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-canvas px-5 py-5 md:hidden"
        >
          <div className="flex items-center justify-between hairline-b pb-4">
            <Link
              href="/"
              onClick={onClose}
              aria-label="SANCTUM Home"
              className="py-1"
            >
              <Wordmark size="sm" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 border border-stone/35 px-3 label-archival text-bone transition-colors hover:border-bone"
            >
              <span>Close</span>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile Primary" className="my-auto py-8">
            <ul className="flex flex-col divide-y divide-stone/20 border-y border-stone/20">
              {PRIMARY_NAV_ITEMS.map((item, idx) => {
                const isActive =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.25,
                      delay: 0.04 * idx,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="flex items-center justify-between py-5 min-h-[64px]"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="label-archival text-stone">
                          {item.index}
                        </span>
                        <span
                          className={`display-heading text-4xl ${
                            isActive ? "text-bone" : "text-bone/80"
                          }`}
                        >
                          {item.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="editorial-serif italic text-sm text-muted hidden sm:inline">
                          {item.description}
                        </span>
                        <ArrowUpRight
                          className={`h-4 w-4 ${
                            isActive ? "text-bone" : "text-stone"
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          <div className="flex flex-col gap-2 pt-4 hairline-t">
            <div className="flex items-center justify-between">
              <span className="label-archival text-stone">
                {BRAND_META.archiveCode}
              </span>
              <span className="label-archival text-stone">
                CURRENCY // {BRAND_META.currency}
              </span>
            </div>
            <p className="editorial-serif italic text-sm text-muted">
              {BRAND_META.tagline}
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
