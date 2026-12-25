"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, CheckCircle2 } from "lucide-react";
import { MATERIALS, MATERIAL_FAMILIES } from "@/data/materials";

export function MaterialsDirectory() {
  const [family, setFamily] = useState<string>("All");
  const [search, setSearch] = useState("");

  const filtered = MATERIALS.filter((mat) => {
    const matchesFamily = family === "All" || mat.family === family;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      mat.name.toLowerCase().includes(q) ||
      mat.grades.toLowerCase().includes(q) ||
      mat.standards.toLowerCase().includes(q) ||
      mat.typicalApplications.toLowerCase().includes(q);
    return matchesFamily && matchesSearch;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {MATERIAL_FAMILIES.map((item) => {
            const active = family === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setFamily(item)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-[#0F2B4D] text-white shadow-xs"
                    : "bg-[#F4F7FB] text-[#334155] border border-[#DBE3EE] hover:border-[#C8922B]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="h-4 w-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Inconel 602CA, SMO 254..."
            className="w-full rounded-full border border-[#DBE3EE] bg-white pl-10 pr-4 py-2 text-sm text-[#0F2B4D] placeholder:text-[#94A3B8] focus:border-[#0F2B4D] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((mat) => (
          <div
            key={mat.id}
            id={mat.id}
            className="steel-card rounded-2xl p-6 sm:p-7 space-y-4 scroll-mt-28"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full bg-[#EEF4FB] border border-[#D4E0EE] text-xs font-bold text-[#0F2B4D]">
                {mat.family}
              </span>
              <span className="text-xs font-mono font-semibold text-[#B8821D]">
                {mat.standards}
              </span>
            </div>

            <h2 className="text-xl font-extrabold text-[#0F2B4D]">{mat.name}</h2>

            <div className="rounded-xl bg-[#F7F9FC] border border-[#E2E8F0] p-3.5 space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                Available Grades &amp; UNS Designations
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[#0F2B4D]">{mat.grades}</p>
            </div>

            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              <strong className="text-[#0F2B4D]">Performance: </strong>
              {mat.keyBenefits}
            </p>

            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              <strong className="text-[#0F2B4D]">Applications: </strong>
              {mat.typicalApplications}
            </p>

            <div className="space-y-2 pt-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                Supply Forms
              </p>
              <div className="flex flex-wrap gap-1.5">
                {mat.forms.map((form) => (
                  <span
                    key={form}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F4F7FB] border border-[#DBE3EE] text-xs font-medium text-[#334155]"
                  >
                    <CheckCircle2 className="h-3 w-3 text-[#C8922B]" />
                    {form}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-[#EEF2F7] flex justify-end">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2B4D] hover:text-[#B8821D]"
              >
                <span>Inquire for {mat.name}</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
