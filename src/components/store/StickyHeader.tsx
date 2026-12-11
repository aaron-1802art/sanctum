"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useBag } from "@/lib/bag/BagContext";

const NAV_LINKS = [
  { label: "Shop", href: "#denim-capsule" },
  { label: "New Drop", href: "#denim-capsule" },
  { label: "Denim Capsule", href: "#studio-edit" },
  { label: "Lookbook", href: "#lookbook-edit" },
];

export function StickyHeader() {
  const { totalCount, openDrawer } = useBag();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleAnchor = (href: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-40 h-[64px] transition-all duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "top-0 bg-white/95 backdrop-blur-md text-[#111111] border-b border-[#EAEAEA]"
            : "top-[30px] bg-transparent text-white border-b border-transparent"
        }`}
      >
        <div className="max-w-[1440px] mx-auto h-full px-5 md:px-10 flex items-center justify-between">
          {/* Left: SANCTUM Wordmark + Mobile Menu Button */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="md:hidden p-1 -ml-1 transition-opacity hover:opacity-70"
            >
              {mobileMenuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>

            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center"
              aria-label="SANCTUM Home"
            >
              <Image
                src={
                  scrolled
                    ? "/images/sanctum-logo-black.png"
                    : "/images/sanctum-logo-white.png"
                }
                alt="SANCTUM"
                width={132}
                height={15}
                unoptimized
                priority
                className="h-[14px] md:h-[16px] w-auto object-contain"
              />
            </a>
          </div>

          {/* Center: Clean Horizontal Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleAnchor(link.href);
                }}
                className="text-[12px] font-medium tracking-[0.04em] transition-opacity hover:opacity-65"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Account, Search, Bag */}
          <div className="flex items-center gap-5 md:gap-6">
            <button
              type="button"
              onClick={() => openDrawer("account")}
              className="hidden sm:inline-block text-[12px] font-medium tracking-[0.04em] transition-opacity hover:opacity-65"
            >
              Account
            </button>

            <button
              type="button"
              onClick={() => openDrawer("search")}
              aria-label="Search Catalog"
              className="p-1 transition-opacity hover:opacity-65"
            >
              <Search size={17} strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={() => openDrawer("bag")}
              aria-label="Open Shopping Bag"
              className="flex items-center gap-1.5 text-[12px] font-medium tracking-[0.04em] transition-opacity hover:opacity-65"
            >
              <ShoppingBag size={17} strokeWidth={1.6} />
              <span className="tabular-nums">({totalCount})</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-white text-[#111111] pt-24 px-6 pb-8 flex flex-col justify-between md:hidden">
          <div className="flex flex-col gap-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleAnchor(link.href);
                }}
                className="text-[20px] font-editorial tracking-wide border-b border-[#EBEBEB] pb-3"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openDrawer("account");
              }}
              className="text-left text-[20px] font-editorial tracking-wide border-b border-[#EBEBEB] pb-3"
            >
              Account
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openDrawer("size-guide");
              }}
              className="text-left text-[20px] font-editorial tracking-wide border-b border-[#EBEBEB] pb-3"
            >
              Size Guide
            </button>
          </div>
          <p className="text-[11px] uppercase tracking-[0.12em] text-[#777777]">
            SANCTUM — DROP 01 • 240 GSM
          </p>
        </div>
      )}
    </>
  );
}
