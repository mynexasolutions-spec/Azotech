import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Cog,
  ShieldCheck,
  CheckCircle2,
  Microscope,
  PackageCheck,
  Wrench,
  Layers,
  Truck,
  Flame,
  FileCheck2,
  Phone,
} from "lucide-react";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Capabilities, Process Fabrication, CNC & QA",
  description:
    "Process Equipment & Fabrication, CNC Machining & ASME Section IX Welding, NDT, PMI & EN 10204 3.1/3.2 Quality Assurance, and Seaworthy Export Packaging by Azotech India Pvt. Ltd.",
};

export default function CapabilitiesPage() {
  return (
    <div className="bg-white">
      {/* 1. CURVED HERO BANNER */}
      <section className="relative overflow-hidden bg-white border-b border-[#DBE3EE]">
        <div className="relative lg:min-h-[380px] flex flex-col lg:flex-row items-stretch">
          <div className="hidden lg:block absolute inset-y-0 right-0 w-[56%] bg-[#EEF3F9]">
            <Image
              src="/images/process-equipment-bg.png"
              alt="Azotech ASME Process Equipment and Engineering Capabilities"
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
              <linearGradient id="capCurveBg" x1="0" y1="0" x2="720" y2="420" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F0F4FA" />
                <stop offset="60%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F5F8FC" />
              </linearGradient>
              <linearGradient id="capGoldRibbon" x1="650" y1="160" x2="785" y2="200" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FDF3CE" />
                <stop offset="35%" stopColor="#F5D372" />
                <stop offset="75%" stopColor="#D69C27" />
                <stop offset="100%" stopColor="#B87E14" />
              </linearGradient>
            </defs>
            <path
              d="M 660,0 C 795,95 805,245 605,420 L 555,420 C 745,250 755,110 645,0 Z"
              fill="url(#capGoldRibbon)"
            />
            <path
              d="M 0,0 L 650,0 C 755,110 745,250 562,420 L 0,420 Z"
              fill="url(#capCurveBg)"
            />
          </svg>

          <div className="relative z-20 mx-auto max-w-[1360px] w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-12 lg:py-16 flex items-center">
            <div className="w-full lg:w-[50%] space-y-4">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[3px] w-8 rounded-full bg-[#C8922B]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F2B4D]">
                  Manufacturing • Fabrication • QA
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F2B4D] leading-[1.14]">
                Engineering Capabilities &amp;{" "}
                <span className="block text-[#B8821D]">Quality Assurance</span>
              </h1>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-xl">
                From raw alloy selection and precision CNC machining to ASME Sec. VIII pressure
                vessels, NDT inspection, and ISPM-15 export dispatch—Azotech delivers integrated
                engineering under one roof.
              </p>

              {/* Quick Anchor Jump Pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  { label: "Process Equipment", href: "#process-equipment" },
                  { label: "CNC & ASME Welding", href: "#machining-welding" },
                  { label: "NDT, PMI & MTC QA", href: "#ndt-qa" },
                  { label: "Export Packaging", href: "#export-packaging" },
                ].map((pill) => (
                  <a
                    key={pill.href}
                    href={pill.href}
                    className="px-3.5 py-1.5 rounded-full bg-white border border-[#DBE3EE] text-xs font-bold text-[#0F2B4D] hover:border-[#C8922B] hover:text-[#B8821D] shadow-xs transition-colors"
                  >
                    {pill.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:hidden relative h-52 sm:h-64 w-full border-t-4 border-[#C8922B]">
            <Image
              src="/images/process-equipment-bg.png"
              alt="Azotech ASME Process Equipment and Engineering Capabilities"
              fill
              priority
              sizes="100vw"
              className="object-cover object-right"
            />
          </div>
        </div>
      </section>

      {/* 2. 5-STAGE INTEGRATED EXECUTION STRIP */}
      <section className="py-12 bg-[#F6F8FC] border-b border-[#DBE3EE]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-widest text-[#B8821D]">
                Material to Solution
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B4D]">
                All Under One Dependable Roof
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#475569]">
              Material Selection • Manufacturing • Fabrication • Quality Control • Supply &amp; Logistics
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { step: "STAGE 01", title: "Material Selection", desc: COMPANY.workflowSteps[0].description, Icon: Layers },
              { step: "STAGE 02", title: "Manufacturing", desc: COMPANY.workflowSteps[1].description, Icon: Cog },
              { step: "STAGE 03", title: "Fabrication", desc: COMPANY.workflowSteps[2].description, Icon: Wrench },
              { step: "STAGE 04", title: "Quality Control", desc: COMPANY.workflowSteps[3].description, Icon: ShieldCheck },
              { step: "STAGE 05", title: "Supply & Logistics", desc: COMPANY.workflowSteps[4].description, Icon: Truck },
            ].map((item) => {
              const Icon = item.Icon;
              return (
                <div key={item.step} className="steel-card rounded-2xl p-5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full bg-[#EEF4FB] text-xs font-extrabold text-[#0F2B4D]">
                      {item.step}
                    </span>
                    <Icon className="h-5 w-5 text-[#C8922B]" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#0F2B4D]">{item.title}</h3>
                  <p className="text-xs text-[#475569] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. PROCESS EQUIPMENT & FABRICATION */}
      <section id="process-equipment" className="py-14 lg:py-16 bg-white border-b border-[#DBE3EE] scroll-mt-24">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0F2B4D]">
              <span className="h-[3px] w-6 rounded-full bg-[#C8922B]" />
              <span>01 • Process Equipment &amp; Fabrication</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B4D]">
              ASME-Compliant Process Equipment &amp; Engineered Assemblies
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              We engineer, roll, weld, and assemble heavy and light process equipment tailored to
              complex EPC and OEM project drawings—delivering turnkey readiness for oil &amp; gas,
              petrochemical, chemical, fertilizer, and power installations.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-semibold text-[#0F2B4D]">
              {[
                "Pressure Vessels (ASME Sec. VIII Div. 1)",
                "Shell & Tube Heat Exchangers (TEMA)",
                "Distillation Columns & Process Drums",
                "Modular Process Skids & Manifolds",
                "Filter Pots, Strainers & Headers",
                "Custom Vessel Internals & Ducting",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl bg-[#F8FAFD] border border-[#DBE3EE] px-4 py-3"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#C8922B] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="pt-1">
              <Link
                href="/products/fabricated-components"
                className="inline-flex items-center px-5 py-2.5 rounded-full text-sm font-bold text-[#0F2B4D] bg-[#F4F7FB] border border-[#DBE3EE] hover:border-[#C8922B] transition-colors"
              >
                View Fabricated Components Data Sheet
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-3xl bg-[#F8FAFD] border border-[#DBE3EE] p-4 shadow-sm">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-white">
              <Image
                src="/images/products/fabricated-components.jpg"
                alt="Azotech Process Skid, Pressure Vessel and Heat Exchanger Fabrication"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-3"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. CNC MACHINING & ASME SECTION IX WELDING */}
      <section id="machining-welding" className="py-14 lg:py-16 bg-[#F6F8FC] border-b border-[#DBE3EE] scroll-mt-24">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4 order-2 lg:order-1">
              <div className="rounded-3xl bg-white border border-[#DBE3EE] p-3 shadow-sm">
                <div className="relative h-64 w-full rounded-2xl overflow-hidden">
                  <Image
                    src="/images/welder-rfq-bg.jpg"
                    alt="Certified ASME Welding and Spark Fabrication at Azotech"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-left"
                  />
                </div>
              </div>
              <div className="rounded-3xl bg-white border border-[#DBE3EE] p-3 shadow-sm">
                <div className="relative h-48 w-full rounded-2xl overflow-hidden bg-white">
                  <Image
                    src="/images/products/welding-consumables.jpg"
                    alt="AWS Certified TIG, MIG and SMAW Welding Consumables"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-contain p-2"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0F2B4D]">
                <span className="h-[3px] w-6 rounded-full bg-[#C8922B]" />
                <span>02 • CNC Machining &amp; ASME Welding</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B4D]">
                Precision CNC Machining, Forming &amp; Certified Welding
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                Our machining and welding workshops combine multi-axis CNC turning/milling centers
                with ASME Section IX &amp; AWS D1.1 qualified welding procedures (WPS/PQR) across
                stainless steels, duplex alloys, nickel superalloys, and titanium.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    title: "CNC Turning & Milling",
                    desc: "Tight-tolerance flange serrations (RF/RTJ), valve trims, studs, custom nozzles, and machined ferrules.",
                    Icon: Cog,
                  },
                  {
                    title: "Cutting, Rolling & Forming",
                    desc: "CNC plasma/laser/waterjet cutting, heavy plate rolling, dish-end forming, and heat-exchanger U-bending.",
                    Icon: Wrench,
                  },
                  {
                    title: "ASME Sec. IX Welding",
                    desc: "Qualified GTAW (TIG), GMAW (MIG), SMAW, and SAW processes with weld-map traceability and PWHT.",
                    Icon: Flame,
                  },
                  {
                    title: "Dissimilar & Overlay Cladding",
                    desc: "Inconel 625, Monel, and SS 309L/316L weld overlays using AWS A5.11/A5.14 certified consumables.",
                    Icon: Layers,
                  },
                ].map((card) => {
                  const Icon = card.Icon;
                  return (
                    <div key={card.title} className="steel-card rounded-2xl p-5 space-y-2">
                      <div className="flex items-center gap-2.5">
                        <div className="h-9 w-9 rounded-xl bg-[#FDF8EC] border border-[#F0DCAB] flex items-center justify-center shrink-0">
                          <Icon className="h-4 w-4 text-[#C8922B]" />
                        </div>
                        <h3 className="text-sm font-extrabold text-[#0F2B4D]">{card.title}</h3>
                      </div>
                      <p className="text-xs text-[#475569] leading-relaxed">{card.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. NDT, PMI & EN 10204 3.1/3.2 QUALITY ASSURANCE */}
      <section id="ndt-qa" className="py-14 lg:py-16 bg-white border-b border-[#DBE3EE] scroll-mt-24">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0F2B4D]">
                <span className="h-[3px] w-6 rounded-full bg-[#C8922B]" />
                <span>03 • NDT, PMI &amp; EN 10204 3.1 / 3.2 QA</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B4D]">
                100% Material Traceability, Non-Destructive Testing &amp; TPI
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                Every material batch and fabricated assembly undergoes calibrated dimensional checks,
                Positive Material Identification (PMI), and comprehensive Non-Destructive Testing
                per project Inspection &amp; Test Plans (ITPs).
              </p>

              {/* Detailed Inspection & Testing Matrix */}
              <div className="overflow-x-auto rounded-2xl border border-[#DBE3EE] shadow-xs">
                <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[460px]">
                  <thead>
                    <tr className="bg-[#EEF4FB] border-b border-[#DBE3EE]">
                      <th className="py-3 px-4 font-bold text-[#0F2B4D]">Test / Verification</th>
                      <th className="py-3 px-4 font-bold text-[#0F2B4D]">Scope &amp; Standards</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EEF2F7]">
                    {[
                      { test: "Mill Test Certificates", scope: "EN 10204 3.1 & 3.2 with full heat-number & ladle/product chemistry" },
                      { test: "Positive Material ID (PMI)", scope: "100% XRF alloy spectrometer verification on exotic & stainless grades" },
                      { test: "Volumetric NDT (RT & UT)", scope: "Radiographic (RT) & Ultrasonic Testing (UT) per ASME Sec. V / ASTM A578" },
                      { test: "Surface NDT (PT & MT)", scope: "Liquid Penetrant & Magnetic Particle inspection on weldments & forgings" },
                      { test: "Mechanical & Corrosion", scope: "Tensile, Hardness, Charpy Impact (-46°C / -196°C), IGC ASTM A262 Prac. E" },
                      { test: "Pressure & TPI Witness", scope: "Hydro-testing, Pneumatic leak test & TUV / BV / SGS / Lloyd's / DNV sign-off" },
                    ].map((row, i) => (
                      <tr key={row.test} className={i % 2 === 0 ? "bg-white" : "bg-[#FAFBFD]"}>
                        <td className="py-3 px-4 font-bold text-[#0F2B4D]">{row.test}</td>
                        <td className="py-3 px-4 text-[#475569]">{row.scope}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="steel-card rounded-3xl overflow-hidden">
                <div className="relative h-72 w-full bg-[#F8FAFD]">
                  <Image
                    src="/images/qc-inspection.jpg"
                    alt="Calibrated Dimensional and PMI Inspection at Azotech"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2">
                    <Microscope className="h-5 w-5 text-[#C8922B]" />
                    <h3 className="text-lg font-extrabold text-[#0F2B4D]">
                      Zero-Defect Dispatch Standard
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    Every outgoing component is stamped with heat number, material grade, size, and
                    standard, and cross-checked against its EN 10204 3.1/3.2 dossier prior to
                    crating.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {["EN 10204 3.1/3.2", "100% PMI", "RT / UT / PT / MT", "Hydro-Tested", "TPI Ready"].map(
                      (b) => (
                        <span
                          key={b}
                          className="px-3 py-1 rounded-full bg-[#F4F7FB] border border-[#DBE3EE] text-xs font-bold text-[#0F2B4D]"
                        >
                          {b}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SEAWORTHY EXPORT PACKAGING & GLOBAL LOGISTICS */}
      <section id="export-packaging" className="py-14 lg:py-16 bg-[#F6F8FC] border-b border-[#DBE3EE] scroll-mt-24">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="steel-card rounded-3xl overflow-hidden">
              <div className="relative h-72 w-full bg-[#F8FAFD]">
                <Image
                  src="/images/export-packaging.jpg"
                  alt="Export-Grade Seaworthy Wooden Crating by Azotech India Pvt. Ltd."
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5 bg-white border-t border-[#EEF2F7] flex items-center justify-between text-xs font-bold text-[#0F2B4D]">
                <span>ISPM-15 Fumigated Export Crating</span>
                <span className="text-[#B8821D]">Ocean &amp; Air Ready</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0F2B4D]">
              <span className="h-[3px] w-6 rounded-full bg-[#C8922B]" />
              <span>04 • Seaworthy Export Packaging</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B4D]">
              Damage-Free Global Transit &amp; Export Documentation
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Precision machined flanges, boiler ferrules, U-bend tubes, and instrumentation valves
              require engineered protection during ocean and overland transport. We package every
              shipment to strict international export specifications.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs sm:text-sm">
              {[
                {
                  title: "ISPM-15 Certified Wooden Crates",
                  desc: "Heat-treated, fumigated timber boxes and heavy-duty steel-strapped pallets.",
                },
                {
                  title: "VCI & Moisture-Barrier Wrapping",
                  desc: "Individual poly-sleeve wrapping, VCI paper, desiccant packs, and shrink sealing.",
                },
                {
                  title: "Bevel & Flange Face Protectors",
                  desc: "Plastic end-caps on pipes/tubes and plywood face covers on RF/RTJ flanges.",
                },
                {
                  title: "Complete Export Dossier",
                  desc: "Commercial Invoice, Packing List, Certificate of Origin, MTCs, and TPI release notes.",
                },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl bg-white border border-[#DBE3EE] p-4 space-y-1">
                  <div className="flex items-center gap-2">
                    <PackageCheck className="h-4 w-4 text-[#C8922B] shrink-0" />
                    <h3 className="font-extrabold text-[#0F2B4D]">{item.title}</h3>
                  </div>
                  <p className="text-xs text-[#475569] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. ROYAL NAVY CTA BANNER */}
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="rounded-3xl bg-gradient-to-r from-[#0B2244] via-[#0F2B4D] to-[#0B2244] text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-[0_14px_38px_rgba(11,34,68,0.16)]">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F4CA64]">
                Custom Fabrication or Project Inspection Query?
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Share Your Technical Drawings &amp; ITP Requirements
              </h2>
              <p className="text-sm text-slate-200">
                Our fabrication and quality engineering team reviews drawings promptly for ASME
                vessels, heat exchangers, piping spools, and precision Inconel ferrules.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-extrabold text-[#0F2B4D] bg-gradient-to-r from-[#F4D06F] via-[#E1AD3B] to-[#C8922B] shadow-md hover:brightness-105 transition-all"
              >
                <FileCheck2 className="h-4 w-4" />
                <span>Send Project Enquiry</span>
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
