import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Wordmark } from "@/components/editorial/Wordmark";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { BRAND_META, PRIMARY_NAV_ITEMS } from "@/lib/navigation";

export function SiteFooter() {
  return (
    <footer
      id="dispatch"
      className="hairline-t bg-canvas text-bone pt-16 pb-10 md:pt-24 md:pb-12"
    >
      <Container>
        {/* Editorial Newsletter Dispatch Band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-16 md:pb-20 hairline-b items-end">
          <div className="lg:col-span-6 space-y-4">
            <span className="label-archival text-stone block">
              PRIVATE DISPATCH
            </span>
            <h2 className="display-heading text-bone text-[clamp(2.25rem,5vw,4rem)]">
              Receive Inaugural Drop Access
            </h2>
            <p className="editorial-serif italic text-lg text-muted max-w-lg">
              Register for first lookbook dispatches, production notes, and
              opening release dates in INR.
            </p>
          </div>
          <div className="lg:col-span-6">
            <NewsletterForm />
          </div>
        </div>

        {/* Brand & Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 py-14 md:py-16 hairline-b">
          <div className="md:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <Link href="/" className="inline-block" aria-label="SANCTUM Home">
                <Wordmark size="lg" />
              </Link>
              <p className="editorial-serif italic text-lg text-muted max-w-sm">
                Independent streetwear house rooted in dark luxury, vintage
                athletic heritage, and architectural discipline.
              </p>
            </div>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h3 className="label-archival text-stone">Navigate</h3>
            <ul className="space-y-2.5">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center text-xs uppercase tracking-[0.14em] text-muted transition-colors duration-200 hover:text-bone"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="label-archival text-stone">Storefront</h3>
            <div className="hairline-box p-5 bg-charcoal/25 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="label-archival text-bone/90">
                  Currency & Fulfillment
                </span>
                <span className="label-archival text-stone">
                  {BRAND_META.currency} (₹)
                </span>
              </div>
              <p className="text-xs text-muted leading-relaxed">
                Online storefront preparing for inaugural drop. Editorial
                photography shown in Phase 01 serves as temporary visual mood
                direction.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="label-archival text-stone">
            © {new Date().getFullYear()} SANCTUM. ALL RIGHTS RESERVED.
          </p>
          <p className="label-archival text-stone/80">
            DARK LUXURY × VINTAGE ATHLETIC HERITAGE
          </p>
        </div>
      </Container>
    </footer>
  );
}
