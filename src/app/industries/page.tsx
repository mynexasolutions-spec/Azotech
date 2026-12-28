import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Globe2,
  CheckCircle2,
  ShieldCheck,
  Flame,
  Droplets,
  FlaskConical,
  Pill,
  Zap,
  Factory,
  Cog,
  HardHat,
  Hammer,
  Building2,
  Sprout,
  Cpu,
  Phone,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { IndustryTileVisual } from "@/components/IndustryTileVisual";

export const metadata: Metadata = {
  title: "Industries We Serve — Global Process & EPC Sectors",
  description:
    "Azotech Alloys supplies high-performance piping, valves, Inconel ferrules, fasteners, refractories, and fabricated equipment across 12 major industrial sectors worldwide.",
};

const SECTOR_ICONS = [
  Droplets,
  Flame,
  FlaskConical,
  Pill,
  Zap,
  Factory,
  Cog,
  HardHat,
  Hammer,
  Building2,
  Sprout,
  Cpu,
];

export default function IndustriesPage() {
  return (
    <div className="bg-white">
      {/* 1. CURVED HERO BANNER */}
      <section className="relative overflow-hidden bg-white border-b border-[#DBE3EE]">
        <div className="relative lg:min-h-[380px] flex flex-col lg:flex-row items-stretch">
          <div className="hidden lg:block absolute inset-y-0 right-0 w-[58%] bg-[#EDF2F7]">
            <Image
              src="/images/actual/industries-banner.jpg"
              alt="Industries Served by Azotech Alloys"
              fill
              priority
              sizes="60vw"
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
              <linearGradient id="indCurveBg" x1="0" y1="0" x2="720" y2="420" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F0F4FA" />
                <stop offset="60%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F5F8FC" />
              </linearGradient>
              <linearGradient id="indGoldRibbon" x1="650" y1="160" x2="785" y2="200" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FDF3CE" />
                <stop offset="35%" stopColor="#F5D372" />
                <stop offset="75%" stopColor="#D69C27" />
                <stop offset="100%" stopColor="#B87E14" />
              </linearGradient>
            </defs>
            <path
              d="M 660,0 C 795,95 805,245 605,420 L 555,420 C 745,250 755,110 645,0 Z"
              fill="url(#indGoldRibbon)"
            />
            <path
              d="M 0,0 L 650,0 C 755,110 745,250 562,420 L 0,420 Z"
              fill="url(#indCurveBg)"
            />
          </svg>

          <div className="relative z-20 mx-auto max-w-[1360px] w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-12 lg:py-16 flex items-center">
            <div className="w-full lg:w-[50%] space-y-4">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[3px] w-8 rounded-full bg-[#C8922B]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F2B4D]">
                  12 Core Industrial Sectors
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F2B4D] leading-[1.14]">
                Industries We Serve{" "}
                <span className="block text-[#B8821D]">Around the Globe</span>
              </h1>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-xl">
                Our products and engineered alloy solutions are qualified for demanding high
                pressure, thermal shock, and corrosive media across EPC capital projects and plant
                maintenance worldwide.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "Oil & Gas & Refineries",
                  "Petrochemical & Fertilizer",
                  "Power & Heavy Engineering",
                  "Pharma, Cement & Steel",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#DBE3EE] text-xs font-bold text-[#0F2B4D] shadow-xs"
                  >
                    <Globe2 className="h-3.5 w-3.5 text-[#C8922B]" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:hidden relative h-52 sm:h-64 w-full border-t-4 border-[#C8922B]">
            <Image
              src="/images/actual/industries-banner.jpg"
              alt="Industries Served by Azotech Alloys"
              fill
              priority
              sizes="100vw"
              className="object-cover object-right"
            />
          </div>
        </div>
      </section>

      {/* 2. ALL 12 INDUSTRIES DETAILED PHOTO CARDS */}
      <section className="py-14 lg:py-16 bg-[#F6F8FC] border-b border-[#DBE3EE]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0F2B4D]">
                <span className="h-[3px] w-6 rounded-full bg-[#C8922B]" />
                <span>Sector Solutions</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B4D]">
                Tailored Products &amp; Metallurgies by Industry
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#475569] max-w-md md:text-right">
              Click any sector card to submit a sector-specific bill of materials or drawing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPANY.industries.map((sector, idx) => {
              const Icon = SECTOR_ICONS[idx % SECTOR_ICONS.length];
              const visualKey =
                sector.name === "Chemical Processing"
                  ? "Chemical"
                  : sector.name === "Power Generation"
                    ? "Power"
                    : sector.name === "Steel & Metallurgy"
                      ? "Steel"
                      : sector.name;

              return (
                <div
                  key={sector.name}
                  className="group steel-card rounded-3xl overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-1"
                >
                  <div>
                    <div className="relative h-44 w-full overflow-hidden">
                      <IndustryTileVisual sector={visualKey} />
                      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#061C3D] via-[#061C3D]/80 to-transparent flex items-end p-4">
                        <div className="flex items-center gap-2.5">
                          <div className="h-8 w-8 rounded-lg bg-white/15 backdrop-blur-xs flex items-center justify-center">
                            <Icon className="h-4 w-4 text-[#F4CA64]" />
                          </div>
                          <h3 className="text-lg font-extrabold text-white">{sector.name}</h3>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 space-y-4">
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                        {sector.summary}
                      </p>

                      <div className="space-y-2">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#B8821D]">
                          Key Products Supplied
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {sector.keyProducts.map((prod) => (
                            <span
                              key={prod}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F4F7FB] border border-[#DBE3EE] text-xs font-semibold text-[#0F2B4D]"
                            >
                              <CheckCircle2 className="h-3 w-3 text-[#C8922B]" />
                              {prod}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                          Recommended Grades
                        </p>
                        <p className="text-xs font-semibold text-[#334155]">
                          {sector.keyAlloys.join(" • ")}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-[#FAFBFD] border-t border-[#EEF2F7] flex items-center justify-between">
                    <Link
                      href="/contact"
                      className="text-xs font-extrabold text-[#0F2B4D] hover:text-[#B8821D] transition-colors"
                    >
                      Request Sector Quotation
                    </Link>
                    <Link
                      href="/materials"
                      className="text-xs font-semibold text-[#64748B] hover:text-[#0F2B4D]"
                    >
                      Alloy Specs
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SERVICE ENVIRONMENT & ALLOY APPLICATION MATRIX */}
      <section className="py-14 lg:py-16 bg-white border-b border-[#DBE3EE]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 space-y-8">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0F2B4D]">
              <span className="h-[3px] w-6 rounded-full bg-[#C8922B]" />
              <span>Application Matrix</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B4D]">
              Operating Environment to Recommended Azotech Solutions
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#DBE3EE] shadow-xs">
            <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[720px]">
              <thead>
                <tr className="bg-[#EEF4FB] border-b border-[#DBE3EE]">
                  <th className="py-3.5 px-5 font-bold text-[#0F2B4D]">Operating Service</th>
                  <th className="py-3.5 px-5 font-bold text-[#0F2B4D]">Primary Sectors</th>
                  <th className="py-3.5 px-5 font-bold text-[#0F2B4D]">Recommended Alloys</th>
                  <th className="py-3.5 px-5 font-bold text-[#0F2B4D]">Key Product Lines</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2F7]">
                {[
                  {
                    service: "High-Temp Oxidation & Sulfidation (>850°C)",
                    sectors: "Refineries, Petrochemical, Cement, Steel",
                    alloys: "Inconel 600 / 601 / 602CA, SS 310S",
                    products: "Industrial Ferrules, Refractory Anchors, Expansion Bellows",
                  },
                  {
                    service: "Sour Oil & Gas / Offshore Seawater",
                    sectors: "Oil & Gas, Marine, Desalination",
                    alloys: "Duplex 2205 / 2507, Inconel 625, Cu-Ni 90/10, SMO 254",
                    products: "Flanges & Fittings, PTFE Fasteners, Trunnion Ball Valves",
                  },
                  {
                    service: "Strong Acids & Oxidizing Chlorides",
                    sectors: "Chemical, Pharmaceutical, Fertilizer",
                    alloys: "Hastelloy C276, Titanium Gr. 2, Zirconium 702, FRP/GRP",
                    products: "Heat Exchangers, Demister Mesh, Spiral Wound / PTFE Gaskets",
                  },
                  {
                    service: "High-Pressure Steam & Boiler Piping",
                    sectors: "Power Generation, Process Plants",
                    alloys: "ASTM A335 P11/P22/P91, A193 B16, Inconel 718",
                    products: "Seamless Pipes, API 600 Valves, Variable Spring Supports",
                  },
                  {
                    service: "Furnace & Kiln Thermal Insulation (Up to 1,800°C)",
                    sectors: "Cement, Steel, Petrochemical Reformers",
                    alloys: "High-Alumina Bricks, Castables, Ceramic Fiber, SS 310S Anchors",
                    products: "Refractory Material, Burner Muffle Blocks, Flue-Gas Dampers",
                  },
                ].map((row, idx) => (
                  <tr key={row.service} className={idx % 2 === 0 ? "bg-white" : "bg-[#FAFBFD]"}>
                    <td className="py-4 px-5 font-bold text-[#0F2B4D]">{row.service}</td>
                    <td className="py-4 px-5 text-[#475569]">{row.sectors}</td>
                    <td className="py-4 px-5 font-semibold text-[#B8821D]">{row.alloys}</td>
                    <td className="py-4 px-5 text-[#334155]">{row.products}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. SECTOR CTA BANNER */}
      <section className="py-12 bg-[#F6F8FC]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="rounded-3xl bg-gradient-to-r from-[#0B2244] via-[#0F2B4D] to-[#0B2244] text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-[0_14px_38px_rgba(11,34,68,0.16)]">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F4CA64]">
                Approved Vendor &amp; EPC Supply
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Partner With Azotech for Your Upcoming Plant Turnaround
              </h2>
              <p className="text-sm text-slate-200">
                Single-source consolidation across 12 product lines reduces procurement lead times
                and ensures consistent EN 10204 3.1/3.2 compliance.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-extrabold text-[#0F2B4D] bg-gradient-to-r from-[#F4D06F] via-[#E1AD3B] to-[#C8922B] shadow-md hover:brightness-105 transition-all"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Send Sector Enquiry</span>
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
