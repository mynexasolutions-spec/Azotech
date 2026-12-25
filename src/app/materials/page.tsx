import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Layers, CheckCircle2, Flame, ShieldCheck, Droplets, Phone } from "lucide-react";
import { MaterialsDirectory } from "@/components/MaterialsDirectory";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Speciality Metals & Industrial Raw Materials",
  description:
    "Comprehensive stock and supply of Stainless Steel, Inconel 600/601/602CA/625/718, Monel, Hastelloy, Duplex, Titanium, SMO 254, Copper Nickel, Zirconium, Carbon Steel, Alloy Steel, and FRP/GRP.",
};

export default function MaterialsPage() {
  return (
    <div className="bg-white">
      {/* 1. CURVED HERO BANNER */}
      <section className="relative overflow-hidden bg-white border-b border-[#DBE3EE]">
        <div className="relative lg:min-h-[380px] flex flex-col lg:flex-row items-stretch">
          <div className="hidden lg:block absolute inset-y-0 right-0 w-[58%] bg-[#062247]">
            <Image
              src="/images/speciality-metals-bg.jpg"
              alt="Speciality Metals and Alloy Bars by Azotech"
              fill
              priority
              sizes="60vw"
              className="object-cover object-center"
            />
          </div>

          <svg
            viewBox="0 0 1440 420"
            preserveAspectRatio="none"
            className="hidden lg:block pointer-events-none absolute inset-0 h-full w-full z-10"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="matCurveBg" x1="0" y1="0" x2="720" y2="420" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F0F4FA" />
                <stop offset="60%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F5F8FC" />
              </linearGradient>
              <linearGradient id="matGoldRibbon" x1="650" y1="160" x2="785" y2="200" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FDF3CE" />
                <stop offset="35%" stopColor="#F5D372" />
                <stop offset="75%" stopColor="#D69C27" />
                <stop offset="100%" stopColor="#B87E14" />
              </linearGradient>
            </defs>
            <path
              d="M 660,0 C 795,95 805,245 605,420 L 555,420 C 745,250 755,110 645,0 Z"
              fill="url(#matGoldRibbon)"
            />
            <path
              d="M 0,0 L 650,0 C 755,110 745,250 562,420 L 0,420 Z"
              fill="url(#matCurveBg)"
            />
          </svg>

          <div className="relative z-20 mx-auto max-w-[1360px] w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-12 lg:py-16 flex items-center">
            <div className="w-full lg:w-[50%] space-y-4">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[3px] w-8 rounded-full bg-[#C8922B]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F2B4D]">
                  Metallurgy &amp; Grade Directory
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F2B4D] leading-[1.14]">
                Speciality Metals &amp;{" "}
                <span className="block text-[#B8821D]">Industrial Raw Materials</span>
              </h1>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-xl">
                We stock and supply high-performance metallurgies in Plates, Coils, Pipes, Tubes,
                Round Bars, Flanges, Fittings, Fasteners, and Ferrules—backed by EN 10204 3.1/3.2
                Mill Test Certificates and 100% XRF PMI verification.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "Inconel 600 / 601 / 602CA / 625 / 718",
                  "Duplex & Super Duplex",
                  "Hastelloy, Monel & Titanium",
                  "SMO 254, Zirconium & FRP/GRP",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#DBE3EE] text-xs font-bold text-[#0F2B4D] shadow-xs"
                  >
                    <Layers className="h-3.5 w-3.5 text-[#C8922B]" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:hidden relative h-52 sm:h-64 w-full border-t-4 border-[#C8922B]">
            <Image
              src="/images/speciality-metals-bg.jpg"
              alt="Speciality Metals and Alloy Bars by Azotech"
              fill
              priority
              sizes="100vw"
              className="object-cover object-left"
            />
          </div>
        </div>
      </section>

      {/* 2. ALLOY SELECTION GUIDANCE BY SERVICE CONDITION */}
      <section className="py-12 bg-[#F6F8FC] border-b border-[#DBE3EE]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Extreme Heat & Oxidation (>850°C)",
              grades: "Inconel 600, 601, 602CA, SS 310S, Incoloy 800H/HT",
              desc: "Resists cyclic thermal shock, carburization, and sulfidation in waste heat boiler ferrules, reformers, and furnace hardware.",
              Icon: Flame,
            },
            {
              title: "Severe Acid & Chloride Corrosion",
              grades: "Hastelloy C276/C22, Titanium Gr. 2, Zirconium 702, SMO 254",
              desc: "Engineered immunity against sulfuric, hydrochloric, wet chlorine, and hot brine media across chemical reactors and heat exchangers.",
              Icon: Droplets,
            },
            {
              title: "High-Pressure & Sour Service",
              grades: "Duplex 2205 / 2507, Inconel 625/718, Monel K500, A193 B7M",
              desc: "High yield strength and NACE MR0175 compliance for offshore risers, wellhead manifolds, bolting, and refinery piping.",
              Icon: ShieldCheck,
            },
          ].map((card) => {
            const Icon = card.Icon;
            return (
              <div key={card.title} className="steel-card rounded-2xl p-6 space-y-3">
                <div className="h-11 w-11 rounded-xl bg-[#FDF8EC] border border-[#F0DCAB] flex items-center justify-center">
                  <Icon className="h-5 w-5 text-[#C8922B]" />
                </div>
                <h2 className="text-lg font-extrabold text-[#0F2B4D]">{card.title}</h2>
                <p className="text-xs font-bold text-[#B8821D]">{card.grades}</p>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{card.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. INTERACTIVE FILTERABLE METALLURGY DIRECTORY */}
      <section className="py-14 lg:py-16 bg-white border-b border-[#DBE3EE]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 space-y-8">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0F2B4D]">
              <span className="h-[3px] w-6 rounded-full bg-[#C8922B]" />
              <span>Grade &amp; Specification Catalog</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B4D]">
              Explore All 13+ Speciality Alloy Families
            </h2>
          </div>

          <MaterialsDirectory />
        </div>
      </section>

      {/* 4. SUPPLY FORM AVAILABILITY MATRIX */}
      <section className="py-14 lg:py-16 bg-[#F6F8FC] border-b border-[#DBE3EE]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 space-y-8">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0F2B4D]">
              <span className="h-[3px] w-6 rounded-full bg-[#C8922B]" />
              <span>Stock &amp; Production Matrix</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B4D]">
              Available Industrial Forms by Material Family
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#DBE3EE] bg-white shadow-xs">
            <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[760px]">
              <thead>
                <tr className="bg-[#EEF4FB] border-b border-[#DBE3EE]">
                  <th className="py-3.5 px-5 font-bold text-[#0F2B4D]">Material Family</th>
                  <th className="py-3.5 px-4 font-bold text-[#0F2B4D] text-center">Plates &amp; Coils</th>
                  <th className="py-3.5 px-4 font-bold text-[#0F2B4D] text-center">Pipes &amp; Tubes</th>
                  <th className="py-3.5 px-4 font-bold text-[#0F2B4D] text-center">Flanges &amp; Fittings</th>
                  <th className="py-3.5 px-4 font-bold text-[#0F2B4D] text-center">Ferrules &amp; Fasteners</th>
                  <th className="py-3.5 px-4 font-bold text-[#0F2B4D] text-center">Valves &amp; Welding</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2F7]">
                {[
                  { family: "Inconel (600/601/602CA/625/718)", a: true, b: true, c: true, d: true, e: true },
                  { family: "Stainless Steel (304/316L/310S/321)", a: true, b: true, c: true, d: true, e: true },
                  { family: "Duplex & Super Duplex (F51/F53/F55)", a: true, b: true, c: true, d: true, e: true },
                  { family: "Monel 400 / K500 & Hastelloy C276", a: true, b: true, c: true, d: true, e: true },
                  { family: "SMO 254 (6Mo) & Nickel / Incoloy", a: true, b: true, c: true, d: true, e: true },
                  { family: "Titanium Gr. 2/5 & Zirconium 702", a: true, b: true, c: true, d: true, e: false },
                  { family: "Copper Nickel (90/10 & 70/30)", a: true, b: true, c: true, d: true, e: true },
                  { family: "Alloy Steel & Carbon Steel (A106/A335)", a: true, b: true, c: true, d: true, e: true },
                ].map((row, i) => (
                  <tr key={row.family} className={i % 2 === 0 ? "bg-white" : "bg-[#FAFBFD]"}>
                    <td className="py-3.5 px-5 font-bold text-[#0F2B4D]">{row.family}</td>
                    {[row.a, row.b, row.c, row.d, row.e].map((ok, idx) => (
                      <td key={idx} className="py-3.5 px-4 text-center">
                        {ok ? (
                          <CheckCircle2 className="h-4 w-4 text-[#C8922B] mx-auto" />
                        ) : (
                          <span className="text-xs font-medium text-[#94A3B8]">On Request</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. CTA BANNER */}
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="rounded-3xl bg-gradient-to-r from-[#0B2244] via-[#0F2B4D] to-[#0B2244] text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-[0_14px_38px_rgba(11,34,68,0.16)]">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F4CA64]">
                Exotic &amp; Speciality Grade Sourcing
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Need Non-Standard UNS Grades or NACE MR0175 Certification?
              </h2>
              <p className="text-sm text-slate-200">
                Consult our metallurgy team for equivalent grade selection, heat-treatment cycles,
                and immediate stock availability.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-extrabold text-[#0F2B4D] bg-gradient-to-r from-[#F4D06F] via-[#E1AD3B] to-[#C8922B] shadow-md hover:brightness-105 transition-all"
              >
                <span>Consult Our Metallurgy Team</span>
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
