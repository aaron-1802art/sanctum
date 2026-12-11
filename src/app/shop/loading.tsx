import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

export default function ShopLoading() {
  return (
    <Section spacing="hero" className="min-h-[70vh]">
      <Container className="space-y-10">
        <div className="h-24 w-1/2 max-w-md bg-charcoal/50 animate-pulse" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[0, 1, 2, 3].map((slot) => (
            <div
              key={slot}
              className="aspect-[4/5] bg-charcoal/35 hairline-box animate-pulse"
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
