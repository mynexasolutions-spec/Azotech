import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ChevronRight } from "lucide-react";
import { AzotechLogo } from "./AzotechLogo";
import { COMPANY } from "@/data/company";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#061A3A] text-white border-t border-[#163663]">
      {/* Royal Navy + Sweeping Gold Wave + Illuminated Refinery Skyline Background */}
      <Image
        src="/images/footer-refinery-bg.jpg"
        alt="Azotech Alloys Industrial Refinery Horizon"
        fill
        sizes="100vw"
        className="object-cover object-bottom opacity-95"
      />
      {/* Mobile-Friendly Readability Wash + Desktop Top Wash */}
      <div
        className="pointer-events-none absolute inset-0 bg-[#061A3A]/85 md:bg-transparent md:bg-gradient-to-b md:from-[#061A3A]/90 md:via-[#061A3A]/70 md:to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 pt-12 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
          {/* Column 1: Logo & Legal Name */}
          <div className="lg:col-span-3 space-y-3">
            <AzotechLogo variant="full" tone="dark" />
            <p className="text-sm font-bold text-white tracking-wide">
              {COMPANY.legalName}
            </p>
          </div>

          {/* Column 2: Promise & Capabilities Tagline */}
          <div className="lg:col-span-3 pt-5 border-t border-white/10 md:pt-0 md:border-t-0 lg:border-l lg:border-white/15 lg:pl-6 space-y-3">
            <p className="text-sm font-extrabold text-[#F4CA64] leading-snug">
              Built to Perform.
              <span className="block">Supplied with Confidence.</span>
            </p>
            <p className="text-xs text-slate-200 leading-relaxed">
              Manufacture • Supply • Stock •
              <span className="block">Fabrication • Engineering Solutions</span>
            </p>
          </div>

          {/* Column 3: Quick Links */}
          <div className="lg:col-span-2 pt-5 border-t border-white/10 md:pt-0 md:border-t-0 lg:border-l lg:border-white/15 lg:pl-6 space-y-2.5">
            <h3 className="text-sm font-extrabold text-white">Quick Links</h3>
            <ul className="space-y-1.5 text-xs font-medium text-slate-200">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Products", href: "/products" },
                { label: "Materials", href: "/materials" },
                { label: "Capabilities", href: "/capabilities" },
                { label: "Actual Dispatch", href: "/dispatch" },
                { label: "Industries", href: "/industries" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 hover:text-[#F4CA64] transition-colors"
                  >
                    <ChevronRight className="h-3 w-3 text-[#F4CA64]" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div className="lg:col-span-3 pt-5 border-t border-white/10 md:pt-0 md:border-t-0 lg:border-l lg:border-white/15 lg:pl-6 space-y-3">
            <h3 className="text-sm font-extrabold text-white">Contact Us</h3>
            <div className="space-y-2.5 text-xs text-slate-100">
              <a
                href={COMPANY.contact.phoneHref}
                className="flex items-center gap-2.5 hover:text-[#F4CA64] transition-colors font-semibold"
              >
                <Phone className="h-4 w-4 text-[#F4CA64] shrink-0" />
                <span>{COMPANY.contact.phone}</span>
              </a>
              <a
                href={`mailto:${COMPANY.contact.primaryEmail}`}
                className="flex items-center gap-2.5 hover:text-[#F4CA64] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#F4CA64] shrink-0" />
                <span>{COMPANY.contact.primaryEmail}</span>
              </a>
              <a
                href={`mailto:${COMPANY.contact.secondaryEmail}`}
                className="flex items-center gap-2.5 hover:text-[#F4CA64] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#F4CA64] shrink-0" />
                <span>{COMPANY.contact.secondaryEmail}</span>
              </a>
              <div className="flex items-start gap-2.5 text-slate-200">
                <MapPin className="h-4 w-4 text-[#F4CA64] shrink-0 mt-0.5" />
                <span>Address: Will provide you soon.</span>
              </div>
            </div>
          </div>

          {/* Column 5: Follow Us */}
          <div className="lg:col-span-1 pt-5 border-t border-white/10 md:pt-0 md:border-t-0 space-y-3">
            <h3 className="text-sm font-extrabold text-white whitespace-nowrap">Follow Us</h3>
            <div className="flex items-center gap-2">
              <Link
                href="/contact"
                aria-label="LinkedIn"
                className="h-8 w-8 rounded-lg bg-white text-[#061A3A] flex items-center justify-center hover:bg-[#F4CA64] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </Link>
              <Link
                href="/contact"
                aria-label="Instagram"
                className="h-8 w-8 rounded-lg bg-white text-[#061A3A] flex items-center justify-center hover:bg-[#F4CA64] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </Link>
              <Link
                href="/contact"
                aria-label="YouTube"
                className="h-8 w-8 rounded-lg bg-white text-[#061A3A] flex items-center justify-center hover:bg-[#F4CA64] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Subtle Bottom Copyright */}
        <div className="mt-10 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-300">
          <p>
            © 2026 {COMPANY.legalName} ({COMPANY.brandName}). All rights reserved.
          </p>
          <p className="text-slate-300">{COMPANY.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
