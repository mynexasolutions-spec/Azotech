import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, PackageCheck, Microscope, Phone } from "lucide-react";
import { DispatchGallerySection } from "@/components/DispatchGallerySection";
import { LogisticsSupplyChainSection } from "@/components/LogisticsSupplyChainSection";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Our Actual Dispatches from Mumbai Warehouse to Global Clients",
  description:
    "View actual Mumbai warehouse inventory, Hastelloy & Inconel components, heat exchangers, calibrated dimensional QC checks, and ISPM-15 export dispatches to global clients by Azotech India Pvt. Ltd.",
};

export default function DispatchPage() {
  return (
    <div className="bg-white">
      {/* Curved Hero Banner */}
      <section className="relative overflow-hidden bg-white border-b border-[#DBE3EE]">
        <div className="relative lg:min-h-[360px] flex flex-col lg:flex-row items-stretch">
          <div className="hidden lg:block absolute inset-y-0 right-0 w-[56%] bg-[#EEF2F7]">
            <Image
              src="/images/actual/port-export-ship.jpg"
              alt="Actual Export Ship & Container Dispatch from Mumbai Warehouse by Azotech India Pvt. Ltd."
              fill
              priority
              sizes="58vw"
              className="object-cover object-center"
            />
          </div>

          <svg
            viewBox="0 0 1440 400"
            preserveAspectRatio="none"
            className="hidden lg:block pointer-events-none absolute inset-0 h-full w-full z-10"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="dspCurveBg" x1="0" y1="0" x2="720" y2="400" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F0F4FA" />
                <stop offset="60%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F5F8FC" />
              </linearGradient>
              <linearGradient id="dspGoldRibbon" x1="650" y1="150" x2="785" y2="190" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FDF3CE" />
                <stop offset="35%" stopColor="#F5D372" />
                <stop offset="75%" stopColor="#D69C27" />
                <stop offset="100%" stopColor="#B87E14" />
              </linearGradient>
            </defs>
            <path
              d="M 660,0 C 795,90 805,235 605,400 L 555,400 C 745,240 755,105 645,0 Z"
              fill="url(#dspGoldRibbon)"
            />
            <path
              d="M 0,0 L 650,0 C 755,105 745,240 562,400 L 0,400 Z"
              fill="url(#dspCurveBg)"
            />
          </svg>

          <div className="relative z-20 mx-auto max-w-[1360px] w-full px-6 sm:px-10 lg:px-14 xl:px-16 py-12 lg:py-14 flex items-center">
            <div className="w-full lg:w-[50%] space-y-4">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[3px] w-8 rounded-full bg-[#C8922B]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F2B4D]">
                  Mumbai Warehouse &amp; Global Export Proof
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F2B4D] leading-[1.14]">
                Our Actual Dispatches from{" "}
                <span className="block text-[#B8821D]">Mumbai Warehouse to Global Clients</span>
              </h1>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-xl">
                Unedited shop-floor and Mumbai warehouse photographs of finished Hastelloy &amp;
                forged flanges, heat exchangers, boxed fasteners, calibrated QC checks, and
                seaworthy ISPM-15 export shipments dispatched worldwide.
              </p>
            </div>
          </div>

          <div className="lg:hidden relative h-52 sm:h-64 w-full border-t-4 border-[#C8922B]">
            <Image
              src="/images/actual/port-export-ship.jpg"
              alt="Actual Export Ship & Container Dispatch from Mumbai Warehouse by Azotech India Pvt. Ltd."
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="py-8 bg-[#F6F8FC] border-b border-[#DBE3EE]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              title: "Actual Shop-Floor & Forged Parts",
              desc: "Hastelloy B564 flanges, hot forgings, pressure vessels, and ASME butt-weld fittings.",
              Icon: ShieldCheck,
            },
            {
              title: "100% Calibrated Dimensional QC",
              desc: "Digital & dial vernier caliper checks, ultrasonic plate testing, and PMI verification.",
              Icon: Microscope,
            },
            {
              title: "Mumbai Warehouse Global Dispatches",
              desc: "ISPM-15 export wooden boxes, boxed fasteners, low-bed trailers, and port containers.",
              Icon: PackageCheck,
            },
          ].map((item) => {
            const Icon = item.Icon;
            return (
              <div key={item.title} className="steel-card rounded-2xl p-5 flex items-start gap-3.5">
                <div className="h-10 w-10 rounded-xl bg-[#FDF8EC] border border-[#F0DCAB] flex items-center justify-center shrink-0">
                  <Icon className="h-5 w-5 text-[#C8922B]" />
                </div>
                <div>
                  <h2 className="text-sm font-extrabold text-[#0F2B4D]">{item.title}</h2>
                  <p className="text-xs text-[#475569] leading-relaxed mt-0.5">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Full Interactive Gallery */}
      <section className="py-14 lg:py-16 bg-white border-b border-[#DBE3EE]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <DispatchGallerySection />
        </div>
      </section>

      {/* Azotech Logistics & Supply Chain (EXW, FCA, CIF, DDU, DDP Saudi Arabia) */}
      <LogisticsSupplyChainSection />

      {/* CTA Banner */}
      <section className="py-12 bg-[#F6F8FC]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="rounded-3xl bg-gradient-to-r from-[#0B2244] via-[#0F2B4D] to-[#0B2244] text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-[0_14px_38px_rgba(11,34,68,0.16)]">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F4CA64]">
                Built to Perform. Supplied with Confidence.
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Ready to Order From Azotech India Pvt. Ltd.?
              </h2>
              <p className="text-sm text-slate-200">
                Request pricing, stock availability, or custom manufacturing to your drawings.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-extrabold text-[#0F2B4D] bg-gradient-to-r from-[#F4D06F] via-[#E1AD3B] to-[#C8922B] shadow-md hover:brightness-105 transition-all"
              >
                <span>Send Enquiry</span>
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
