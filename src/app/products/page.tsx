import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, CheckCircle2, FileCheck2, Phone } from "lucide-react";
import { ProductCatalogSection } from "@/components/ProductCatalogSection";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Products Catalog — 12 Engineering Product Lines",
  description:
    "Explore Azotech Alloys' 12 core industrial product lines: Plates & Coils, Pipes & Tubes, Flanges & Fittings, Inconel Ferrules, Valves, Fabricated Components, Fasteners, Gaskets, Welding Consumables, Refractory Materials, Filters & Mesh, and Expansion Bellows.",
};

export default function ProductsPage() {
  return (
    <div className="bg-white">
      {/* 1. CURVED HERO BANNER */}
      <section className="relative overflow-hidden bg-white border-b border-[#DBE3EE]">
        <div className="relative lg:min-h-[360px] flex flex-col lg:flex-row items-stretch">
          <div className="hidden lg:block absolute inset-y-0 right-0 w-[56%] bg-[#EDF2F7]">
            <Image
              src="/images/hero-industrial.jpg"
              alt="Azotech Alloys 12 Engineering Product Lines"
              fill
              priority
              sizes="58vw"
              className="object-cover object-right"
            />
          </div>

          <svg
            viewBox="0 0 1440 400"
            preserveAspectRatio="none"
            className="hidden lg:block pointer-events-none absolute inset-0 h-full w-full z-10"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="prdCurveBg" x1="0" y1="0" x2="720" y2="400" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F0F4FA" />
                <stop offset="60%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F5F8FC" />
              </linearGradient>
              <linearGradient id="prdGoldRibbon" x1="650" y1="150" x2="785" y2="190" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FDF3CE" />
                <stop offset="35%" stopColor="#F5D372" />
                <stop offset="75%" stopColor="#D69C27" />
                <stop offset="100%" stopColor="#B87E14" />
              </linearGradient>
            </defs>
            <path
              d="M 660,0 C 795,90 805,235 605,400 L 555,400 C 745,240 755,105 645,0 Z"
              fill="url(#prdGoldRibbon)"
            />
            <path
              d="M 0,0 L 650,0 C 755,105 745,240 562,400 L 0,400 Z"
              fill="url(#prdCurveBg)"
            />
          </svg>

          <div className="relative z-20 mx-auto max-w-[1360px] w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-12 lg:py-14 flex items-center">
            <div className="w-full lg:w-[50%] space-y-4">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[3px] w-8 rounded-full bg-[#C8922B]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F2B4D]">
                  Single-Source Industrial Procurement
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F2B4D] leading-[1.14]">
                Our Core Product &amp;{" "}
                <span className="block text-[#B8821D]">Engineering Solutions</span>
              </h1>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-xl">
                Browse all 12 specialized industrial product lines supplied by Azotech India Pvt.
                Ltd.—delivered with EN 10204 3.1/3.2 Mill Test Certificates, PMI, and strict ASTM,
                ASME, API, DIN, EJMA, and AWS compliance.
              </p>
            </div>
          </div>

          <div className="lg:hidden relative h-52 sm:h-64 w-full border-t-4 border-[#C8922B]">
            <Image
              src="/images/hero-industrial.jpg"
              alt="Azotech Alloys 12 Engineering Product Lines"
              fill
              priority
              sizes="100vw"
              className="object-cover object-right"
            />
          </div>
        </div>
      </section>

      {/* 2. SEARCHABLE & FILTERABLE 12-PRODUCT CATALOG */}
      <section className="py-14 lg:py-16 bg-[#F6F8FC] border-b border-[#DBE3EE]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <ProductCatalogSection showSearch />
        </div>
      </section>

      {/* 3. PROCUREMENT STANDARDS & DOCUMENTATION */}
      <section className="py-14 bg-white border-b border-[#DBE3EE]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "100% Mill Traceability",
              desc: "Every plate, pipe, flange, ferrule, fastener, and gasket carries heat-number identification linked to EN 10204 3.1/3.2 MTCs.",
              Icon: ShieldCheck,
            },
            {
              title: "Drawing-Based Manufacturing",
              desc: "Custom CNC machining, Inconel 600/601/602CA/625/718 ferrule forming, and ASME Sec. VIII/IX process fabrication.",
              Icon: FileCheck2,
            },
            {
              title: "Complete BOM Consolidation",
              desc: "Consolidate piping, bolting, sealing, valves, refractories, and mesh into a single export-ready shipment.",
              Icon: CheckCircle2,
            },
          ].map((box) => {
            const Icon = box.Icon;
            return (
              <div key={box.title} className="steel-card rounded-2xl p-6 space-y-2.5">
                <div className="h-11 w-11 rounded-xl bg-[#FDF8EC] border border-[#F0DCAB] flex items-center justify-center">
                  <Icon className="h-5 w-5 text-[#C8922B]" />
                </div>
                <h2 className="text-lg font-extrabold text-[#0F2B4D]">{box.title}</h2>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{box.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. CTA BANNER */}
      <section className="py-12 bg-[#F6F8FC]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="rounded-3xl bg-gradient-to-r from-[#0B2244] via-[#0F2B4D] to-[#0B2244] text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-[0_14px_38px_rgba(11,34,68,0.16)]">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F4CA64]">
                Custom Sizes, Exotic Grades or BOM Packages
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Need Pricing or Stock Availability Across Multiple Lines?
              </h2>
              <p className="text-sm text-slate-200">
                Send us your bill of materials (BOM) or technical specifications for a prompt
                engineering quotation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-extrabold text-[#0F2B4D] bg-gradient-to-r from-[#F4D06F] via-[#E1AD3B] to-[#C8922B] shadow-md hover:brightness-105 transition-all"
              >
                <span>Request Custom Quote</span>
              </Link>
              <a
                href={COMPANY.contact.phoneHref}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-white border border-white/30 hover:bg-white/10 transition-colors"
              >
                <Phone className="h-4 w-4 text-[#F4CA64]" />
                <span>{COMPANY.contact.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
