import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  Target,
  Handshake,
  Cog,
  Layers,
  Factory,
  Wrench,
  CheckCircle2,
  Phone,
} from "lucide-react";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "About Azotech India Pvt. Ltd. | Azotech Alloys",
  description:
    "Learn about Azotech India Pvt. Ltd. (AZOTECH ALLOYS) — manufacturer, stockist, and global exporter of stainless steel, nickel superalloys, Inconel ferrules, valves, fasteners, gaskets, and ASME process equipment.",
};

const ABOUT_PILLAR_ICONS = [Target, Handshake, ShieldCheck];
const WHY_ICONS = [Cog, Award, Layers, Factory, Wrench, Handshake];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* 1. CURVED HERO BANNER */}
      <section className="relative overflow-hidden bg-white border-b border-[#DBE3EE]">
        <div className="relative lg:min-h-[380px] flex flex-col lg:flex-row items-stretch">
          <div className="hidden lg:block absolute inset-y-0 right-0 w-[56%] bg-[#EDF2F7]">
            <Image
              src="/images/hero-industrial.jpg"
              alt="Azotech India Pvt. Ltd. Engineering & Alloys"
              fill
              priority
              sizes="58vw"
              className="object-cover object-right"
            />
          </div>

          <svg
            viewBox="0 0 1440 420"
            preserveAspectRatio="none"
            className="hidden lg:block pointer-events-none absolute inset-0 h-full w-full z-10"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="abtCurveBg" x1="0" y1="0" x2="720" y2="420" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F0F4FA" />
                <stop offset="60%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F5F8FC" />
              </linearGradient>
              <linearGradient id="abtGoldRibbon" x1="650" y1="160" x2="785" y2="200" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FDF3CE" />
                <stop offset="35%" stopColor="#F5D372" />
                <stop offset="75%" stopColor="#D69C27" />
                <stop offset="100%" stopColor="#B87E14" />
              </linearGradient>
            </defs>
            <path
              d="M 660,0 C 795,95 805,245 605,420 L 555,420 C 745,250 755,110 645,0 Z"
              fill="url(#abtGoldRibbon)"
            />
            <path
              d="M 0,0 L 650,0 C 755,110 745,250 562,420 L 0,420 Z"
              fill="url(#abtCurveBg)"
            />
          </svg>

          <div className="relative z-20 mx-auto max-w-[1360px] w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-12 lg:py-16 flex items-center">
            <div className="w-full lg:w-[50%] space-y-4">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[3px] w-8 rounded-full bg-[#C8922B]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F2B4D]">
                  {COMPANY.legalName}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F2B4D] leading-[1.14]">
                Engineering Precision.{" "}
                <span className="block text-[#B8821D]">Industrial Strength.</span>
              </h1>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-xl">
                {COMPANY.aboutOverview}
              </p>
            </div>
          </div>

          <div className="lg:hidden relative h-52 sm:h-64 w-full border-t-4 border-[#C8922B]">
            <Image
              src="/images/hero-industrial.jpg"
              alt="Azotech India Pvt. Ltd. Engineering & Alloys"
              fill
              priority
              sizes="100vw"
              className="object-cover object-right"
            />
          </div>
        </div>
      </section>

      {/* 2. CORPORATE METRICS STRIP */}
      <section className="py-8 bg-[#0B2244] text-white border-b border-[#183868]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { value: "12", label: "Core Product Lines" },
            { value: "13+", label: "Speciality Alloy Families" },
            { value: "12", label: "Global Sectors Served" },
            { value: "100%", label: "EN 10204 3.1 / 3.2 Traceable" },
          ].map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p className="text-2xl sm:text-3xl font-extrabold text-[#F4CA64]">{stat.value}</p>
              <p className="text-xs sm:text-sm font-semibold text-slate-200">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. COMPANY STORY + OBJECTIVE / COMMITMENT / PROMISE */}
      <section className="py-14 lg:py-16 bg-white border-b border-[#DBE3EE]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="relative aspect-[16/11] w-full">
              <Image
                src="/images/about-refinery.jpg"
                alt="Azotech India Pvt. Ltd. Refinery & Stainless Steel Piping"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-contain"
              />
            </div>
            <div className="rounded-3xl bg-[#F8FAFD] border border-[#DBE3EE] p-5 flex items-center justify-center">
              <Image
                src="/images/brand-logo.jpg"
                alt="Azotech Engineering & Alloys Brand Emblem"
                width={380}
                height={140}
                className="object-contain max-h-24 w-auto"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0F2B4D]">
                <span className="h-[3px] w-6 rounded-full bg-[#C8922B]" />
                <span>Single-Source Industrial Partner</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B4D]">
                One Partner. Complete Single-Source Supply.
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Industrial projects demand far more than commodity materials—they require a partner
              who understands metallurgy, international codes, dimensional tolerances, NDT
              documentation, and critical shutdown timelines.
            </p>
            <p className="text-sm text-[#475569] leading-relaxed">
              From Flanges, Fittings, and Fasteners to Special Alloy Materials, Inconel 600 / 601 /
              602CA / 625 / 718 Ferrules, Industrial Valves, Refractory Products, Pressure Vessels,
              and Heat Exchangers, Azotech brings together manufacturing expertise, ready stock,
              and dependable global dispatch under one roof.
            </p>

            <div className="grid grid-cols-1 gap-4 pt-2">
              {COMPANY.aboutPillars.map((box, idx) => {
                const Icon = ABOUT_PILLAR_ICONS[idx % ABOUT_PILLAR_ICONS.length];
                return (
                  <div
                    key={box.title}
                    className="rounded-2xl bg-[#F8FAFD] border border-[#DBE3EE] p-5 flex items-start gap-4"
                  >
                    <div className="h-11 w-11 rounded-full bg-[#FDF8EC] border border-[#F0DCAB] flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5 text-[#C8922B]" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-base font-extrabold text-[#0F2B4D]">{box.title}</h3>
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                        {box.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. REAL FACILITY, INVENTORY & QUALITY PROOF */}
      <section className="py-14 lg:py-16 bg-[#F6F8FC] border-b border-[#DBE3EE]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 space-y-8">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0F2B4D]">
              <span className="h-[3px] w-6 rounded-full bg-[#C8922B]" />
              <span>Operations &amp; Quality</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B4D]">
              Stockyard, Dimensional Inspection &amp; Export Logistics
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                img: "/images/products/pipes-tubes.jpg",
                title: "Ready Multi-Alloy Inventory",
                desc: "Bundled seamless & welded pipes, U-bend exchanger tubes, and copper-nickel tubing ready for dispatch.",
              },
              {
                img: "/images/qc-inspection.jpg",
                title: "Calibrated Inspection & PMI",
                desc: "100% dimensional verification, heat-number traceability, and EN 10204 3.1/3.2 Mill Test Certificates.",
              },
              {
                img: "/images/export-packaging.jpg",
                title: "ISPM-15 Export Packaging",
                desc: "Moisture-barrier shrink wrapping and fumigated wooden export crates engineered for safe global transit.",
              },
            ].map((item) => (
              <div key={item.title} className="steel-card rounded-3xl overflow-hidden flex flex-col">
                <div className="relative h-56 w-full bg-white">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="text-base font-extrabold text-[#0F2B4D]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE AZOTECH ALLOYS */}
      <section className="py-14 lg:py-16 bg-white border-b border-[#DBE3EE]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 space-y-8">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0F2B4D]">
              <span className="h-[3px] w-6 rounded-full bg-[#C8922B]" />
              <span>Why Choose Us</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B4D]">
              Why Global Buyers Choose {COMPANY.brandName}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {COMPANY.whyChoose.map((reason, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <div key={reason.title} className="steel-card rounded-2xl p-6 space-y-3">
                  <div className="h-11 w-11 rounded-2xl bg-[#FDF8EC] border border-[#F0DCAB] flex items-center justify-center">
                    <Icon className="h-5 w-5 text-[#C8922B]" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#0F2B4D]">{reason.title}</h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* International Codes & Standards Bar */}
          <div className="rounded-2xl bg-[#F4F7FB] border border-[#DBE3EE] p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-sm font-extrabold text-[#0F2B4D]">
              <CheckCircle2 className="h-5 w-5 text-[#C8922B]" />
              <span>International Codes &amp; Standards Supported:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {["ASTM", "ASME", "API", "DIN / EN", "EJMA", "AWS", "MSS SP-58/69", "NACE MR0175"].map(
                (std) => (
                  <span
                    key={std}
                    className="px-3 py-1 rounded-full bg-white border border-[#DBE3EE] text-xs font-bold text-[#0F2B4D]"
                  >
                    {std}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA BANNER */}
      <section className="py-12 bg-[#F6F8FC]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="rounded-3xl bg-gradient-to-r from-[#0B2244] via-[#0F2B4D] to-[#0B2244] text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-[0_14px_38px_rgba(11,34,68,0.16)]">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F4CA64]">
                Built to Perform. Supplied with Confidence.
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Partner With {COMPANY.legalName}
              </h2>
              <p className="text-sm text-slate-200">
                Connect with our engineering and export sales team for vendor registration, product
                catalogs, and urgent project quotations.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-extrabold text-[#0F2B4D] bg-gradient-to-r from-[#F4D06F] via-[#E1AD3B] to-[#C8922B] shadow-md hover:brightness-105 transition-all"
              >
                <span>Connect With Our Engineering Desk</span>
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
