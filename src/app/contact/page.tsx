import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  FileCheck2,
  Layers,
  Cog,
  Truck,
  Globe2,
  Award,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { QuickRfqForm } from "@/components/QuickRfqForm";
import { ContactFaqSection } from "@/components/ContactFaqSection";
import { LogisticsSupplyChainSection } from "@/components/LogisticsSupplyChainSection";

export const metadata: Metadata = {
  title: "Send Enquiry & Request for Quotation (RFQ)",
  description:
    "Send your industrial material or fabrication enquiry to Azotech India Pvt. Ltd. (AZOTECH ALLOYS) at +91 77380 73115, sales@azotech.in, or azotech13@gmail.com.",
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      {/* 1. CURVED ROYAL NAVY & METALLIC GOLD HERO BANNER */}
      <section className="relative overflow-hidden bg-white border-b border-[#DBE3EE]">
        <div className="relative lg:min-h-[380px] flex flex-col lg:flex-row items-stretch">
          {/* Desktop Full-Bleed Right Industrial Photo */}
          <div className="hidden lg:block absolute inset-y-0 right-0 w-[58%] bg-[#EDF2F7]">
            <Image
              src="/images/hero-industrial.jpg"
              alt="Azotech Alloys Industrial Materials and Export Supply"
              fill
              priority
              sizes="60vw"
              className="object-cover object-right"
            />
          </div>

          {/* Sculpted Pearl-White + Metallic Gold Curve Overlay */}
          <svg
            viewBox="0 0 1440 420"
            preserveAspectRatio="none"
            className="hidden lg:block pointer-events-none absolute inset-0 h-full w-full z-10"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="contactCurveBg" x1="0" y1="0" x2="720" y2="420" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F0F4FA" />
                <stop offset="60%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F5F8FC" />
              </linearGradient>
              <linearGradient id="contactGoldRibbon" x1="650" y1="160" x2="785" y2="200" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FDF3CE" />
                <stop offset="30%" stopColor="#F5D372" />
                <stop offset="70%" stopColor="#D69C27" />
                <stop offset="100%" stopColor="#B87E14" />
              </linearGradient>
            </defs>
            <path
              d="M 660,0 C 795,95 805,245 605,420 L 555,420 C 745,250 755,110 645,0 Z"
              fill="url(#contactGoldRibbon)"
            />
            <path
              d="M 0,0 L 650,0 C 755,110 745,250 562,420 L 0,420 Z"
              fill="url(#contactCurveBg)"
            />
          </svg>

          <div className="relative z-20 mx-auto max-w-[1360px] w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-12 lg:py-16 flex items-center">
            <div className="w-full lg:w-[50%] space-y-4">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[3px] w-8 rounded-full bg-[#C8922B]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F2B4D]">
                  From Specification to Solution
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F2B4D] leading-[1.14]">
                Send Your Enquiry &amp;{" "}
                <span className="block text-[#B8821D]">Request a Technical Quote</span>
              </h1>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-xl">
                Share your drawing, bill of materials, alloy grade, size, or project schedule with{" "}
                <strong className="text-[#0F2B4D]">{COMPANY.legalName}</strong>. Our engineering
                and export desk responds promptly with pricing, stock availability, and MTC
                compliance.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "24-Hr Quote Turnaround",
                  "EN 10204 3.1 / 3.2 MTC",
                  "Pan-India & Global Export",
                  "Custom Drawing Support",
                ].map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#DBE3EE] text-xs font-bold text-[#0F2B4D] shadow-xs"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#C8922B]" />
                    <span>{badge}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:hidden relative h-52 sm:h-64 w-full border-t-4 border-[#C8922B]">
            <Image
              src="/images/hero-industrial.jpg"
              alt="Azotech Alloys Industrial Materials and Export Supply"
              fill
              priority
              sizes="100vw"
              className="object-cover object-right"
            />
          </div>
        </div>
      </section>

      {/* 2. MAIN CONTACT DESK + EXTENDED INTERACTIVE RFQ FORM */}
      <section className="py-14 lg:py-16 bg-[#F6F8FC] border-b border-[#DBE3EE]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Sales Desk + Real QA & Export Visuals */}
          <div className="lg:col-span-5 space-y-6">
            <div className="steel-card rounded-3xl p-6 sm:p-7 space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#B8821D]">
                  Direct Communication
                </p>
                <h2 className="text-xl font-extrabold text-[#0F2B4D]">
                  Sales, Export &amp; Engineering Desk
                </h2>
              </div>

              <a
                href={COMPANY.contact.phoneHref}
                className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#F7F9FC] border border-[#E2E8F0] hover:border-[#C8922B] transition-colors"
              >
                <div className="h-11 w-11 rounded-xl bg-white border border-[#DBE3EE] flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5 text-[#C8922B]" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Mobile / WhatsApp (Priority Desk)
                  </p>
                  <p className="text-base font-extrabold text-[#0F2B4D]">
                    {COMPANY.contact.phone}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY.contact.primaryEmail}`}
                className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#F7F9FC] border border-[#E2E8F0] hover:border-[#C8922B] transition-colors"
              >
                <div className="h-11 w-11 rounded-xl bg-white border border-[#DBE3EE] flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5 text-[#C8922B]" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Official Sales &amp; RFQ Email
                  </p>
                  <p className="text-base font-extrabold text-[#0F2B4D]">
                    {COMPANY.contact.primaryEmail}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY.contact.secondaryEmail}`}
                className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#F7F9FC] border border-[#E2E8F0] hover:border-[#C8922B] transition-colors"
              >
                <div className="h-11 w-11 rounded-xl bg-white border border-[#DBE3EE] flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5 text-[#0F2B4D]" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Alternate Enquiry Email
                  </p>
                  <p className="text-base font-bold text-[#0F2B4D]">
                    {COMPANY.contact.secondaryEmail}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#F7F9FC] border border-[#E2E8F0]">
                <div className="h-11 w-11 rounded-xl bg-white border border-[#DBE3EE] flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5 text-[#64748B]" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Registered Office / Works
                  </p>
                  <p className="text-sm font-medium text-[#334155]">
                    {COMPANY.contact.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#EEF4FB] border border-[#D4E0EE]">
                <div className="h-11 w-11 rounded-xl bg-white border border-[#DBE3EE] flex items-center justify-center shrink-0">
                  <Clock className="h-5 w-5 text-[#0F2B4D]" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0F2B4D]">
                    Business Hours &amp; Support
                  </p>
                  <p className="text-xs text-[#334155] leading-relaxed">
                    Monday – Saturday • Dedicated urgent plant-shutdown &amp; export coordination
                  </p>
                </div>
              </div>
            </div>

            {/* Real QC & Export Logistics Proof Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="rounded-2xl overflow-hidden bg-white border border-[#DBE3EE] shadow-xs">
                <div className="relative h-44 w-full">
                  <Image
                    src="/images/qc-inspection.jpg"
                    alt="Dimensional Inspection & Quality Assurance at Azotech"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="px-4 py-3 flex items-center justify-between text-xs font-bold text-[#0F2B4D]">
                  <span>100% Dimensional &amp; PMI Verification</span>
                  <span className="text-[#B8821D]">QA Verified</span>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden bg-white border border-[#DBE3EE] shadow-xs">
                <div className="relative h-44 w-full">
                  <Image
                    src="/images/export-packaging.jpg"
                    alt="ISPM-15 Export Packaging & Global Dispatch"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="px-4 py-3 flex items-center justify-between text-xs font-bold text-[#0F2B4D]">
                  <span>Seaworthy ISPM-15 Export Packaging</span>
                  <span className="text-[#B8821D]">Global Ready</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Extended Technical RFQ Form */}
          <div className="lg:col-span-7 space-y-6">
            <QuickRfqForm extended />

            {/* Drawing / Spec Checklist Card */}
            <div className="rounded-3xl bg-white border border-[#DBE3EE] p-6 sm:p-7 space-y-4 shadow-xs">
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-[#C8922B]" />
                <h3 className="text-base font-extrabold text-[#0F2B4D]">
                  Quick Checklist for Faster Engineering Quotations
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#475569]">
                {[
                  "Product form & applicable standard (ASTM, ASME, API, DIN, EJMA)",
                  "Material grade or UNS number (e.g., Inconel 625, SS 316L, F51)",
                  "Nominal diameter, wall schedule / thickness & pressure class (150#–2500#)",
                  "Quantity, surface coating (PTFE/HDG), and TPI / EN 10204 3.1/3.2 needs",
                ].map((tip) => (
                  <div
                    key={tip}
                    className="flex items-start gap-2 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] p-3"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#C8922B] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW OUR RFQ & SUPPLY WORKFLOW OPERATES */}
      <section className="py-14 lg:py-16 bg-white border-b border-[#DBE3EE]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0F2B4D]">
                <span className="h-[3px] w-6 rounded-full bg-[#C8922B]" />
                <span>End-to-End Procurement Support</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B4D]">
                What Happens After You Send an Enquiry?
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#475569] max-w-md md:text-right">
              A transparent, engineering-led quoting and quality verification process built for EPC
              and industrial buyers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: "01",
                title: "Specification & BOM Review",
                desc: "Our sales engineers validate standards, material grades, dimensions, and drawing tolerances.",
                Icon: FileCheck2,
              },
              {
                step: "02",
                title: "Metallurgy & Stock Allocation",
                desc: "We match ready inventory across 13+ alloy families or schedule precision CNC manufacturing.",
                Icon: Layers,
              },
              {
                step: "03",
                title: "Formal Technical & Price Offer",
                desc: "Receive itemized commercial pricing, lead times, and EN 10204 3.1/3.2 QA commitments.",
                Icon: Cog,
              },
              {
                step: "04",
                title: "NDT, Crating & Global Dispatch",
                desc: "Complete PMI, hydro/NDT testing, TPI release, and ISPM-15 export crating to your site.",
                Icon: Truck,
              },
            ].map((item) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.step}
                  className="steel-card rounded-2xl p-6 space-y-3 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#EEF4FB] text-xs font-extrabold text-[#0F2B4D]">
                      STEP {item.step}
                    </span>
                    <div className="h-10 w-10 rounded-xl bg-[#FDF8EC] border border-[#F0DCAB] flex items-center justify-center">
                      <Icon className="h-5 w-5 text-[#C8922B]" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-extrabold text-[#0F2B4D]">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. AZOTECH LOGISTICS & SUPPLY CHAIN (SAUDI ARABIA & GLOBAL) */}
      <LogisticsSupplyChainSection />

      {/* 5. FREQUENTLY ASKED PROCUREMENT & TECHNICAL QUESTIONS */}
      <section className="py-14 lg:py-16 bg-white border-b border-[#DBE3EE]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0F2B4D]">
                <span className="h-[3px] w-6 rounded-full bg-[#C8922B]" />
                <span>Procurement FAQs</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B4D] leading-tight">
                Common Questions Before Ordering
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                Need clarification on test certificates, custom ferrules, NACE sour-service grades,
                or export timelines? Explore quick answers or call our desk directly.
              </p>
              <div className="rounded-2xl bg-white border border-[#DBE3EE] p-5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B8821D]">
                  <Globe2 className="h-4 w-4" />
                  <span>Global Export Compliance</span>
                </div>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Standards supported: ASTM, ASME, API, DIN, EN, EJMA, MSS SP-58/69, AWS, and NACE
                  MR0175 / ISO 15156.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ContactFaqSection />
            </div>
          </div>
        </div>
      </section>

      {/* 6. URGENT SHUTDOWN & DIRECT ASSISTANCE BANNER */}
      <section className="py-12 bg-[#F6F8FC]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="rounded-3xl bg-gradient-to-r from-[#0B2244] via-[#0F2B4D] to-[#0B2244] text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-[0_14px_38px_rgba(11,34,68,0.16)]">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F4CA64]">
                Urgent Shutdown or Custom Alloy Inquiry?
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Speak Directly With Our Engineering &amp; Sales Team
              </h2>
              <p className="text-sm text-slate-200">
                Get immediate stock checks for Inconel ferrules, forged flanges, valves, fasteners,
                gaskets, and refractory materials.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={COMPANY.contact.phoneHref}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-extrabold text-[#0F2B4D] bg-gradient-to-r from-[#F4D06F] via-[#E1AD3B] to-[#C8922B] shadow-md hover:brightness-105 transition-all"
              >
                <Phone className="h-4 w-4" />
                <span>Call {COMPANY.contact.phone}</span>
              </a>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-white border border-white/30 hover:bg-white/10 transition-colors"
              >
                <span>Browse All 12 Product Lines</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
