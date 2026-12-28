import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Ship, Truck, FileCheck2, ShieldCheck, Globe2, MapPin } from "lucide-react";

const INCOTERMS = [
  {
    code: "EXW",
    name: "Ex Works",
    desc: "Ready pickup directly from Azotech Mumbai warehouse with complete packing lists & MTCs.",
  },
  {
    code: "FCA",
    name: "Free Carrier",
    desc: "Delivered customs-cleared to your nominated forwarder or consolidation hub.",
  },
  {
    code: "CIF",
    name: "Cost, Insurance & Freight",
    desc: "Insured ocean & air freight directly to Jeddah, Dammam, or Jubail ports.",
  },
  {
    code: "DDU",
    name: "Delivered Duty Unpaid",
    desc: "Coordinated inland transit straight to your Saudi plant or EPC job site.",
  },
  {
    code: "DDP",
    name: "Door-to-Door",
    desc: "Turnkey customs clearance, SABER/SASO compliance & doorstep warehouse delivery.",
  },
];

export function LogisticsSupplyChainSection() {
  return (
    <section
      id="logistics-supply-chain"
      className="py-14 lg:py-16 bg-[#F6F8FC] border-b border-[#DBE3EE]"
    >
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0F2B4D]">
                <span className="h-[3px] w-6 rounded-full bg-[#C8922B]" />
                <span className="uppercase">Azotech Logistics &amp; Supply Chain</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#0F2B4D] leading-tight">
                Flexible Shipping &amp; Doorstep Delivery{" "}
                <span className="text-[#B8821D]">Across Saudi Arabia</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
              From our facility to your warehouse—delivered exactly the way your project demands.
              Backed by a strong international freight and customs clearance network, we provide
              end-to-end, customized logistics solutions across the entire Kingdom of Saudi Arabia.
              We supply materials on <strong className="text-[#0F2B4D]">EXW, FCA, CIF, DDU, and DDP (Door-to-Door)</strong>{" "}
              terms, ensuring full documentation compliance, secure export packaging, and on-time
              delivery directly to your site or warehouse.
            </p>

            {/* Key Delivery Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
              {[
                {
                  title: "Customs Clearance",
                  sub: "Full commercial invoice, CO, SASO & EN 10204 3.1/3.2 compliance.",
                  Icon: FileCheck2,
                },
                {
                  title: "ISPM-15 Export Crating",
                  sub: "Moisture-barrier VCI wraps, heat-treated timber boxes & container lashing.",
                  Icon: ShieldCheck,
                },
                {
                  title: "KSA Site-to-Site Delivery",
                  sub: "Jubail, Dammam, Riyadh, Yanbu, Jeddah & NEOM project corridors.",
                  Icon: MapPin,
                },
              ].map((pillar) => {
                const Icon = pillar.Icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-white border border-[#DBE3EE] p-4 space-y-1.5 shadow-xs"
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-[#C8922B] shrink-0" />
                      <h3 className="text-xs sm:text-sm font-extrabold text-[#0F2B4D]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-xs text-[#475569] leading-relaxed">{pillar.sub}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Visual Collage Column */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="steel-card rounded-3xl overflow-hidden bg-white">
              <div className="relative h-52 sm:h-56 w-full bg-[#EEF2F7]">
                <Image
                  src="/images/actual/port-export-ship.jpg"
                  alt="International Ocean Container Freight from Mumbai Warehouse to Saudi Arabia"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-[#DBE3EE] text-[11px] font-extrabold text-[#0F2B4D] shadow-xs">
                  <Ship className="h-3.5 w-3.5 text-[#C8922B]" />
                  <span>Mumbai to KSA &amp; Global Ports</span>
                </div>
              </div>
              <div className="px-5 py-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0F2B4D]">
                  <Globe2 className="h-4 w-4 text-[#C8922B]" />
                  <span>Ocean FCL/LCL &amp; Priority Air Freight</span>
                </div>
                <Link
                  href="/contact"
                  className="text-xs font-extrabold text-[#B8821D] hover:text-[#0F2B4D] transition-colors shrink-0"
                >
                  Request Freight Quote
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[#DBE3EE] p-4 flex items-center gap-4 shadow-xs">
              <div className="relative h-20 w-28 rounded-xl overflow-hidden shrink-0 border border-[#DBE3EE]">
                <Image
                  src="/images/dispatch/twin-crates-container.jpg"
                  alt="Stowed ISPM-15 Export Crates in Container"
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </div>
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0F2B4D]">
                  <Truck className="h-3.5 w-3.5 text-[#C8922B]" />
                  <span>Direct Door-to-Door (DDP) Dispatch</span>
                </div>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Seaworthy fumigated wooden cases strapped for direct offloading at your Saudi
                  warehouse or plant site.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Supported Incoterms Strip */}
        <div className="rounded-3xl bg-white border border-[#DBE3EE] p-5 sm:p-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#EEF2F7]">
            <h3 className="text-sm sm:text-base font-extrabold text-[#0F2B4D]">
              Flexible Commercial &amp; Delivery Incoterms We Support
            </h3>
            <span className="text-xs font-semibold text-[#B8821D]">
              EXW • FCA • CIF • DDU • DDP (Door-to-Door)
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-4">
            {INCOTERMS.map((term) => (
              <div
                key={term.code}
                className="rounded-2xl bg-[#F8FAFD] border border-[#E2E8F0] p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#0F2B4D] text-[#F4CA64] text-xs font-extrabold">
                    {term.code}
                  </span>
                  <span className="text-[11px] font-bold text-[#64748B] truncate">
                    {term.name}
                  </span>
                </div>
                <p className="text-xs text-[#475569] leading-relaxed">{term.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
