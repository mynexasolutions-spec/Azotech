import React from "react";
import Image from "next/image";

interface IndustryTileVisualProps {
  sector: string;
}

const SECTOR_IMAGES: Record<string, { src: string; objectClass: string }> = {
  "Oil & Gas": {
    src: "/images/industries/oil-gas.jpg",
    objectClass: "object-cover object-center",
  },
  Petrochemical: {
    src: "/images/about-refinery.jpg",
    objectClass: "object-cover object-center scale-[1.28]",
  },
  Chemical: {
    src: "/images/process-equipment-bg.png",
    objectClass: "object-cover object-right",
  },
  Pharmaceutical: {
    src: "/images/industries/pharmaceutical.jpg",
    objectClass: "object-cover object-center",
  },
  Power: {
    src: "/images/industries/power.jpg",
    objectClass: "object-cover object-center",
  },
  Refineries: {
    src: "/images/hero-industrial.jpg",
    objectClass: "object-cover object-center",
  },
  "Process Industries": {
    src: "/images/products/fabricated-components.jpg",
    objectClass: "object-cover object-center",
  },
  "Heavy Engineering": {
    src: "/images/industries/heavy-engineering.jpg",
    objectClass: "object-cover object-center",
  },
  Steel: {
    src: "/images/products/plates-coils.jpg",
    objectClass: "object-cover object-center",
  },
  Cement: {
    src: "/images/industries/cement.jpg",
    objectClass: "object-cover object-center",
  },
  Fertilizer: {
    src: "/images/industries/fertilizer.jpg",
    objectClass: "object-cover object-center",
  },
  "Industrial Manufacturing": {
    src: "/images/industries/industrial-manufacturing.jpg",
    objectClass: "object-cover object-center",
  },
};

export function IndustryTileVisual({ sector }: IndustryTileVisualProps) {
  const photo = SECTOR_IMAGES[sector] ?? SECTOR_IMAGES["Industrial Manufacturing"];

  return (
    <Image
      src={photo.src}
      alt={sector}
      fill
      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
      className={`${photo.objectClass} transition-transform duration-300 group-hover:scale-105`}
    />
  );
}
