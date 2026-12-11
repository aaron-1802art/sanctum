"use client";

import React from "react";
import Image from "next/image";
import { useBag } from "@/lib/bag/BagContext";

export function StoreFooter() {
  const { openDrawer } = useBag();

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="w-full bg-white text-[#111111] border-t border-[#EBEBEB] py-14 px-5 md:px-10">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <Image
            src="/images/sanctum-logo-black.png"
            alt="SANCTUM"
            width={118}
            height={14}
            unoptimized
            className="h-[14px] w-auto object-contain mb-3"
          />
          <p className="text-[11px] text-[#777777]">
            Worldwide Express Shipping • Free Shipping Across India
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-[11px] font-medium uppercase tracking-[0.12em] text-[#555555]">
          <button
            type="button"
            onClick={() => scrollTo("#denim-capsule")}
            className="hover:text-[#111111] transition-colors cursor-pointer"
          >
            Denim Capsule
          </button>
          <button
            type="button"
            onClick={() => scrollTo("#studio-edit")}
            className="hover:text-[#111111] transition-colors cursor-pointer"
          >
            Studio Edit
          </button>
          <button
            type="button"
            onClick={() => openDrawer("size-guide")}
            className="hover:text-[#111111] transition-colors cursor-pointer"
          >
            Size Guide
          </button>
          <button
            type="button"
            onClick={() => openDrawer("account")}
            className="hover:text-[#111111] transition-colors cursor-pointer"
          >
            Account
          </button>
        </nav>

        <p className="text-[11px] text-[#777777] tracking-[0.06em]">
          © SANCTUM
        </p>
      </div>
    </footer>
  );
}
