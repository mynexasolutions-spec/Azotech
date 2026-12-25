import React from "react";

interface AzotechLogoProps {
  variant?: "compact" | "full";
  tone?: "light" | "dark";
  className?: string;
}

export function AzotechLogo({
  variant = "full",
  tone = "light",
  className = "",
}: AzotechLogoProps) {
  const isDarkBg = tone === "dark";

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Geometric "A" + Sweeping Metallic Gold Arc Emblem */}
      <svg
        viewBox="0 0 64 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-11 shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="azNavyA" x1="12" y1="4" x2="48" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isDarkBg ? "#FFFFFF" : "#1B4374"} />
            <stop offset="55%" stopColor={isDarkBg ? "#E2E8F0" : "#0F2B4D"} />
            <stop offset="100%" stopColor={isDarkBg ? "#CBD5E1" : "#081A33"} />
          </linearGradient>
          <linearGradient id="azSilverEdge" x1="10" y1="10" x2="36" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isDarkBg ? "#94A3B8" : "#E2E8F0"} />
            <stop offset="100%" stopColor={isDarkBg ? "#64748B" : "#94A3B8"} />
          </linearGradient>
          <linearGradient id="azGoldArc" x1="8" y1="44" x2="54" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5D376" />
            <stop offset="50%" stopColor="#D69F2C" />
            <stop offset="100%" stopColor="#A97515" />
          </linearGradient>
        </defs>

        {/* Subtle Metallic Silver Shadow Accent behind Left Leg */}
        <path
          d="M27.5 6L7.5 47H14.5L31.5 11.5L27.5 6Z"
          fill="url(#azSilverEdge)"
          opacity="0.75"
        />

        {/* Bold "A" Frame */}
        <path
          d="M31.5 5L11.5 47H20.5L31.5 22.5L42.5 47H51.5L31.5 5Z"
          fill="url(#azNavyA)"
        />

        {/* Precision Metallic Gold Swoosh Cutting Through the "A" */}
        <path
          d="M6 46.5C16.5 34.5 28.5 26.5 44.5 24.5C35.5 29.5 25.5 36.5 17.5 47.5L6 46.5Z"
          fill="url(#azGoldArc)"
        />
        <path
          d="M22.5 36.5C30.5 32.5 39 31.2 49.5 35.5L53.5 47H43.5L39.5 38.5C34.5 37.8 28.5 38.2 22.5 36.5Z"
          fill="url(#azGoldArc)"
        />
      </svg>

      {/* Stacked AZOTECH / ALLOYS Wordmark */}
      <div className="flex flex-col items-center leading-none">
        <span
          className={`text-[20px] sm:text-[22px] font-black tracking-[0.04em] ${
            isDarkBg ? "text-white" : "text-[#0F2B4D]"
          }`}
        >
          AZOTECH
        </span>
        {variant === "full" && (
          <span
            className={`mt-0.5 text-[11px] sm:text-[12px] font-bold tracking-[0.28em] ${
              isDarkBg ? "text-slate-200" : "text-[#475569]"
            }`}
          >
            ALLOYS
          </span>
        )}
      </div>
    </div>
  );
}
