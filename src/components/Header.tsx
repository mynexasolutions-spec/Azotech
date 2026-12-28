"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  Mail,
  Building2,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { AzotechLogo } from "./AzotechLogo";
import { COMPANY } from "@/data/company";
import { PRODUCTS } from "@/data/products";
import { MATERIALS } from "@/data/materials";

type DropdownKey = "products" | "materials" | "capabilities" | null;

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);

  const isHome = pathname === "/";
  const isAbout = pathname.startsWith("/about");
  const isProducts = pathname.startsWith("/products");
  const isMaterials = pathname.startsWith("/materials");
  const isCapabilities = pathname.startsWith("/capabilities");
  const isIndustries = pathname.startsWith("/industries");
  const isDispatch = pathname.startsWith("/dispatch");
  const isContact = pathname.startsWith("/contact");

  const navLinkClass = (active: boolean) =>
    active
      ? "inline-flex items-center gap-1 px-2.5 xl:px-3.5 py-1.5 rounded-full text-[13px] xl:text-sm font-bold text-[#0F2B4D] bg-gradient-to-r from-[#F4D06F] via-[#E1AD3B] to-[#C8922B] shadow-[0_3px_10px_rgba(200,146,43,0.28)] transition-all whitespace-nowrap"
      : "inline-flex items-center gap-1 px-2 xl:px-3 py-1.5 rounded-full text-[13px] xl:text-sm font-semibold text-[#0F2B4D] hover:bg-[#F2F6FB] hover:text-[#B8821D] transition-colors whitespace-nowrap";

  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_2px_14px_rgba(15,43,77,0.06)]">
      {/* Royal Navy Top Utility Bar matching reference */}
      <div className="bg-[#0B2244] text-white border-b border-[#183868]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 h-9 flex items-center justify-between text-xs font-medium">
          <div className="flex items-center gap-4 sm:gap-5 overflow-x-auto no-scrollbar">
            <a
              href={COMPANY.contact.phoneHref}
              className="inline-flex items-center gap-1.5 text-white hover:text-[#F4D06F] transition-colors whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 text-[#E5B44B]" />
              <span>{COMPANY.contact.phone}</span>
            </a>
            <span className="hidden sm:inline text-white/30">|</span>
            <a
              href={`mailto:${COMPANY.contact.primaryEmail}`}
              className="inline-flex items-center gap-1.5 text-white hover:text-[#F4D06F] transition-colors whitespace-nowrap"
            >
              <Mail className="h-3.5 w-3.5 text-[#E5B44B]" />
              <span>{COMPANY.contact.primaryEmail}</span>
            </a>
            <span className="hidden md:inline text-white/30">|</span>
            <a
              href={`mailto:${COMPANY.contact.secondaryEmail}`}
              className="hidden md:inline-flex items-center gap-1.5 text-white/90 hover:text-[#F4D06F] transition-colors whitespace-nowrap"
            >
              <Mail className="h-3.5 w-3.5 text-[#E5B44B]" />
              <span>{COMPANY.contact.secondaryEmail}</span>
            </a>
          </div>

          <div className="hidden lg:flex items-center gap-2 text-white">
            <Building2 className="h-3.5 w-3.5 text-[#E5B44B]" />
            <span className="font-semibold tracking-wide">{COMPANY.legalName}</span>
          </div>
        </div>
      </div>

      {/* Crisp White Main Navigation Row */}
      <div className="bg-white border-b border-[#DBE3EE]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-10 xl:px-16 h-[70px] flex items-center justify-between gap-3 xl:gap-4">
          <Link href="/" className="shrink-0 focus:outline-none">
            <AzotechLogo variant="full" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Primary Navigation">
            <Link href="/" className={navLinkClass(isHome)}>
              Home
            </Link>

            <Link href="/about" className={navLinkClass(isAbout)}>
              About Us
            </Link>

            {/* Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("products")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link href="/products" className={navLinkClass(isProducts)}>
                <span>Products</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    openDropdown === "products" ? "rotate-180 text-[#C8922B]" : "text-[#475569]"
                  }`}
                />
              </Link>

              {openDropdown === "products" && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[740px]">
                  <div className="rounded-2xl bg-white border border-[#DBE3EE] shadow-[0_20px_50px_rgba(15,43,77,0.12)] p-5">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#EEF2F7]">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#B8821D]">
                          12 Core Engineering Product Lines
                        </p>
                        <p className="text-xs text-[#64748B]">
                          Plates, Pipes, Flanges, Inconel Ferrules, Valves, Fasteners &amp; More
                        </p>
                      </div>
                      <Link
                        href="/products"
                        onClick={() => setOpenDropdown(null)}
                        className="text-xs font-bold text-[#0F2B4D] hover:text-[#B8821D] inline-flex items-center gap-1"
                      >
                        View All
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {PRODUCTS.map((product) => (
                        <Link
                          key={product.slug}
                          href={`/products/${product.slug}`}
                          onClick={() => setOpenDropdown(null)}
                          className="flex items-center justify-between px-3 py-2 rounded-lg text-sm text-[#334155] hover:bg-[#F4F7FB] hover:text-[#0F2B4D] transition-colors group"
                        >
                          <span className="font-medium leading-snug">{product.name}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Materials Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("materials")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link href="/materials" className={navLinkClass(isMaterials)}>
                <span>Materials</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    openDropdown === "materials" ? "rotate-180 text-[#C8922B]" : "text-[#475569]"
                  }`}
                />
              </Link>

              {openDropdown === "materials" && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[620px]">
                  <div className="rounded-2xl bg-white border border-[#DBE3EE] shadow-[0_20px_50px_rgba(15,43,77,0.12)] p-5">
                    <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#EEF2F7]">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#B8821D]">
                        Speciality Metals &amp; Alloys
                      </p>
                      <Link
                        href="/materials"
                        onClick={() => setOpenDropdown(null)}
                        className="text-xs font-bold text-[#0F2B4D] hover:text-[#B8821D] inline-flex items-center gap-1"
                      >
                        All Grades
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {MATERIALS.map((mat) => (
                        <Link
                          key={mat.id}
                          href={`/materials#${mat.id}`}
                          onClick={() => setOpenDropdown(null)}
                          className="flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-semibold text-[#334155] hover:bg-[#F4F7FB] hover:text-[#0F2B4D] group"
                        >
                          <span className="leading-snug">{mat.name}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Capabilities Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("capabilities")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link href="/capabilities" className={navLinkClass(isCapabilities)}>
                <span>Capabilities</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    openDropdown === "capabilities" ? "rotate-180 text-[#C8922B]" : "text-[#475569]"
                  }`}
                />
              </Link>

              {openDropdown === "capabilities" && (
                <div className="absolute left-0 top-full pt-2 w-80">
                  <div className="rounded-2xl bg-white border border-[#DBE3EE] shadow-[0_20px_50px_rgba(15,43,77,0.12)] p-3 space-y-1">
                    {[
                      { label: "Process Equipment & Fabrication", href: "/capabilities#process-equipment" },
                      { label: "CNC Machining & ASME Welding", href: "/capabilities#machining-welding" },
                      { label: "NDT, PMI & EN 10204 3.1/3.2 QA", href: "/capabilities#ndt-qa" },
                      { label: "Seaworthy Export Packaging", href: "/capabilities#export-packaging" },
                      { label: "Actual Dispatch Gallery", href: "/dispatch" },
                    ].map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        onClick={() => setOpenDropdown(null)}
                        className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-[#334155] hover:bg-[#F4F7FB] hover:text-[#0F2B4D]"
                      >
                        <span>{sub.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link href="/industries" className={navLinkClass(isIndustries)}>
              Industries
            </Link>

            <Link
              href="/dispatch"
              title="Our Actual Dispatches from Mumbai Warehouse to Global Clients"
              className={navLinkClass(isDispatch)}
            >
              Dispatches
            </Link>

            <Link href="/contact" className={navLinkClass(isContact)}>
              Contact
            </Link>
          </nav>

          {/* Right Pill CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-[#0F2B4D] bg-gradient-to-r from-[#F4D06F] via-[#E1AD3B] to-[#C8922B] shadow-[0_4px_14px_rgba(200,146,43,0.3)] hover:brightness-105 transition-all whitespace-nowrap"
            >
              <span>Send Enquiry</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg border border-[#DBE3EE] text-[#0F2B4D] hover:bg-[#F5F8FC]"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[#DBE3EE] px-5 py-5 space-y-2 shadow-lg max-h-[82vh] overflow-y-auto">
          {[
            { label: "Home", href: "/", active: isHome },
            { label: "About Us", href: "/about", active: isAbout },
            { label: "Products (All 12 Lines)", href: "/products", active: isProducts },
            { label: "Speciality Materials", href: "/materials", active: isMaterials },
            { label: "Capabilities & QA", href: "/capabilities", active: isCapabilities },
            { label: "Industries We Serve", href: "/industries", active: isIndustries },
            { label: "Global Dispatches (Mumbai Warehouse)", href: "/dispatch", active: isDispatch },
            { label: "Contact", href: "/contact", active: isContact },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`block px-4 py-2.5 rounded-full text-sm font-bold ${
                item.active
                  ? "bg-gradient-to-r from-[#F4D06F] via-[#E1AD3B] to-[#C8922B] text-[#0F2B4D]"
                  : "text-[#0F2B4D] hover:bg-[#F5F8FC]"
              }`}
            >
              {item.label}
            </Link>
          ))}

          {/* Quick Capabilities Anchor Shortcuts on Mobile */}
          <div className="pt-2 pb-1 px-2 border-t border-[#EEF2F7] grid grid-cols-2 gap-1.5">
            {[
              { label: "Process Equipment", href: "/capabilities#process-equipment" },
              { label: "CNC & ASME Welding", href: "/capabilities#machining-welding" },
              { label: "NDT, PMI & MTC QA", href: "/capabilities#ndt-qa" },
              { label: "Export Packaging", href: "/capabilities#export-packaging" },
              { label: "Actual Dispatch Gallery", href: "/dispatch" },
            ].map((sub) => (
              <Link
                key={sub.href}
                href={sub.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-xl bg-[#F6F8FC] border border-[#E2E8F0] text-xs font-semibold text-[#334155] hover:text-[#0F2B4D]"
              >
                {sub.label}
              </Link>
            ))}
          </div>

          <div className="pt-2 border-t border-[#EEF2F7] flex flex-col gap-2">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-bold text-[#0F2B4D] bg-gradient-to-r from-[#F4D06F] via-[#E1AD3B] to-[#C8922B]"
            >
              <span>Send Enquiry</span>
            </Link>
            <a
              href={COMPANY.contact.phoneHref}
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-[#0F2B4D] bg-[#F4F7FB] border border-[#DBE3EE]"
            >
              <Phone className="h-3.5 w-3.5 text-[#C8922B]" />
              <span>Call {COMPANY.contact.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
