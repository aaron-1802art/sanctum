import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Ultra } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { BagProvider } from "@/lib/bag/BagContext";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const ultra = Ultra({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-ultra",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SANCTUM — Denim Capsule Drop 01",
  description:
    "SANCTUM Denim Capsule Drop 01: 240 GSM oversized heavyweight streetwear essentials finished with stitched raw indigo denim twill patches.",
  openGraph: {
    title: "SANCTUM — Denim Capsule Drop 01",
    description:
      "240 GSM oversized heavyweight streetwear essentials finished with stitched raw indigo denim twill patches.",
    type: "website",
    images: [
      {
        url: "/images/lookbook/hero-laundromat.png",
        width: 3192,
        height: 4096,
        alt: "SANCTUM — The Denim Capsule Drop 01",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SANCTUM — Denim Capsule Drop 01",
    description:
      "240 GSM oversized heavyweight streetwear essentials finished with stitched raw indigo denim twill patches.",
    images: ["/images/lookbook/hero-laundromat.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${ultra.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-white text-[#111111] antialiased selection:bg-[#111111] selection:text-white">
        <MotionProvider>
          <BagProvider>{children}</BagProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
