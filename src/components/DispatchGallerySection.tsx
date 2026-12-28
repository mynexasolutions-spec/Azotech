"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ZoomIn, X, ChevronLeft, ChevronRight, Camera, ShieldCheck } from "lucide-react";
import { DISPATCH_ITEMS, DISPATCH_CATEGORIES, type DispatchGalleryItem } from "@/data/dispatch";

interface DispatchGallerySectionProps {
  initialLimit?: number;
}

export function DispatchGallerySection({ initialLimit }: DispatchGallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [showAll, setShowAll] = useState<boolean>(!initialLimit);
  const [activeItem, setActiveItem] = useState<DispatchGalleryItem | null>(null);

  const filtered = DISPATCH_ITEMS.filter(
    (item) => selectedCategory === "All" || item.category === selectedCategory
  );

  const isLimited = !showAll && Boolean(initialLimit) && filtered.length > (initialLimit ?? 0);
  const visibleItems = isLimited ? filtered.slice(0, initialLimit) : filtered;

  const activeIndex = activeItem
    ? visibleItems.findIndex((i) => i.id === activeItem.id)
    : -1;

  const handlePrev = () => {
    if (activeIndex < 0) return;
    const prevIdx = (activeIndex - 1 + visibleItems.length) % visibleItems.length;
    setActiveItem(visibleItems[prevIdx]);
  };

  const handleNext = () => {
    if (activeIndex < 0) return;
    const nextIdx = (activeIndex + 1) % visibleItems.length;
    setActiveItem(visibleItems[nextIdx]);
  };

  return (
    <div className="space-y-7">
      {/* Interactive Filter Pills with Live Counts */}
      <div className="flex flex-wrap items-center gap-2">
        {DISPATCH_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          const count =
            category === "All"
              ? DISPATCH_ITEMS.length
              : DISPATCH_ITEMS.filter((i) => i.category === category).length;

          return (
            <button
              key={category}
              type="button"
              onClick={() => {
                setSelectedCategory(category);
                setShowAll(false);
              }}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer inline-flex items-center gap-2 ${
                active
                  ? "bg-gradient-to-r from-[#F4D06F] via-[#E1AD3B] to-[#C8922B] text-[#0F2B4D] shadow-xs"
                  : "bg-[#F4F7FB] text-[#334155] border border-[#DBE3EE] hover:border-[#C8922B] hover:text-[#0F2B4D]"
              }`}
            >
              <span>{category}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold ${
                  active ? "bg-[#0F2B4D] text-white" : "bg-white text-[#0F2B4D] border border-[#DBE3EE]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {visibleItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveItem(item)}
            className="group steel-card rounded-2xl overflow-hidden text-left flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 cursor-pointer"
          >
            <div className="relative h-52 w-full bg-[#EEF2F7] overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {/* Subtle Top Badge + Zoom Hint */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full bg-[#0B2244]/90 text-[11px] font-bold text-[#F4CA64] backdrop-blur-xs shadow-xs">
                  {item.category}
                </span>
                <span className="h-8 w-8 rounded-full bg-white/90 text-[#0F2B4D] flex items-center justify-center opacity-90 group-hover:bg-[#C8922B] group-hover:text-white transition-colors shadow-xs">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </div>
            </div>

            <div className="p-4 sm:p-5 space-y-1.5 flex-1 flex flex-col justify-between bg-white">
              <div className="space-y-1">
                <p className="text-xs font-bold text-[#B8821D]">{item.specBadge}</p>
                <h3 className="text-sm sm:text-base font-extrabold text-[#0F2B4D] group-hover:text-[#B8821D] transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>

            <div className="h-[4px] w-full bg-gradient-to-r from-[#D59C29] via-[#F2CB63] to-[#D59C29]" />
          </button>
        ))}
      </div>

      {/* Show More / Show Less Button */}
      {initialLimit && filtered.length > initialLimit && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="px-7 py-3 rounded-full text-sm font-extrabold text-[#0F2B4D] bg-gradient-to-r from-[#F4D06F] via-[#E1AD3B] to-[#C8922B] shadow-[0_6px_18px_rgba(200,146,43,0.28)] hover:brightness-105 transition-all cursor-pointer"
          >
            {showAll ? "Show Less" : `Show More (${filtered.length - initialLimit} more)`}
          </button>
        </div>
      )}

      {/* Interactive Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-[#061A3A]/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <div
            className="relative w-full max-w-4xl rounded-3xl bg-white border border-[#DBE3EE] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="px-5 sm:px-6 py-4 bg-[#F4F7FB] border-b border-[#DBE3EE] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <Camera className="h-5 w-5 text-[#C8922B] shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#B8821D]">
                    {activeItem.category} • {activeItem.specBadge}
                  </p>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#0F2B4D] truncate">
                    {activeItem.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close Preview"
                className="h-9 w-9 rounded-full bg-white border border-[#DBE3EE] text-[#0F2B4D] hover:bg-[#EEF4FB] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Full Photo Viewer */}
            <div className="relative h-[52vh] sm:h-[60vh] w-full bg-[#0B2244]/5">
              <Image
                src={activeItem.image}
                alt={activeItem.title}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain p-2 sm:p-4"
              />

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/95 border border-[#DBE3EE] text-[#0F2B4D] shadow-md hover:bg-[#F4CA64] flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/95 border border-[#DBE3EE] text-[#0F2B4D] shadow-md hover:bg-[#F4CA64] flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Description Footer */}
            <div className="px-5 sm:px-6 py-4 bg-white border-t border-[#EEF2F7] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {activeItem.description}
              </p>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EEF4FB] text-xs font-bold text-[#0F2B4D] shrink-0">
                <ShieldCheck className="h-4 w-4 text-[#C8922B]" />
                <span>Actual Azotech Supply</span>
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
