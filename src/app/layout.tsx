import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "AZOTECH ALLOYS | Azotech India Pvt. Ltd. — Industrial Alloys, Piping & Engineering Solutions",
    template: "%s | AZOTECH ALLOYS",
  },
  description:
    "Azotech India Pvt. Ltd. (AZOTECH ALLOYS) is a trusted manufacturer, stockist, and global exporter of Stainless Steel, Inconel 600/601/602CA/625/718, Monel, Hastelloy, Flanges, Fittings, Valves, Fasteners, Gaskets, Refractory, and Process Fabrication.",
  keywords: [
    "Azotech Alloys",
    "Azotech India Pvt Ltd",
    "Inconel ferrules",
    "Industrial flanges and fittings",
    "Stainless steel pipes and plates",
    "Spiral wound gaskets",
    "Refractory anchors and materials",
    "Expansion bellows",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-slate-800 selection:bg-[#C8922B]/20 selection:text-[#0F2B4D]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
