"use client";

import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";

interface SlideOverShellProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  eyebrow: string;
  side?: "left" | "right";
  children: ReactNode;
}

export function SlideOverShell({
  isOpen,
  onClose,
  title,
  eyebrow,
  side = "right",
  children,
}: SlideOverShellProps) {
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

  const initialX = side === "left" ? "-100%" : "100%";

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-pure-black/35 backdrop-blur-xs"
          />

          {/* Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ x: initialX }}
            animate={{ x: 0 }}
            exit={{ x: initialX }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className={[
              "relative z-10 flex h-full w-full max-w-md flex-col justify-between bg-pure-white text-pure-black",
              side === "left"
                ? "mr-auto border-r border-hairline"
                : "ml-auto border-l border-hairline",
            ].join(" ")}
          >
            <div className="flex items-center justify-between border-b border-hairline px-6 py-5">
              <div>
                <span className="micro-label text-pure-black/55 block">
                  {eyebrow}
                </span>
                <h2 className="font-ultra text-xl uppercase text-pure-black mt-0.5">
                  {title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={`Close ${title}`}
                className="inline-flex h-10 w-10 items-center justify-center border border-hairline text-pure-black transition-colors hover:border-pure-black hover:bg-pure-black hover:text-pure-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
