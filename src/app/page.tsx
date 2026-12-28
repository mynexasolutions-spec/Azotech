import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Check,
  ChevronRight,
  Factory,
  Boxes,
  Globe2,
  Wrench,
  Compass,
  ShieldCheck,
  Target,
  Handshake,
  Award,
  Layers,
  Cog,
  FileCheck2,
  Truck,
  Flame,
  Droplets,
  FlaskConical,
  Pill,
  Zap,
  Building2,
  Hammer,
  Sprout,
  Cpu,
  HardHat,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { ProductCatalogSection } from "@/components/ProductCatalogSection";
import { IndustryTileVisual } from "@/components/IndustryTileVisual";
import { DispatchGallerySection } from "@/components/DispatchGallerySection";
import { LogisticsSupplyChainSection } from "@/components/LogisticsSupplyChainSection";
import { BannerRfqForm } from "@/components/BannerRfqForm";

const PILLAR_ICONS = [Factory, Boxes, Globe2, Wrench, Compass];
const ABOUT_PILLAR_ICONS = [Target, Handshake, ShieldCheck];

const INDUSTRY_ICONS = [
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

export default function HomePage() {
  return (
    <div className="bg-white text-slate-800">
      {/* 1. FULL-BLEED CURVED METALLIC-GOLD HERO SECTION */}
      <section className="relative overflow-hidden bg-white border-b border-[#DBE3EE]">
        <div className="relative lg:min-h-[520px] flex flex-col lg:flex-row items-stretch">
          {/* Desktop Full-Bleed Right Industrial Photo */}
          <div className="hidden lg:block absolute inset-y-0 right-0 w-[66%] bg-[#6C9FD0]">
            <Image
              src="/images/hero-engineer.jpg"
              alt="Azotech Alloys Industrial Engineering, Refinery and Process Equipment Solutions"
              fill
              priority
              sizes="68vw"
              className="object-cover object-right"
            />
          </div>

          {/* Desktop Sweeping Pearl-White + Sculpted 3D Metallic Gold Ribbon */}
          <svg
            viewBox="0 0 1440 540"
            preserveAspectRatio="none"
            className="hidden lg:block pointer-events-none absolute inset-0 h-full w-full z-10"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="heroCurveBg" x1="0" y1="0" x2="680" y2="540" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F0F4FA" />
                <stop offset="55%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F5F8FC" />
              </linearGradient>
              {/* Cross-sectional 3D Satin Metallic Gold Gradient */}
              <linearGradient id="heroGoldRibbon" x1="600" y1="220" x2="735" y2="250" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FDF3CE" />
                <stop offset="28%" stopColor="#F5D372" />
                <stop offset="68%" stopColor="#D69C27" />
                <stop offset="100%" stopColor="#B87E14" />
              </linearGradient>
              {/* Soft Inner Highlight Edge */}
              <linearGradient id="heroGoldSheen" x1="580" y1="0" x2="620" y2="540" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFF8E1" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#F8DC88" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#FFF4CC" stopOpacity="0.85" />
              </linearGradient>
              <filter id="arcShadow" x="-10%" y="-10%" width="130%" height="130%">
                <feDropShadow dx="4" dy="2" stdDeviation="7" floodColor="#0F2B4D" floodOpacity="0.18" />
              </filter>
            </defs>

            {/* Outer Sculpted Metallic Gold Crescent Ribbon */}
            <path
              d="M 590,0 C 735,105 748,295 538,540 L 485,540 C 678,315 692,135 580,0 Z"
              fill="url(#heroGoldRibbon)"
              filter="url(#arcShadow)"
            />

            {/* Soft Champagne-Gold Inner Fold Highlight */}
            <path
              d="M 584,0 C 696,135 684,315 495,540 L 512,540 C 702,315 712,135 592,0 Z"
              fill="url(#heroGoldSheen)"
            />

            {/* Left Bright Pearl-White Curved Surface */}
            <path
              d="M 0,0 L 585,0 C 695,135 682,315 492,540 L 0,540 Z"
              fill="url(#heroCurveBg)"
            />
          </svg>

          {/* Left Content Column inside Max-Width Container */}
          <div className="relative z-20 mx-auto max-w-[1360px] w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-10 sm:py-14 lg:py-16 flex items-center">
            <div className="w-full lg:w-[46%] space-y-5">
              {/* Brand Eyebrow */}
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[3px] w-8 rounded-full bg-[#C8922B]" />
                <span className="text-sm font-bold tracking-wide text-[#0F2B4D]">
                  {COMPANY.heroPill}
                </span>
              </div>

              {/* Bold Split-Color Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-extrabold tracking-tight text-[#0F2B4D] leading-[1.12]">
                Engineering-Grade
                <br />
                Materials &amp;
                <br />
                <span className="text-[#B8821D]">Industrial Solutions</span>
              </h1>

              {/* Concise Corporate Description */}
              <p className="text-sm sm:text-base text-[#334155] leading-relaxed max-w-md">
                {COMPANY.heroDescription}
              </p>

              {/* Pill-Shaped CTAs matching reference */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-[#0F2B4D] bg-gradient-to-r from-[#F2CC68] via-[#E1AD3B] to-[#C8922B] shadow-[0_6px_18px_rgba(200,146,43,0.32)] hover:brightness-105 transition-all"
                >
                  <span>Explore Products</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-[#0F2B4D] bg-white border border-[#94A3B8]/60 shadow-xs hover:border-[#0F2B4D] hover:bg-[#F4F7FB] transition-all"
                >
                  <FileCheck2 className="h-4 w-4 text-[#0F2B4D]" />
                  <span>Get a Quote</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Mobile / Tablet Visual (Below Text on Small Screens) */}
          <div className="lg:hidden relative h-64 sm:h-80 w-full border-t-4 border-[#C8922B]">
            <Image
              src="/images/hero-engineer.jpg"
              alt="Azotech Alloys Industrial Engineering, Refinery and Process Equipment Solutions"
              fill
              priority
              sizes="100vw"
              className="object-cover object-right"
            />
          </div>
        </div>

        {/* DOCKED 5-PILLAR CAPABILITY BAR (Clean White Strip with Gold Icons & Hairlines) */}
        <div className="bg-white border-t border-[#DBE3EE]">
          <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-[#E2E8F0]">
              {COMPANY.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <div
                    key={pillar.title}
                    className={`py-4 px-3 sm:px-4 flex items-center gap-3 hover:bg-[#FAFBFD] transition-colors ${
                      idx === 4 ? "sm:col-span-2 lg:col-span-1" : ""
                    }`}
                  >
                    <div className="h-10 w-10 rounded-lg bg-[#FDF8EC] border border-[#F0DCAB] flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5 text-[#C8922B]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-[#0F2B4D] leading-tight">
                        {pillar.title}
                      </p>
                      <p className="text-xs font-medium text-[#64748B] truncate mt-0.5">
                        {pillar.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. ROYAL NAVY & METALLIC GOLD TAGLINE STRIP */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#081A36] via-[#0B2244] to-[#081A36] text-white border-y border-[#1A3968]">
        {/* Subtle Metallic Gold Bottom-Right Crescent Accent */}
        <svg
          viewBox="0 0 240 120"
          className="pointer-events-none absolute right-0 bottom-0 h-full w-40 opacity-90"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="taglineGoldSweep" x1="40" y1="120" x2="240" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C8922B" />
              <stop offset="60%" stopColor="#E6BA56" />
              <stop offset="100%" stopColor="#F5D67B" />
            </linearGradient>
          </defs>
          <path d="M 10,120 C 130,115 205,70 240,0 L 240,120 Z" fill="url(#taglineGoldSweep)" />
          <path d="M 45,120 C 155,112 215,75 240,22 L 240,120 Z" fill="#FFFFFF" opacity="0.92" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 py-6 text-center space-y-1.5">
          <div className="flex items-center justify-center gap-4">
            <span className="hidden sm:block h-[3px] w-10 rounded-full bg-[#E1AD3B]" />
            <h2 className="text-base sm:text-xl font-extrabold tracking-wide text-white">
              {COMPANY.tagline}
            </h2>
            <span className="hidden sm:block h-[3px] w-10 rounded-full bg-[#E1AD3B]" />
          </div>
          <p className="text-xs sm:text-sm font-medium text-slate-200">
            {COMPANY.subTagline}
          </p>
        </div>
      </section>

      {/* 3. ABOUT AZOTECH INDIA PVT. LTD. */}
      <section id="about" className="py-14 lg:py-20 bg-gradient-to-b from-white to-[#F7F9FC]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Curved Refinery & Stainless Piping Visual */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/11] w-full">
                <Image
                  src="/images/about-refinery.jpg"
                  alt="Azotech India Pvt. Ltd. Refinery & Stainless Steel Process Piping"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-contain"
                />
              </div>
            </div>

            {/* Right Text Content */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0F2B4D]">
                  <span className="h-[3px] w-6 rounded-full bg-[#C8922B]" />
                  <span>About Us</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F2B4D]">
                  Azotech <span className="text-[#B8821D]">India Pvt. Ltd.</span>
                </h2>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#334155]">
                {COMPANY.aboutOverview}
              </p>

              <p className="text-sm leading-relaxed text-[#475569]">
                From Flanges, Fittings and Fasteners to Special Alloy Materials, Industrial Valves,
                Refractory Products, Pressure Vessels and Heat Exchangers, we bring together
                manufacturing expertise, quality materials and dependable supply under one roof.
              </p>

              {/* 3 Horizontal Icon Pillars: Objective / Commitment / Promise */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-3">
                {COMPANY.aboutPillars.map((box, idx) => {
                  const Icon = ABOUT_PILLAR_ICONS[idx % ABOUT_PILLAR_ICONS.length];
                  return (
                    <div key={box.title} className="flex items-center gap-3">
                      <div className="h-11 w-11 rounded-full bg-[#FDF8EC] border border-[#F0DCAB] flex items-center justify-center shrink-0">
                        <Icon className="h-5 w-5 text-[#C8922B]" />
                      </div>
                      <h3 className="text-sm font-extrabold text-[#0F2B4D]">{box.title}</h3>
                    </div>
                  );
                })}
              </div>

              <div className="pt-1">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#0F2B4D] hover:text-[#B8821D] transition-colors"
                >
                  <span>Read more about Azotech Quality &amp; Traceability</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR CORE PRODUCT & ENGINEERING SOLUTIONS (ALL 12 LINES — 6x2 SHOWCASE) */}
      <section id="products" className="py-14 lg:py-16 bg-[#F4F7FB] border-y border-[#DBE3EE]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0F2B4D]">
                <span className="h-[3px] w-6 rounded-full bg-[#C8922B]" />
                <span>Our Products</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B4D]">
                Our Core Product &amp; Engineering Solutions
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#475569] max-w-sm md:text-right leading-relaxed">
              A comprehensive range of industrial products and engineered solutions for critical
              applications.
            </p>
          </div>

          <ProductCatalogSection variant="compact" />
        </div>
      </section>

      {/* 5. SPECIALITY METALS & PROCESS EQUIPMENT SPLIT FEATURE */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Panel: Speciality Metals & Industrial Raw Materials */}
            <div className="lg:col-span-7 relative rounded-3xl overflow-hidden shadow-[0_14px_38px_rgba(11,34,68,0.16)] bg-[#062247] min-h-[410px] flex flex-col justify-between p-6 sm:p-8">
              <Image
                src="/images/speciality-metals-bg.jpg"
                alt="Speciality Metals and Alloy Round Bars"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-left"
              />
              {/* Mobile Readability Scrim + Desktop Gradient keeping steel bars crisp */}
              <div
                className="pointer-events-none absolute inset-0 bg-[#052044]/85 lg:bg-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#052349]/75 lg:to-[#041835]/95"
                aria-hidden="true"
              />

              <div className="relative z-10 lg:pl-[31%] space-y-4">
                <div className="space-y-1.5">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    Speciality Metals &amp;{" "}
                    <span className="block text-[#F4CA64]">Industrial Raw Materials</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    We stock and supply industrial raw materials in a wide range of high-performance
                    metallurgies, including:
                  </p>
                </div>

                {/* Exact 2-Column Metallurgy Checklist with Filled Gold Circles */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 pt-0.5">
                  <div className="space-y-2">
                    {[
                      { label: "Stainless Steel", href: "/materials#stainless-steel" },
                      { label: "Inconel (600/601/602CA/625/718)", href: "/materials#inconel" },
                      { label: "Monel", href: "/materials#monel" },
                      { label: "Hastelloy", href: "/materials#hastelloy" },
                      { label: "Alloy Steel", href: "/materials#alloy-steel" },
                      { label: "Carbon Steel", href: "/materials#carbon-steel" },
                    ].map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-white hover:text-[#F4CA64] transition-colors"
                      >
                        <span className="h-4 w-4 rounded-full bg-[#F4CA64] flex items-center justify-center shrink-0">
                          <Check className="h-2.5 w-2.5 text-[#062247] stroke-[3]" />
                        </span>
                        <span className="truncate">{item.label}</span>
                      </Link>
                    ))}
                  </div>

                  <div className="space-y-2">
                    {[
                      { label: "Copper Nickel", href: "/materials#copper-nickel" },
                      { label: "Duplex Steel", href: "/materials#duplex-steel" },
                      { label: "Titanium", href: "/materials#titanium" },
                      { label: "SMO 254", href: "/materials#smo-254" },
                      { label: "Nickel Alloy", href: "/materials#nickel-alloy" },
                      { label: "Zirconium", href: "/materials#zirconium" },
                      { label: "FRP & GRP Material", href: "/materials#frp-grp" },
                      { label: "Other Speciality Alloys", href: "/materials" },
                    ].map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-white hover:text-[#F4CA64] transition-colors"
                      >
                        <span className="h-4 w-4 rounded-full bg-[#F4CA64] flex items-center justify-center shrink-0">
                          <Check className="h-2.5 w-2.5 text-[#062247] stroke-[3]" />
                        </span>
                        <span className="truncate">{item.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Warm Champagne Pill Footer Banner */}
              <div className="relative z-10 lg:pl-[31%] pt-5">
                <Link
                  href="/materials"
                  className="flex items-center gap-3 rounded-2xl sm:rounded-full bg-[#FCEBC2] hover:bg-[#FBE2A4] px-4 sm:px-5 py-3 sm:py-2.5 text-xs font-bold text-[#0F2B4D] shadow-sm transition-colors"
                >
                  <div className="h-8 w-8 rounded-full bg-[#E9BE5B]/35 flex items-center justify-center shrink-0">
                    <Layers className="h-4 w-4 text-[#9E6E16]" />
                  </div>
                  <span className="leading-snug">
                    Available in Plates, Pipes, Tubes and other industrial forms, subject to
                    application and specification.
                  </span>
                </Link>
              </div>
            </div>

            {/* Right Panel: Process Equipment & Fabrication */}
            <Link
              href="/capabilities"
              className="group lg:col-span-5 relative rounded-3xl overflow-hidden border border-[#DBE3EE] bg-[#F4F6FA] shadow-[0_10px_30px_rgba(15,43,77,0.06)] hover:border-[#C8922B] transition-all sm:min-h-[410px] p-6 sm:p-8 flex flex-col justify-start gap-5 sm:gap-6"
            >
              <Image
                src="/images/process-equipment-bg.png"
                alt="Azotech Pressure Vessels, Heat Exchangers and Process Equipment Fabrication"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="hidden sm:block object-cover object-right-bottom transition-transform duration-300 group-hover:scale-[1.02]"
              />
              {/* Soft Top/Left Wash for Crisp Readability */}
              <div
                className="pointer-events-none hidden sm:block absolute inset-0 bg-gradient-to-br from-white/95 via-white/75 to-transparent"
                aria-hidden="true"
              />

              {/* Full-Width Header matching reference */}
              <div className="relative z-10 flex items-start gap-3.5">
                <div className="h-12 w-12 rounded-2xl bg-[#FDF5E2] border border-[#F0DCAB] flex items-center justify-center shrink-0">
                  <Cog className="h-7 w-7 text-[#C8922B]" />
                </div>
                <div className="space-y-1">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F2B4D] leading-tight">
                    Process Equipment &amp; Fabrication
                  </h2>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    Our fabrication capabilities extend to critical process equipment and engineered
                    components.
                  </p>
                </div>
              </div>

              {/* Left-Aligned 5-Item Filled Gold Check List */}
              <ul className="relative z-10 space-y-3 sm:space-y-3.5 sm:max-w-[58%] pt-1 sm:pt-2">
                {[
                  "Pressure Vessels",
                  "Heat Exchangers",
                  "Distillation Columns",
                  "Fabricated Components",
                  "Custom Industrial Fabrications",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-extrabold text-[#0F2B4D]"
                  >
                    <span className="h-4.5 w-4.5 rounded-full bg-[#F2C75C] flex items-center justify-center shrink-0">
                      <Check className="h-3 w-3 text-[#0F2B4D] stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Mobile Vessel Preview */}
              <div className="sm:hidden relative h-48 w-full rounded-2xl overflow-hidden bg-white border border-[#E2E8F0]">
                <Image
                  src="/images/process-equipment-bg.png"
                  alt="Azotech Pressure Vessels and Process Equipment"
                  fill
                  sizes="100vw"
                  className="object-cover object-right"
                />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. OUR CAPABILITIES — MATERIAL TO SOLUTION STRIP */}
      <section className="py-10 lg:py-12 bg-[#F4F7FB] border-y border-[#DBE3EE]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            {/* Left Heading Block */}
            <div className="lg:w-[30%] shrink-0 space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0F2B4D]">
                <span className="h-[3px] w-6 rounded-full bg-[#C8922B]" />
                <span>Our Capabilities</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B4D] leading-tight">
                Material to Solution —
                <span className="block">All Under One Roof</span>
              </h2>
            </div>

            {/* Right 5 Horizontal Process Tiles */}
            <div className="lg:w-[70%] grid grid-cols-2 sm:grid-cols-3 lg:flex lg:items-center lg:justify-between gap-3 lg:gap-1.5">
              {[
                { title: "Material Selection", Icon: Layers },
                { title: "Manufacturing", Icon: Cog },
                { title: "Fabrication", Icon: Wrench },
                { title: "Quality Control", Icon: ShieldCheck },
                { title: "Supply & Logistics", Icon: Truck },
              ].map((step, idx, arr) => {
                const Icon = step.Icon;
                return (
                  <React.Fragment key={step.title}>
                    <Link
                      href="/capabilities"
                      className="group flex-1 min-w-[116px] rounded-2xl bg-white border border-[#E2E8F0] px-3 py-4 shadow-[0_6px_18px_rgba(15,43,77,0.06)] hover:border-[#C8922B] hover:-translate-y-0.5 transition-all flex flex-col items-center justify-center text-center gap-2.5"
                    >
                      <Icon className="h-8 w-8 text-[#C8922B] stroke-[1.75] group-hover:scale-105 transition-transform" />
                      <span className="text-xs font-extrabold text-[#0F2B4D] leading-tight">
                        {step.title}
                      </span>
                    </Link>
                    {idx < arr.length - 1 && (
                      <ChevronRight
                        className="hidden lg:block h-4 w-4 text-[#C8922B] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. INDUSTRIES WE SERVE (6x2 PHOTO & VISUAL TILE GRID) */}
      <section id="industries" className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0F2B4D]">
                <span className="h-[3px] w-6 rounded-full bg-[#C8922B]" />
                <span>Industries We Serve</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B4D]">
                Industries We Serve
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#475569] max-w-md md:text-right leading-relaxed">
              Our products and engineering solutions are suitable for a wide range of industrial
              sectors.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {COMPANY.industries.map((sector, idx) => {
              const Icon = INDUSTRY_ICONS[idx % INDUSTRY_ICONS.length];
              const shortLabel =
                sector.name === "Chemical Processing"
                  ? "Chemical"
                  : sector.name === "Power Generation"
                    ? "Power"
                    : sector.name === "Steel & Metallurgy"
                      ? "Steel"
                      : sector.name;

              return (
                <Link
                  key={sector.name}
                  href="/industries"
                  className="group relative h-32 sm:h-36 rounded-2xl overflow-hidden border border-[#DBE3EE] shadow-[0_6px_18px_rgba(15,43,77,0.08)] hover:border-[#C8922B] hover:-translate-y-0.5 transition-all"
                >
                  <IndustryTileVisual sector={shortLabel} />
                  {/* Sleek Royal Navy Bottom Label Overlay */}
                  <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#061C3D] via-[#061C3D]/85 to-transparent flex items-end justify-center pb-2.5 px-2">
                    <div className="inline-flex items-center gap-1.5 text-center">
                      <Icon className="h-3.5 w-3.5 text-[#F4CA64] shrink-0" />
                      <span className="text-xs font-extrabold text-white leading-tight">
                        {shortLabel}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. WHY CHOOSE AZOTECH? (6-COLUMN CLEAN CARD ROW) */}
      <section className="py-14 lg:py-16 bg-[#F6F8FC] border-y border-[#DBE3EE]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0F2B4D]">
                <span className="h-[3px] w-6 rounded-full bg-[#C8922B]" />
                <span>Why Choose Azotech?</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B4D]">
                Why Choose Azotech?
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#475569] max-w-md md:text-right leading-relaxed">
              The right combination of engineering expertise, quality, material know-how and supply
              capability that makes us a dependable industrial partner.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {[
              {
                title: "Engineering-Focused Expertise",
                Icon: Cog,
              },
              {
                title: "Quality-Driven Approach",
                Icon: Award,
              },
              {
                title: "Wide Material Expertise",
                Icon: Layers,
              },
              {
                title: "Manufacturing + Supply Capability",
                Icon: Factory,
              },
              {
                title: "Customized Solutions",
                Icon: Wrench,
              },
              {
                title: "Dependable Industrial Partner",
                Icon: Handshake,
              },
            ].map((item) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white border border-[#E2E8F0] px-4 py-6 text-center shadow-[0_6px_18px_rgba(15,43,77,0.05)] hover:border-[#C8922B] hover:-translate-y-0.5 transition-all flex flex-col items-center justify-center gap-3"
                >
                  <div className="h-12 w-12 rounded-2xl bg-[#FDF8EC] border border-[#F0DCAB] flex items-center justify-center shrink-0">
                    <Icon className="h-6 w-6 text-[#C8922B]" />
                  </div>
                  <h3 className="text-sm font-extrabold text-[#0F2B4D] leading-snug">
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. OUR ACTUAL DISPATCHES FROM MUMBAI WAREHOUSE TO GLOBAL CLIENTS */}
      <section id="dispatch" className="py-14 lg:py-16 bg-white border-b border-[#DBE3EE]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0F2B4D]">
                <span className="h-[3px] w-6 rounded-full bg-[#C8922B]" />
                <span>Mumbai Warehouse &amp; Global Export Proof</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B4D]">
                Our Actual Dispatches from Mumbai Warehouse to Global Clients
              </h2>
            </div>
            <div className="flex flex-col md:items-end gap-2">
              <p className="text-xs sm:text-sm text-[#475569] max-w-md md:text-right leading-relaxed">
                Real workshop fabrication, calibrated dimensional QC inspections, and seaworthy
                Mumbai warehouse dispatches shipped to global EPC clients.
              </p>
              <Link
                href="/dispatch"
                className="text-xs font-extrabold text-[#B8821D] hover:text-[#0F2B4D] transition-colors"
              >
                Open Dedicated Dispatch Showcase
              </Link>
            </div>
          </div>

          <DispatchGallerySection initialLimit={4} />
        </div>
      </section>

      {/* 10. AZOTECH LOGISTICS & SUPPLY CHAIN */}
      <LogisticsSupplyChainSection />

      {/* 11. WELDER SPECIFICATION-TO-SOLUTION RFQ BANNER */}
      <section className="relative overflow-hidden bg-[#061A3A] text-white border-t border-[#163663]">
        <Image
          src="/images/welder-rfq-bg.jpg"
          alt="Precision Industrial Welding and Custom Fabrication at Azotech"
          fill
          sizes="100vw"
          className="object-cover object-left"
        />
        {/* Mobile Scrim + Desktop Readability Overlay leaving Welder & Sparks Bright on Left */}
        <div
          className="pointer-events-none absolute inset-0 bg-[#061A3A]/85 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#061A3A]/10 lg:via-[#061A3A]/85 lg:to-[#061A3A]/95"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Middle-Left Copy (Offset past the welder on desktop) */}
            <div className="lg:col-span-6 lg:pl-[28%] space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-slate-100">
                <span className="h-[3px] w-6 rounded-full bg-[#E1AD3B]" />
                <span>From Specification to Solution</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                Let&rsquo;s Build Your Next
                <span className="block text-[#F4CA64]">Industrial Solution.</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-md">
                Have a challenging material requirement or an upcoming fabrication project? Share
                your drawing, specification, material grade, size or project requirement with our
                team.
              </p>
            </div>

            {/* Right Compact Inline Form */}
            <div className="lg:col-span-6">
              <BannerRfqForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
