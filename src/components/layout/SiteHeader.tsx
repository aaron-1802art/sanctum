"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { motion } from "motion/react";
import { PRIMARY_NAV_ITEMS } from "@/lib/navigation";
import { Container } from "@/components/layout/Container";
import { Wordmark } from "@/components/editorial/Wordmark";
import { MobileNavDrawer } from "@/components/layout/MobileNavDrawer";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-30 bg-canvas/80 backdrop-blur-md border-b border-bone/10">
        <Container className="flex h-16 md:h-20 items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="SANCTUM — Home"
            className="inline-flex items-center py-2 transition-opacity duration-200 hover:opacity-75"
          >
            <Wordmark size="sm" />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-9 lg:gap-12"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group relative py-2"
                >
                  <span
                    className={`label-archival tracking-[0.18em] transition-colors duration-200 ${
                      isActive
                        ? "text-bone"
                        : "text-muted group-hover:text-bone"
                    }`}
                  >
                    {item.label}
                  </span>
                  {isActive ? (
                    <motion.span
                      layoutId="sanctum-nav-indicator"
                      className="absolute inset-x-0 bottom-0 h-px bg-bone"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    />
                  ) : (
                    <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-bone/50 transition-transform duration-300 ease-out group-hover:scale-x-100" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center">
            <Link
              href="/shop"
              className="label-archival tracking-[0.18em] text-bone/85 border border-bone/25 px-4 py-2 transition-colors duration-200 hover:border-bone hover:bg-bone hover:text-canvas"
            >
              Shop Drop
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-label="Open navigation menu"
            className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center gap-2 border border-bone/25 px-3 label-archival text-bone transition-colors hover:border-bone"
          >
            <span>Menu</span>
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>
        </Container>
      </header>

      <MobileNavDrawer
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
