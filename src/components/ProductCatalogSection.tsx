"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search } from "lucide-react";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";

interface ProductCatalogSectionProps {
  showSearch?: boolean;
  variant?: "compact" | "detailed";
}

export function ProductCatalogSection({
  showSearch = false,
  variant = "detailed",
}: ProductCatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  if (variant === "compact") {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {PRODUCTS.map((product) => {
          const isFerrules = product.slug === "industrial-ferrules";
          const displayTitle =
            product.slug === "valves" ? "Valves" : product.name;

          return (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="group rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_6px_18px_rgba(15,43,77,0.06)] hover:border-[#D4A02D] hover:shadow-[0_14px_28px_rgba(15,43,77,0.11)] hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col justify-between"
            >
              {/* Actual or Studio Photo */}
              <div className="relative h-32 sm:h-36 w-full bg-white overflow-hidden flex items-center justify-center">
                <Image
                  src={product.image}
                  alt={displayTitle}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                  className={
                    product.imageFit === "cover"
                      ? "object-cover transition-transform duration-300 group-hover:scale-105"
                      : "object-contain p-2.5 transition-transform duration-300 group-hover:scale-105"
                  }
                />
              </div>

              {/* Centered Title */}
              <div className="px-3 pt-1 pb-3.5 text-center flex-1 flex flex-col items-center justify-center">
                <h3 className="text-sm font-extrabold text-[#0F2B4D] group-hover:text-[#B8821D] transition-colors leading-snug">
                  {displayTitle}
                </h3>
                {isFerrules && (
                  <span className="mt-0.5 text-xs font-semibold text-[#475569] leading-tight">
                    (Inconel 600/601/602CA/625/718)
                  </span>
                )}
              </div>

              {/* Signature Metallic Gold Curved Bottom Lip */}
              <div className="h-[5px] w-full bg-gradient-to-r from-[#D59C29] via-[#F2CB63] to-[#D59C29]" />
            </Link>
          );
        })}
      </div>
    );
  }

  const filtered = PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.summary.toLowerCase().includes(q) ||
      product.keywords.some((k) => k.toLowerCase().includes(q));
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {PRODUCT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-[#0F2B4D] text-white shadow-sm"
                    : "bg-[#F4F7FB] text-[#334155] border border-[#DBE3EE] hover:border-[#C8922B] hover:text-[#0F2B4D]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {showSearch && (
          <div className="relative w-full lg:w-72">
            <Search className="h-4 w-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search valves, Inconel, gaskets..."
              className="w-full rounded-full border border-[#DBE3EE] bg-white pl-10 pr-4 py-2 text-sm text-[#0F2B4D] placeholder:text-[#94A3B8] focus:border-[#0F2B4D] focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* Detailed 12 Product Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#DBE3EE] bg-[#F8FAFD] p-10 text-center">
          <p className="text-sm font-semibold text-[#0F2B4D]">
            No matching product lines found for &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="mt-3 text-xs font-bold text-[#C8922B] hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="group steel-card rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1"
            >
              {/* Product Photo Area */}
              <div className="relative h-48 w-full bg-white border-b border-[#EEF2F7] overflow-hidden flex items-center justify-center">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className={
                    product.imageFit === "cover"
                      ? "object-cover transition-transform duration-300 group-hover:scale-105"
                      : "object-contain p-3 transition-transform duration-300 group-hover:scale-105"
                  }
                />
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between bg-gradient-to-b from-white to-[#FAFBFD]">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#B8821D] mb-1">
                    {product.category}
                  </p>
                  <h3 className="text-base font-bold text-[#0F2B4D] group-hover:text-[#B8821D] transition-colors leading-snug">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#475569] line-clamp-3">
                    {product.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#EEF2F7] flex items-center justify-between text-xs font-bold text-[#0F2B4D] group-hover:text-[#B8821D]">
                  <span>View Specifications</span>
                </div>
              </div>

              <div className="h-[4px] w-full bg-gradient-to-r from-[#D59C29] via-[#F2CB63] to-[#D59C29]" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
