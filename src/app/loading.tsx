import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

export default function GlobalLoading() {
  return (
    <Section spacing="hero" className="min-h-[70vh] flex items-center">
      <Container>
        <div className="hairline-box p-8 sm:p-12 bg-charcoal/20 space-y-6">
          <div className="flex items-center justify-between hairline-b pb-4">
            <span className="label-archival text-stone">
              SYSTEM // LOADING ARCHIVE
            </span>
            <span className="h-2 w-16 bg-charcoal animate-pulse" />
          </div>
          <div className="space-y-3">
            <div className="h-12 w-2/3 max-w-md bg-charcoal/80 animate-pulse" />
            <div className="h-4 w-full max-w-xl bg-charcoal/50 animate-pulse" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
