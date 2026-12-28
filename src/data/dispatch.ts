export type DispatchCategory =
  | "Manufactured Products"
  | "Quality Inspection (QC)"
  | "Mumbai Warehouse Dispatch";

export interface DispatchGalleryItem {
  id: string;
  title: string;
  category: DispatchCategory;
  specBadge: string;
  description: string;
  image: string;
}

export const DISPATCH_CATEGORIES: Array<"All" | DispatchCategory> = [
  "All",
  "Manufactured Products",
  "Quality Inspection (QC)",
  "Mumbai Warehouse Dispatch",
];

export const DISPATCH_ITEMS: DispatchGalleryItem[] = [
  {
    id: "mumbai-port-export-ship",
    title: "Mumbai Port Containerized Vessel Dispatch",
    category: "Mumbai Warehouse Dispatch",
    specBadge: "FOB / CIF Global Sea Freight",
    description:
      "Direct vessel loading of containerized alloy piping, heavy-wall flanges, and ISPM-15 export crates dispatched from Azotech's Mumbai warehouse to global EPC ports.",
    image: "/images/actual/port-export-ship.jpg",
  },
  {
    id: "heat-exchanger-trailer-dispatch",
    title: "Heavy Shell & Tube Heat Exchanger Dispatch",
    category: "Mumbai Warehouse Dispatch",
    specBadge: "ASME Sec. VIII • Low-Bed Trailer",
    description:
      "Completed industrial shell-and-tube heat exchanger lashed onto heavy transport trailer directly from fabrication bay for site installation.",
    image: "/images/actual/heat-exchanger-dispatch.jpg",
  },
  {
    id: "flanges-stacked-mumbai-stock",
    title: "Machined Forged Flanges Ready Stock",
    category: "Mumbai Warehouse Dispatch",
    specBadge: "ASME B16.5 • Stacked for Dispatch",
    description:
      "CNC-faced stainless and special alloy weld-neck and raised-face flanges stacked on pallets inside the Mumbai warehouse ahead of export crating.",
    image: "/images/actual/flanges-stacked-actual.jpg",
  },
  {
    id: "bolts-wooden-box-mumbai",
    title: "Stud Bolts & Heavy Hex Nuts in Export Crate",
    category: "Mumbai Warehouse Dispatch",
    specBadge: "ASTM A193 / A194 • Fumigated Box",
    description:
      "Bulk precision-threaded stainless and alloy steel stud bolts packed with hex nuts inside heavy timber export cases at our Mumbai dispatch bay.",
    image: "/images/actual/bolts-wooden-box.jpg",
  },
  {
    id: "hastelloy-c276-flange",
    title: "Hastelloy C276 Weld-Neck Flange",
    category: "Manufactured Products",
    specBadge: "ASTM B564 UNS N10276 • 4\" 600#",
    description:
      "Precision CNC-machined 4\" 600# SCH 40S Weld-Neck Flange in Hastelloy C276 with tapped bleed/drain hex plug and positive heat-number laser marking.",
    image: "/images/dispatch/hastelloy-c276-flange.jpg",
  },
  {
    id: "pressure-vessel-actual-shop",
    title: "ASME Pressure Vessel Assembly",
    category: "Manufactured Products",
    specBadge: "Custom Process Vessel • Hydro-Tested",
    description:
      "Heavy welded stainless & alloy industrial pressure vessel with multi-nozzle connections, saddle supports, and manway ready for dispatch.",
    image: "/images/actual/pressure-vessel-actual.jpg",
  },
  {
    id: "elbows-reducers-stock-mumbai",
    title: "Bulk Butt-Weld Elbows & Concentric Reducers",
    category: "Mumbai Warehouse Dispatch",
    specBadge: "ASME B16.9 • Mumbai Stockyard",
    description:
      "High-volume ready inventory of seamless & welded stainless/alloy pipe elbows and concentric reducers staged at our Mumbai warehouse.",
    image: "/images/actual/elbows-reducers-stock.jpg",
  },
  {
    id: "tees-stock-mumbai",
    title: "Equal & Reducing Butt-Weld Tees Stock",
    category: "Mumbai Warehouse Dispatch",
    specBadge: "Pickled & Passivated • B16.9",
    description:
      "Uniformly finished heavy and standard-wall butt-weld pipe tees stacked in our Mumbai warehouse for rapid domestic and export dispatches.",
    image: "/images/actual/tees-stock.jpg",
  },
  {
    id: "wrapped-bolts-export-mumbai",
    title: "Shrink-Wrapped Heavy Bolts for Ocean Transit",
    category: "Mumbai Warehouse Dispatch",
    specBadge: "Moisture-Sealed Export Wraps",
    description:
      "Individually wrapped high-tensile heavy structural and flange bolts prepared for corrosion-free ocean shipment from Mumbai.",
    image: "/images/actual/wrapped-bolts-actual.jpg",
  },
  {
    id: "stud-bolts-washers-kit",
    title: "Precision Stud Bolts & Hardened Washers",
    category: "Manufactured Products",
    specBadge: "F436 Washers • Alloy Studs",
    description:
      "Finished high-tensile double-end stud bolts and flat washers staged for flange bolting kit assembly.",
    image: "/images/actual/stud-bolts-washers-actual.jpg",
  },
  {
    id: "hot-forged-flanges-bay",
    title: "Heavy Hot-Forged Alloy Flanges",
    category: "Manufactured Products",
    specBadge: "Open-Die Forging • Heat Treated",
    description:
      "Large-diameter custom alloy flange forgings fresh off the forging press prior to solution annealing, NDT, and CNC finish machining.",
    image: "/images/actual/hot-forged-flanges-1.jpg",
  },
  {
    id: "hot-forged-weldneck-hubs",
    title: "Drop-Forged Weld-Neck Flange Hubs",
    category: "Manufactured Products",
    specBadge: "Closed-Die Forging Batch",
    description:
      "Hot-forged high-pressure weld-neck flange hubs cooling in controlled batches ahead of normalizing and ultrasonic inspection.",
    image: "/images/actual/hot-forged-flanges-2.png",
  },
  {
    id: "hot-forged-rings-batch",
    title: "Seamless Rolled Rings & Heavy Flanges",
    category: "Manufactured Products",
    specBadge: "Ring-Rolled Forgings • High Integrity",
    description:
      "Hot-rolled seamless rings and large custom alloy flange blanks forged for critical pressure vessel and refinery service.",
    image: "/images/actual/hot-forged-rings.jpg",
  },
  {
    id: "full-thread-stud-bolts-stock",
    title: "Full-Thread Stud Bolts & Heavy Hex Nuts",
    category: "Mumbai Warehouse Dispatch",
    specBadge: "ASME B18.2.2 • Matched Nut Kits",
    description:
      "Precision rolled full-thread stud bolts with chamfered ends and matched heavy hex nuts ready in stock for fast flange kit fulfillment.",
    image: "/images/actual/full-thread-stud-bolts.jpg",
  },
  {
    id: "pmi-ss316-testing",
    title: "XRF PMI Spectrometer Verification",
    category: "Quality Inspection (QC)",
    specBadge: "SS-316 • Cr 16.78 / Ni 10.01 / Mo 2.05",
    description:
      "Live handheld XRF Positive Material Identification verifying stainless steel 316 chemical composition directly on bundled process tubing.",
    image: "/images/dispatch/pmi-ss316-testing.jpg",
  },
  {
    id: "coated-pipe-export-crate",
    title: "30\" NB Coated Pipe Export Crate",
    category: "Mumbai Warehouse Dispatch",
    specBadge: "ASTM A672 C70-22 • 30\" NB",
    description:
      "Large-diameter 30\" NB epoxy-coated EFW pipe stenciled with plate & heat number, cradled inside a custom moisture-lined export wooden crate.",
    image: "/images/dispatch/coated-pipe-export-crate.jpg",
  },
  {
    id: "conical-strainer-filter",
    title: "Conical Perforated SS Strainer Basket",
    category: "Manufactured Products",
    specBadge: "Perforated SS 316 • Flanged Rim",
    description:
      "Custom-fabricated conical stainless steel perforated strainer element with precision machined mounting flange for pipeline filtration.",
    image: "/images/dispatch/conical-strainer-filter.jpg",
  },
  {
    id: "ut-plate-testing",
    title: "Ultrasonic Testing (UT) on Steel Plates",
    category: "Quality Inspection (QC)",
    specBadge: "EN 10160 S3E1 • Heavy Plate UT",
    description:
      "Technician performing live ultrasonic lamination and internal soundness inspection across heavy boiler & structural steel plates.",
    image: "/images/dispatch/ut-plate-testing.jpg",
  },
  {
    id: "twin-crates-container",
    title: "Twin ISPM-15 Crates in Container",
    category: "Mumbai Warehouse Dispatch",
    specBadge: "IN-417 MB • Container Stowed",
    description:
      "Two shrink-wrapped, steel-strapped ISPM-15 certified export wooden crates loaded inside a steel container for ocean freight.",
    image: "/images/dispatch/twin-crates-container.jpg",
  },
  {
    id: "hex-flanged-ferrule",
    title: "Hex-Flanged Alloy Ferrule Assembly",
    category: "Manufactured Products",
    specBadge: "Pickled & Sandblasted Alloy",
    description:
      "Custom-engineered double-hex flanged heat exchanger & waste-heat boiler ferrule featuring precision circumferential TIG welding and clean surface finish.",
    image: "/images/dispatch/hex-flanged-ferrule.jpg",
  },
  {
    id: "plates-crane-warehouse",
    title: "Overhead Crane Hoisting Alloy Plates",
    category: "Mumbai Warehouse Dispatch",
    specBadge: "Plates, Coils & Tubes Stockyard",
    description:
      "Heavy overhead crane handling sheared stainless steel plates alongside slit coils and bundled alloy tubing in Azotech's Mumbai warehouse.",
    image: "/images/dispatch/plates-crane-warehouse.jpg",
  },
  {
    id: "ferrule-digital-caliper-qc",
    title: "Digital Vernier Ferrule Inspection",
    category: "Quality Inspection (QC)",
    specBadge: "88.64 mm Calibrated Check",
    description:
      "Stage-wise digital caliper verification of collar-to-flange pitch (88.64 mm) and tube wall concentricity prior to PMI & final release.",
    image: "/images/dispatch/ferrule-digital-caliper-qc.jpg",
  },
  {
    id: "elbows-truck-dispatch",
    title: "Heavy Butt-Weld Elbows Dispatch",
    category: "Mumbai Warehouse Dispatch",
    specBadge: "ASME B16.9 • Long-Radius Elbows",
    description:
      "Batch of heavy-wall beveled long-radius butt-weld pipe elbows loaded from Mumbai warehouse for immediate industrial client delivery.",
    image: "/images/dispatch/elbows-truck-dispatch.jpg",
  },
  {
    id: "stud-bolts-sleeved",
    title: "Protective-Sleeved Stud Bolts & Nuts",
    category: "Mumbai Warehouse Dispatch",
    specBadge: "Color-Coded Thread Protection",
    description:
      "High-tensile heavy hex stud bolts and double-nut assemblies fitted with red & blue protective mesh sleeves to prevent thread damage during ocean transit.",
    image: "/images/dispatch/stud-bolts-sleeved.jpg",
  },
  {
    id: "tube-caliper-2409",
    title: "Seamless Tube OD Verification",
    category: "Quality Inspection (QC)",
    specBadge: "24.09 mm OD • Calibrated Check",
    description:
      "Precision digital vernier OD measurement (24.09 mm) on bright-finish seamless stainless and alloy heat exchanger tubing.",
    image: "/images/dispatch/tube-caliper-2409.jpg",
  },
  {
    id: "ispm15-pallet-plates",
    title: "ISPM-15 Pallet & Alloy Plate Stock",
    category: "Mumbai Warehouse Dispatch",
    specBadge: "Fumigated & Steel-Strapped",
    description:
      "Heavy-duty steel-strapped ISPM-15 certified export wooden pallet crate staged beside stacked stainless & special alloy plates in our Mumbai dispatch bay.",
    image: "/images/dispatch/ispm15-pallet-plates.jpg",
  },
  {
    id: "pipe-caps-truck-dispatch",
    title: "Beveled Butt-Weld Pipe Caps Dispatch",
    category: "Mumbai Warehouse Dispatch",
    specBadge: "ASME B16.9 • Forged End Caps",
    description:
      "Precision beveled heavy-wall butt-weld pipe end caps staged for rapid plant turnaround dispatch.",
    image: "/images/dispatch/pipe-caps-truck-dispatch.jpg",
  },
  {
    id: "bellmouth-square-collar-ferrule",
    title: "Bell-Mouth Ferrule with Collar Plate",
    category: "Manufactured Products",
    specBadge: "Flared Inlet • Custom Drawing",
    description:
      "Precision flared bell-mouth boiler tube inlet ferrule with welded square anchor/positioning collar engineered to client drawing tolerances.",
    image: "/images/dispatch/bellmouth-square-collar-ferrule.jpg",
  },
  {
    id: "ferrule-dial-caliper-qc",
    title: "Baker Dial Caliper Length Check",
    category: "Quality Inspection (QC)",
    specBadge: "100% Dimensional Sign-Off",
    description:
      "Full overall-length and flange-parallelism inspection using calibrated Baker dial vernier gauges on polished dual-collar alloy ferrules.",
    image: "/images/dispatch/ferrule-dial-caliper-qc.jpg",
  },
  {
    id: "buttweld-fittings-stock",
    title: "Butt-Weld Tees, Elbows & Flanges",
    category: "Manufactured Products",
    specBadge: "ASME B16.9 & B16.5 Ready Stock",
    description:
      "Bulk stockyard inventory of pickled & passivated seamless/welded butt-weld tees, 90°/45° elbows, reducers, and stacked forged flanges.",
    image: "/images/dispatch/buttweld-fittings-stock.jpg",
  },
  {
    id: "export-crate-box1",
    title: "Shrink-Wrapped Export Box-1",
    category: "Mumbai Warehouse Dispatch",
    specBadge: "ISPM-15 • Export Packing List",
    description:
      "Custom fumigated wooden box wrapped in weather-resistant stretch film with sealed waterproof packing documentation ready for global dispatch.",
    image: "/images/dispatch/export-crate-box1.jpg",
  },
  {
    id: "alloy-reducer-hand",
    title: "Machined Concentric Alloy Reducer",
    category: "Manufactured Products",
    specBadge: "Pickled Special Alloy Fitting",
    description:
      "Close-up of a precision swaged and machined special alloy concentric reducer fitting ready for NDT and dispatch.",
    image: "/images/dispatch/alloy-reducer-hand.jpg",
  },
  {
    id: "variable-spring-support-actual",
    title: "Calibrated Variable Spring Support",
    category: "Manufactured Products",
    specBadge: "MSS SP-58 & SP-69 • Travel 0–80 mm",
    description:
      "Heavy-duty galvanized variable spring hanger support assembly with calibrated travel indicator scale for refinery & power plant piping stress control.",
    image: "/images/actual/spring-support-actual.jpg",
  },
  {
    id: "pipes-tubes-rack",
    title: "SS, Cu-Ni & U-Bend Tube Bundles",
    category: "Manufactured Products",
    specBadge: "Heat Exchanger & Process Tubes",
    description:
      "Multi-alloy warehouse bundles of stainless steel, copper-nickel, brass, and U-bend heat exchanger tubes.",
    image: "/images/products/pipes-tubes.jpg",
  },
  {
    id: "industrial-gaskets-showcase",
    title: "Spiral Wound, RTJ & PTFE Gaskets",
    category: "Manufactured Products",
    specBadge: "ASME B16.20 & B16.21",
    description:
      "Precision metallic spiral wound, oval/octagonal RTJ, Kammprofile, and PTFE cut flange gaskets in stainless & exotic windings.",
    image: "/images/products/industrial-gaskets.jpg",
  },
  {
    id: "industrial-ferrules-showcase",
    title: "Multi-Alloy Boiler & Tube Ferrules",
    category: "Manufactured Products",
    specBadge: "Inconel, Cu, Brass, SS & Ceramic",
    description:
      "Complete ferrule range in Inconel 600/601/602CA/625/718, Copper, Brass, Stainless Steel, and Ceramic insulation.",
    image: "/images/products/industrial-ferrules.jpg",
  },
  {
    id: "tube-od-caliper-qc",
    title: "Alloy Tube OD Stockyard Inspection",
    category: "Quality Inspection (QC)",
    specBadge: "24.08 mm OD • EN 10204 3.1",
    description:
      "Random-lot incoming & pre-dispatch OD inspection on bundled stainless and nickel alloy tubing batches ahead of export crating.",
    image: "/images/qc-inspection.jpg",
  },
  {
    id: "container-crate-dispatch",
    title: "Loaded Export Container Dispatch",
    category: "Mumbai Warehouse Dispatch",
    specBadge: "Seaworthy Lashing • Global Cargo",
    description:
      "Shrink-wrapped ISPM-15 timber export crate secured inside cargo transport from our Mumbai warehouse for direct port & air-freight dispatch to global EPC clients.",
    image: "/images/export-packaging.jpg",
  },
];
