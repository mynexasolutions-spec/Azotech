export interface ProductSpecRow {
  parameter: string;
  specifications: string;
}

export interface ProductGalleryPhoto {
  src: string;
  caption: string;
}

export interface ProductItem {
  id: number;
  slug: string;
  name: string;
  shortName: string;
  category: "Piping & Flow" | "Fastening & Sealing" | "Fabrication & Thermal" | "Raw Materials & Welding";
  metaTitle: string;
  metaDescription: string;
  headline: string;
  summary: string;
  description: string;
  image: string;
  imageFit?: "cover" | "contain";
  secondaryImage?: string;
  secondaryImageCaption?: string;
  gallery?: ProductGalleryPhoto[];
  keywords: string[];
  highlights: string[];
  specs: ProductSpecRow[];
}

export const PRODUCT_CATEGORIES = [
  "All",
  "Piping & Flow",
  "Fastening & Sealing",
  "Fabrication & Thermal",
  "Raw Materials & Welding",
] as const;

export const PRODUCTS: ProductItem[] = [
  {
    id: 1,
    slug: "plates-and-coils",
    name: "Plates & Coils",
    shortName: "Plates & Coils",
    category: "Raw Materials & Welding",
    metaTitle: "Stainless Steel, Nickel Alloy & Titanium Plates & Coils | Azotech Alloys",
    metaDescription:
      "Hot-rolled & cold-rolled plates, sheets, strips, and coils in Stainless Steel, Inconel, Monel, Hastelloy, Duplex, Titanium & Carbon Steel with EN 10204 3.1/3.2 MTC.",
    headline: "Precision-Sheared Industrial Plates, Sheets, Strips & Coils",
    summary:
      "Hot-rolled & cold-rolled plates, chequered plates, and slit coils across stainless steel, nickel superalloys, duplex, and titanium.",
    description:
      "Azotech India Pvt. Ltd. stocks and supplies precision-finished industrial plates, sheets, strips, and coils in standard stainless grades as well as high-performance nickel alloys and reactive metals. Engineered for pressure vessels, heat exchangers, structural fabrication, and corrosive chemical equipment, every plate and coil is supplied with full heat-number traceability, ultrasonic testing (UT) where specified, and EN 10204 3.1/3.2 certification.",
    image: "/images/dispatch/plates-crane-warehouse.jpg",
    imageFit: "cover",
    secondaryImage: "/images/dispatch/ut-plate-testing.jpg",
    secondaryImageCaption: "Live Ultrasonic Testing (UT) on heavy boiler & structural steel plates",
    gallery: [
      {
        src: "/images/dispatch/plates-crane-warehouse.jpg",
        caption: "Overhead crane hoisting stainless & alloy plates beside coils in Mumbai warehouse",
      },
      {
        src: "/images/dispatch/ut-plate-testing.jpg",
        caption: "Ultrasonic lamination & internal soundness inspection (EN 10160 S3E1)",
      },
      {
        src: "/images/dispatch/ispm15-pallet-plates.jpg",
        caption: "Stacked plates staged alongside steel-strapped ISPM-15 export pallet",
      },
    ],
    keywords: [
      "Stainless steel plates supplier India",
      "Inconel 625 plates & sheets",
      "Duplex 2205 plates",
      "ASTM A240 SS coils",
      "Nickel alloy sheets exporter",
    ],
    highlights: [
      "Custom CNC plasma, waterjet, and laser profile cutting to drawing",
      "Available in HRAP, 2B, BA, No. 4, and mirror surface finishes",
      "Full PMI & Ultrasonic Testing (ASTM A578) compliance",
    ],
    specs: [
      {
        parameter: "Product Forms",
        specifications: "Hot-Rolled (HR) Plates, Cold-Rolled (CR) Sheets, Shim Sheets, Slit Coils, Strips, Chequered Plates, Cut-to-Length Blanks",
      },
      {
        parameter: "Material Grades",
        specifications: "SS 304/304L, 316/316L, 310S, 321, 347, Duplex 2205/2507, Inconel 600/601/625/718, Monel 400, Hastelloy C276, Titanium Gr. 2/5, SMO 254, Alloy & Carbon Steel",
      },
      {
        parameter: "Standards",
        specifications: "ASTM A240, ASTM B168, ASTM B443, ASTM B127, ASTM B575, ASTM B265, ASTM A516 Gr. 60/70, EN 10028",
      },
      {
        parameter: "Dimensions",
        specifications: "Thickness: 0.3 mm to 120 mm | Width: 1,000 mm to 2,500 mm | Length: Up to 12,000 mm & Custom Cut Profiles",
      },
      {
        parameter: "Applications",
        specifications: "Pressure vessel shells, heat exchanger tube sheets, storage tanks, structural base plates, chemical reactor linings",
      },
    ],
  },
  {
    id: 2,
    slug: "pipes-and-tubes",
    name: "Pipes & Tubes",
    shortName: "Pipes & Tubes",
    category: "Piping & Flow",
    metaTitle: "Seamless & Welded Alloy Pipes, Heat Exchanger & U-Bend Tubes | Azotech Alloys",
    metaDescription:
      "Seamless, ERW & EFW pipes, instrumentation tubes, and U-bend heat exchanger tubes in SS, Duplex, Copper Nickel, Inconel & Titanium.",
    headline: "Seamless & Welded Industrial Pipes, U-Bend & Instrumentation Tubes",
    summary:
      "High-integrity seamless & welded pipes, U-bend heat exchanger tubes, and precision instrumentation tubing across all schedules.",
    description:
      "We supply seamless, ERW, and EFW industrial pipes alongside precision condenser, boiler, and U-bend heat exchanger tubes. Available in Stainless Steel, Copper-Nickel (90/10 & 70/30), Brass, Duplex/Super Duplex, Inconel, Monel, Hastelloy, and Titanium, our tubular products undergo rigorous hydrostatic, eddy-current, and dimensional inspections—ensuring zero-defect performance in high-pressure process lines.",
    image: "/images/products/pipes-tubes.jpg",
    imageFit: "cover",
    secondaryImage: "/images/dispatch/pmi-ss316-testing.jpg",
    secondaryImageCaption: "XRF Positive Material Identification (PMI) on SS 316 tubing batch",
    gallery: [
      {
        src: "/images/dispatch/tube-caliper-2409.jpg",
        caption: "Calibrated 24.09 mm OD digital vernier inspection on seamless tubing",
      },
      {
        src: "/images/dispatch/pmi-ss316-testing.jpg",
        caption: "Handheld XRF PMI alloy chemistry check (Cr 16.78 / Ni 10.01 / Mo 2.05)",
      },
      {
        src: "/images/dispatch/coated-pipe-export-crate.jpg",
        caption: "30\" NB epoxy-coated ASTM A672 EFW pipe in export wooden crate",
      },
    ],
    keywords: [
      "Seamless stainless steel pipes India",
      "U-bend heat exchanger tubes",
      "Inconel 600 seamless tubes",
      "Copper nickel 90/10 tubes",
      "ASTM A312 TP316L pipe supplier",
    ],
    highlights: [
      "Ready stock of Seamless & Welded pipes from 1/8\" NB to 48\" NB",
      "Dedicated U-bend heat exchanger & condenser tube bending with PWHT",
      "Bright-annealed instrumentation tubing for zero-leakage ferrule joints",
    ],
    specs: [
      {
        parameter: "Product Range",
        specifications: "Seamless Pipes, ERW/EFW Welded Pipes, U-Bend Heat Exchanger Tubes, Condenser & Boiler Tubes, Instrumentation Capillary & Hydraulic Tubes",
      },
      {
        parameter: "Material Grades",
        specifications: "SS 304/304L, 316/316L, 321, 310S, Duplex F51/F53/F55, Copper-Nickel 90/10 & 70/30, Admiralty Brass, Inconel 600/601/625, Monel 400, Hastelloy C276, Titanium, Carbon/Alloy Steel (A106/A335)",
      },
      {
        parameter: "Standards",
        specifications: "ASTM A312, A213, A269, A790, A106 Gr. B, A335 P11/P22/P91, ASTM B167, B444, B111, B338, ASME B36.19 / B36.10",
      },
      {
        parameter: "Size & Schedule",
        specifications: "Pipe Size: 1/8\" NB to 48\" NB | Wall: SCH 5S to SCH XXS | Tube OD: 6 mm to 101.6 mm",
      },
      {
        parameter: "Applications",
        specifications: "Shell & tube heat exchangers, refinery process headers, offshore seawater cooling, steam boilers, instrumentation impulse lines",
      },
    ],
  },
  {
    id: 3,
    slug: "flanges-and-fittings",
    name: "Flanges & Fittings",
    shortName: "Flanges & Fittings",
    category: "Piping & Flow",
    metaTitle: "Forged Industrial Flanges & Butt-Weld / Forged Pipe Fittings | Azotech Alloys",
    metaDescription:
      "Precision CNC-machined Weld-Neck, Slip-On, Blind & RTJ flanges plus Butt-Weld elbows, tees, reducers & forged fittings per ASME B16.5, B16.9 & B16.11.",
    headline: "Precision-Machined Forged Flanges & Butt-Weld / Socket Pipe Fittings",
    summary:
      "ASME B16.5/B16.47 flanges and forged/butt-weld elbows, tees, reducers & couplings engineered for dimensional accuracy.",
    description:
      "Precision-manufactured Flanges and Pipe Fittings engineered for demanding industrial applications, with a strict focus on dimensional accuracy, material integrity, and reliable pressure-boundary performance. We manufacture and stock Weld-Neck, Slip-On, Blind, Socket-Weld, Threaded, Lap-Joint, and Long Weld-Neck flanges alongside seamless/welded butt-weld fittings and high-pressure forged fittings.",
    image: "/images/actual/flanges-stacked-actual.jpg",
    imageFit: "cover",
    secondaryImage: "/images/dispatch/hastelloy-c276-flange.jpg",
    secondaryImageCaption: "Hastelloy C276 (ASTM B564 UNS N10276) 4\" 600# SCH 40S Weld-Neck Flange",
    gallery: [
      {
        src: "/images/actual/flanges-stacked-actual.jpg",
        caption: "Machined stainless steel RF flanges stacked for dispatch",
      },
      {
        src: "/images/dispatch/hastelloy-c276-flange.jpg",
        caption: "Hastelloy C276 4\" 600# Weld-Neck Flange with laser heat marking",
      },
      {
        src: "/images/actual/elbows-reducers-stock.jpg",
        caption: "Butt-weld pipe elbows & concentric reducers warehouse stock",
      },
      {
        src: "/images/actual/tees-stock.jpg",
        caption: "Precision formed equal & reducing butt-weld tees",
      },
      {
        src: "/images/actual/hot-forged-flanges-1.jpg",
        caption: "Heavy hot-forged flange rings during forging & heat treatment",
      },
      {
        src: "/images/actual/hot-forged-flanges-2.png",
        caption: "Hot-forged weld-neck flange blanks straight from the press",
      },
      {
        src: "/images/dispatch/buttweld-fittings-stock.jpg",
        caption: "Stockyard elbows, tees, reducers, and forged flanges",
      },
      {
        src: "/images/dispatch/alloy-reducer-hand.jpg",
        caption: "Pickled special alloy concentric reducer fitting",
      },
    ],
    keywords: [
      "ASME B16.5 stainless steel flanges",
      "Weld neck flange manufacturer India",
      "Butt weld elbows and tees",
      "Inconel 625 forged flanges",
      "Duplex F51 pipe fittings",
    ],
    highlights: [
      "Serrated concentric & spiral raised-face (RF) and Ring-Type Joint (RTJ) facings",
      "100% CNC finish machining with positive heat-number stamping",
      "NACE MR0175 / ISO 15156 sour-service compliant options available",
    ],
    specs: [
      {
        parameter: "Flange Types",
        specifications: "Weld Neck (WNRF), Slip-On (SORF), Blind (BLRF), Socket Weld (SWRF), Threaded, Lap Joint, Orifice & Spectacle Blind Flanges",
      },
      {
        parameter: "Fitting Types",
        specifications: "Butt-Weld Elbows (45°/90°/180°), Equal & Reducing Tees, Concentric/Eccentric Reducers, Caps, Stub Ends, Forged Couplings, Unions, Olets",
      },
      {
        parameter: "Material Grades",
        specifications: "ASTM A182 F304/F304L, F316/F316L, F321, F51, F53, F55, A105, A350 LF2, A182 F11/F22, Inconel 600/625, Monel 400, Hastelloy C276, Titanium",
      },
      {
        parameter: "Standards & Ratings",
        specifications: "ASME B16.5, B16.47 Series A/B, B16.9, B16.11, MSS SP-44, DIN/EN 1092-1 | Class 150# to 2500# (PN6 to PN420) | 1/2\" to 60\" NB",
      },
      {
        parameter: "Applications",
        specifications: "High-pressure piping tie-ins, heat exchanger nozzles, refinery process lines, skid manifolds, offshore risers",
      },
    ],
  },
  {
    id: 4,
    slug: "industrial-ferrules",
    name: "Industrial Ferrules",
    shortName: "Industrial Ferrules",
    category: "Fabrication & Thermal",
    metaTitle: "Inconel 600/601/602CA/625/718 Waste Heat Boiler & Tube Sheet Ferrules | Azotech Alloys",
    metaDescription:
      "Precision-formed industrial & ceramic-lined ferrules in Inconel 600, 601, 602CA, 625, 718, SS 310S, Copper & Brass for waste heat boilers and reformers.",
    headline: "High-Temperature Industrial Ferrules in Inconel 600 / 601 / 602CA / 625 / 718",
    summary:
      "Precision metallic & ceramic-wrapped tube-sheet protection ferrules engineered for waste heat boilers, sulfur recovery, and reformers.",
    description:
      "Azotech India Pvt. Ltd. specializes in manufacturing precision-formed and deep-drawn Industrial Ferrules designed to protect heat exchanger tube sheets and tube inlets from extreme thermal shock, high-velocity gas erosion, and sulfidation/oxidation attack. Available in exotic Inconel grades (600, 601, 602CA, 625, 718) as well as SS 310S, SS 304/316, Copper, Brass, and Ceramic Fiber insulated assemblies.",
    image: "/images/dispatch/hex-flanged-ferrule.jpg",
    imageFit: "cover",
    secondaryImage: "/images/dispatch/ferrule-digital-caliper-qc.jpg",
    secondaryImageCaption: "88.64 mm digital caliper dimensional verification on welded alloy ferrule",
    gallery: [
      {
        src: "/images/dispatch/hex-flanged-ferrule.jpg",
        caption: "Double-hex flanged Inconel/alloy ferrule assembly",
      },
      {
        src: "/images/dispatch/bellmouth-square-collar-ferrule.jpg",
        caption: "Flared bell-mouth boiler inlet ferrule with square collar plate",
      },
      {
        src: "/images/dispatch/ferrule-digital-caliper-qc.jpg",
        caption: "Digital vernier pitch & collar inspection (88.64 mm)",
      },
      {
        src: "/images/dispatch/ferrule-dial-caliper-qc.jpg",
        caption: "Baker dial caliper overall length verification",
      },
      {
        src: "/images/products/industrial-ferrules.jpg",
        caption: "Copper, Inconel/alloy, brass, stainless steel, and ceramic ferrules",
      },
    ],
    keywords: [
      "Inconel 600 ferrules manufacturer",
      "Inconel 601 waste heat boiler ferrules",
      "Inconel 602CA tube sheet ferrules",
      "Inconel 625 718 ferrules India",
      "Heat exchanger inlet protection ferrules",
    ],
    highlights: [
      "Specialized production in Inconel 600, 601, 602CA, 625, and 718",
      "Flared bell-mouth, tapered, straight, and ceramic-paper wrapped configurations",
      "Custom OD/ID tolerances tailored to exact boiler & exchanger tube IDs",
    ],
    specs: [
      {
        parameter: "Ferrule Alloys",
        specifications: "Inconel 600 (UNS N06600), Inconel 601 (UNS N06601), Inconel 602CA (UNS N06025), Inconel 625 (UNS N06625), Inconel 718 (UNS N07718), SS 310S, SS 316L, Brass, Copper",
      },
      {
        parameter: "Configurations",
        specifications: "Flared / Bell-Mouth Ferrules, Hex-Head & Cylindrical Ferrules, Ceramic-Lined / Ceramic-Paper Wrapped Ferrules, Double-Tube Sheet Ferrules",
      },
      {
        parameter: "Standards & Testing",
        specifications: "ASTM B167 / B168 / B444 / B670 | 100% Dimensional Gauge Check, PMI Verification, Hydro/Dye Penetrant Inspection",
      },
      {
        parameter: "Dimensions",
        specifications: "OD: 12 mm to 100 mm | Wall Thickness: 0.8 mm to 4.0 mm | Length: 50 mm to 450 mm (Custom per customer drawing)",
      },
      {
        parameter: "Applications",
        specifications: "Sulfur Recovery Units (SRU), Waste Heat Boilers (WHB), Ammonia & Hydrogen Reformers, Petrochemical Cracking Furnaces",
      },
    ],
  },
  {
    id: 5,
    slug: "valves",
    name: "Industrial & Instrumentation Valves",
    shortName: "Valves",
    category: "Piping & Flow",
    metaTitle: "Industrial Gate, Globe, Check, Ball & Butterfly Valves | Azotech Alloys",
    metaDescription:
      "Heavy-duty Gate, Globe, Check, Ball & Butterfly valves in cast & forged steel and Hastelloy/Inconel trims for oil, gas & chemical plants.",
    headline: "Heavy-Duty Industrial & Instrumentation Process Valves",
    summary:
      "Heavy-duty Gate, Globe, Check, Ball & Butterfly valves in cast & forged steel with Hastelloy, Monel & Inconel trims.",
    description:
      "Reliable valve solutions for critical industrial processes and instrumentation applications, engineered for tight shut-off, flow throttling, durability, and zero fugitive emissions. Supplied in cast and forged carbon steel, stainless steel, duplex, and exotic alloy trims per API 600, API 602, API 6D, and fire-safe API 607 standards.",
    image: "/images/products/valves.jpg",
    imageFit: "contain",
    keywords: [
      "API 600 gate valve supplier",
      "Forged steel globe and check valves",
      "Trunnion ball valve India",
      "Hastelloy C276 Inconel trim valves",
      "Instrumentation needle valves",
    ],
    highlights: [
      "Full range from 1/4\" instrumentation valves up to 48\" pipeline valves",
      "Available with manual gear, pneumatic, or electric actuators",
      "Hydrostatic shell, seat, and fugitive emission tested per API 598",
    ],
    specs: [
      {
        parameter: "Valve Types",
        specifications: "Gate, Globe, Swing/Lift/Dual-Plate Check, Floating & Trunnion Ball, Butterfly, Plug & Needle Valves",
      },
      {
        parameter: "Body & Trim",
        specifications: "WCB, LCB, CF8, CF8M, CF3M, A105, F304, F316, F51, Hastelloy C276, Monel 400, Inconel 625",
      },
      {
        parameter: "Standards",
        specifications: "API 600, API 602, API 6D, API 594, API 609, ASME B16.34, BS 1873 / Fire-Safe API 607",
      },
      {
        parameter: "Size & Rating",
        specifications: "Size: 1/4\" to 48\" | Pressure Class: 150# to 2500# (PN10 to PN420) | Ends: Flanged, BW, SW, Screwed",
      },
      {
        parameter: "Applications",
        specifications: "Refineries, pipeline isolation, high-temperature steam lines, corrosive acid & gas service",
      },
    ],
  },
  {
    id: 6,
    slug: "fabricated-components",
    name: "Fabricated Components",
    shortName: "Fabricated Components",
    category: "Fabrication & Thermal",
    metaTitle: "Custom Industrial Metal Fabrication, Piping Spools, Vessels & Heat Exchangers | Azotech Alloys",
    metaDescription:
      "ASME-compliant custom fabricated process skids, piping spools, pressure vessels, heat exchangers & vessel internals with full NDT & hydro-testing by Azotech.",
    headline: "Custom Industrial Metal Fabrication, Process Vessels & Piping Spools",
    summary:
      "ASME-compliant custom fabricated process skids, piping spools, pressure vessels, heat exchangers, columns, drums & filter pots.",
    description:
      "We deliver custom-engineered, heavy and light fabricated metal components tailored to complex EPC and OEM project specifications. Equipped for precision cutting, rolling, forming, CNC machining, and certified welding (ASME Section IX), we produce skids, pressure vessels, shell-and-tube heat exchangers, distillation columns, drums, filter pots, vessel internals, piping spools, ducts, and structural assemblies. Every fabricated unit undergoes rigorous Non-Destructive Testing (NDT), dimensional verification, and hydro-testing to ensure turnkey readiness for global industrial installations.",
    image: "/images/actual/pressure-vessel-actual.jpg",
    imageFit: "cover",
    secondaryImage: "/images/actual/heat-exchanger-dispatch.jpg",
    secondaryImageCaption: "Heavy shell-and-tube heat exchanger loaded on flatbed trailer for dispatch",
    gallery: [
      {
        src: "/images/actual/pressure-vessel-actual.jpg",
        caption: "Custom fabricated stainless steel horizontal pressure vessel on saddle supports",
      },
      {
        src: "/images/actual/heat-exchanger-dispatch.jpg",
        caption: "Industrial shell-and-tube heat exchanger secured for heavy-haul dispatch",
      },
      {
        src: "/images/dispatch/coated-pipe-export-crate.jpg",
        caption: "30\" NB epoxy-coated ASTM A672 pipe spool in custom export crate",
      },
      {
        src: "/images/products/fabricated-components.jpg",
        caption: "Modular pressure vessel & heat exchanger process skid",
      },
    ],
    keywords: [
      "Custom metal fabrication India",
      "Industrial fabricated components",
      "Piping spools fabricator",
      "Pressure vessel internals",
      "ASME certified fabrication company",
      "Heavy engineering fabrication exporter",
    ],
    highlights: [
      "Pressure Vessels, Heat Exchangers, Distillation Columns, Filter Pots & Drums",
      "Full NDT capability: RT, UT, PT, MT, PMI, PWHT & Hydro-Testing",
      "Turnkey surface blasting, pickling/passivation, and industrial coating",
    ],
    specs: [
      {
        parameter: "Product Range",
        specifications: "Piping Spools, Process Skids, Pressure Vessels, Heat Exchangers, Distillation Columns, Vessel Internals, Ducting, Headers, Manifolds, Heavy Structural Assemblies, Strainers, Filter Pots & Drums",
      },
      {
        parameter: "Materials Worked",
        specifications: "Carbon Steel, Stainless Steel (300 & 400 Series), Duplex/Super Duplex, Nickel Alloys (Inconel, Monel, Hastelloy), Titanium",
      },
      {
        parameter: "Codes & Testing",
        specifications: "ASME Sec. VIII Div. 1, ASME B31.3, AWS D1.1 | RT, UT, PT, MT, PMI, PWHT & Hydro-Testing",
      },
      {
        parameter: "Capabilities",
        specifications: "CNC Plasma/Laser Cutting, Plate Rolling, Forming, GMAW/GTAW/SAW Welding, CNC Machining, Surface Blasting & Painting",
      },
      {
        parameter: "Applications",
        specifications: "EPC turnkey projects, refinery revamps, chemical plants, water treatment plants, power station auxiliaries",
      },
    ],
  },
  {
    id: 7,
    slug: "fasteners",
    name: "Fasteners",
    shortName: "Fasteners",
    category: "Fastening & Sealing",
    metaTitle: "ASTM A193 B7 Stud Bolts & Alloy Fasteners Supplier | Azotech Alloys",
    metaDescription:
      "High-tensile stud bolts, heavy hex nuts, anchor bolts & PTFE-coated fasteners in alloy steel, SS & superalloys per ASTM & DIN standards.",
    headline: "High-Tensile Industrial Stud Bolts, Hex Bolts, Nuts & Anchor Fasteners",
    summary:
      "High-tensile stud bolts, heavy hex nuts, socket screws & PTFE-coated fasteners in alloy steel, SS & superalloys per ASTM & DIN.",
    description:
      "Azotech India Pvt. Ltd. supplies high-tensile industrial fasteners engineered to maintain joint integrity under extreme vibration, thermal expansion, and corrosive exposure. Our catalog includes stud bolts, hex bolts, heavy hex nuts, washers, and anchor bolts manufactured per ASTM A193, A194, A320, and DIN standards. Available in carbon steel, alloy steel, stainless steel, and exotic superalloys with specialized PTFE/Xylan or hot-dip galvanized coatings, our fasteners are built for critical bolting in refineries and offshore platforms.",
    image: "/images/actual/fasteners-collage.jpg",
    imageFit: "cover",
    secondaryImage: "/images/actual/full-thread-stud-bolts.jpg",
    secondaryImageCaption: "Precision full-thread stud bolts with matched heavy hex nuts",
    gallery: [
      {
        src: "/images/actual/fasteners-collage.jpg",
        caption: "Stud bolts, heavy hex bolts, PTFE blue studs, and machined hex nuts",
      },
      {
        src: "/images/actual/full-thread-stud-bolts.jpg",
        caption: "ASTM A193 full-thread stud bolts & heavy hex nuts",
      },
      {
        src: "/images/actual/stud-bolts-washers-actual.jpg",
        caption: "Stud bolts assembled with heavy hex nuts and alloy washers",
      },
      {
        src: "/images/actual/wrapped-bolts-actual.jpg",
        caption: "Individually poly-wrapped heavy hex bolts ready for crating",
      },
      {
        src: "/images/actual/bolts-wooden-box.jpg",
        caption: "Export wooden crate packed with heavy bolting & inspection tags",
      },
      {
        src: "/images/dispatch/stud-bolts-sleeved.jpg",
        caption: "Color-coded protective mesh sleeved stud bolts for global dispatch",
      },
    ],
    keywords: [
      "Industrial fasteners manufacturer",
      "ASTM A193 B7 stud bolts",
      "A194 2H heavy hex nuts",
      "Stainless steel high tensile fasteners",
      "PTFE coated bolts",
      "Exotic alloy fasteners supplier India",
    ],
    highlights: [
      "Hot-forged & precision roll-threaded for superior fatigue resistance",
      "Specialized Blue PTFE / Xylan fluoropolymer, HDG, Zinc & Cadmium coatings",
      "Supplied with tensile, proof-load, Charpy impact & hardness test reports",
    ],
    specs: [
      {
        parameter: "Product Types",
        specifications: "Full-Thread Stud Bolts, Double-End Studs, Hex Head Bolts, Heavy Hex Nuts, Socket Cap Screws, Washers, Anchor Bolts",
      },
      {
        parameter: "Material Grades",
        specifications: "ASTM A193 B7/B7M/B8/B8M/B16, A194 2H/2HM/8/8M, A320 L7/L7M, Duplex 2205, Inconel 625/718, Monel K500",
      },
      {
        parameter: "Standards",
        specifications: "ASME B18.2.1, B18.2.2 / ASTM A193, A194, A320 / DIN 931, 933, 934 / ISO 898",
      },
      {
        parameter: "Coatings & Sizes",
        specifications: "Diameter: M6 to M100 (1/4\" to 4\") | Coatings: Hot-Dip Galvanized (HDG), PTFE / Xylan, Zinc, Cadmium",
      },
      {
        parameter: "Applications",
        specifications: "High-pressure flange bolting, offshore platforms, heat exchanger covers, structural steel joints",
      },
    ],
  },
  {
    id: 8,
    slug: "industrial-gaskets",
    name: "Industrial Gaskets",
    shortName: "Industrial Gaskets",
    category: "Fastening & Sealing",
    metaTitle: "Spiral Wound & RTJ Metallic Gaskets Manufacturer | Azotech Alloys",
    metaDescription:
      "Zero-leakage Spiral Wound, Ring Type Joint (RTJ), Kammprofile & PTFE/Graphite flange gaskets per ASME B16.20 & B16.21 from Azotech India.",
    headline: "Zero-Leakage Spiral Wound, RTJ Metallic & Non-Metallic Flange Gaskets",
    summary:
      "Spiral Wound, Ring Type Joint (RTJ), Kammprofile & PTFE/Graphite flange gaskets conforming to ASME B16.20 & B16.21.",
    description:
      "Our industrial sealing solutions are engineered to eliminate fugitive emissions and prevent flange leakage across high-pressure and high-temperature piping systems. We supply Spiral Wound Gaskets, Ring Type Joints (RTJ), Kammprofile gaskets, and non-asbestos/PTFE/graphite sheet gaskets conforming to ASME B16.20 and B16.21 standards. Designed to handle aggressive chemicals, steam, and thermal cycling, Azotech gaskets provide reliable compression recovery and long-term flange protection.",
    image: "/images/products/industrial-gaskets.jpg",
    imageFit: "cover",
    keywords: [
      "Spiral wound gaskets manufacturer",
      "RTJ metallic gaskets",
      "ASME B16.20 flange gaskets",
      "High temperature graphite gaskets",
      "Industrial sealing solutions India",
      "PTFE gaskets supplier",
    ],
    highlights: [
      "Precision CNC-machined R, RX & BX Ring Type Joints up to API 10,000 PSI",
      "Color-coded inner & outer guide rings per ASME B16.20 identification",
      "Custom heat-exchanger pass-partition & non-standard gasket profiles",
    ],
    specs: [
      {
        parameter: "Gasket Types",
        specifications: "Spiral Wound Gaskets (SWG), Ring Type Joint (RTJ - R, RX, BX), Kammprofile, Jacketed, Expanded PTFE & Graphite Cut Gaskets",
      },
      {
        parameter: "Materials",
        specifications: "Windings/Rings: SS 304, 316L, 321, Soft Iron, Duplex, Inconel, Monel | Fillers: Flexible Graphite, PTFE, Ceramic",
      },
      {
        parameter: "Standards",
        specifications: "ASME B16.20, ASME B16.21, API 6A, EN 1514, DIN 2690",
      },
      {
        parameter: "Size & Rating",
        specifications: "Size: 1/2\" NB to 60\" NB | Pressure Class: 150# to 2500# (Up to API 10,000 PSI for RTJ)",
      },
      {
        parameter: "Applications",
        specifications: "Flange joints, valve bonnets, heat exchanger channels, high-pressure steam & hydrocarbon lines",
      },
    ],
  },
  {
    id: 9,
    slug: "welding-consumables",
    name: "Welding Consumables",
    shortName: "Welding Consumables",
    category: "Raw Materials & Welding",
    metaTitle: "AWS Certified Welding Electrodes & Nickel Alloy Filler Wires | Azotech Alloys",
    metaDescription:
      "High-purity SMAW electrodes, TIG/MIG filler wires & SAW wires in stainless steel, duplex & Inconel alloys for defect-free industrial welding.",
    headline: "AWS-Certified Electrodes, TIG/MIG Filler Wires & Nickel Alloy Consumables",
    summary:
      "High-purity SMAW electrodes, TIG/MIG filler wires & SAW flux-cored wires in stainless steel, duplex, Inconel & Monel.",
    description:
      "Azotech supplies high-purity welding consumables formulated for crack-free, high-strength metallurgical joints across critical fabrication and repair operations. Our portfolio includes SMAW electrodes, GTAW (TIG) filler wires, GMAW (MIG) solid wires, and SAW flux-cored wires conforming to AWS A5.1, A5.9, A5.11, and A5.14 specifications. Available in carbon steel, stainless steel, duplex, and nickel-base alloys, our consumables deliver smooth arc stability, low spatter, and superior corrosion resistance in the weld zone.",
    image: "/images/products/welding-consumables.jpg",
    imageFit: "contain",
    keywords: [
      "Welding consumables supplier India",
      "AWS certified welding electrodes",
      "Stainless steel TIG MIG filler wires",
      "Inconel welding wire",
      "Nickel alloy electrodes exporter",
      "Industrial welding rods",
    ],
    highlights: [
      "Specialized Inconel grades: ERNiCr-3 (82), ERNiCrMo-3 (625), ERNiCrFe-12 (602CA), ERNiCrFe-3 (601)",
      "Batch-certified ferrite number (FN) control and moisture-resistant vacuum packs",
      "Matched consumables for dissimilar metal & overlay cladding welds",
    ],
    specs: [
      {
        parameter: "Product Forms",
        specifications: "Covered Electrodes (SMAW), TIG Filler Rods (GTAW), MIG Solid Wires (GMAW), Flux-Cored Wires (FCAW), SAW Wires & Flux",
      },
      {
        parameter: "Alloy Grades",
        specifications: "E308L, E309L, E316L, E2209, E2594, ER316L, ER304L, ER347, ERNiCr-3 (Inconel 82), ERNiCrMo-3 (Inconel 625), ERNiCrFe-12 (Inconel 602CA), ERNiCrFe-3 (Inconel 601), ERNiCu-7 (Monel 60), E7018",
      },
      {
        parameter: "Standards",
        specifications: "AWS A5.1, A5.4, A5.9, A5.11, A5.14, A5.18, A5.22 / ASME SFA / EN ISO",
      },
      {
        parameter: "Dimensions",
        specifications: "Wire Diameter: 0.8 mm to 4.0 mm | Electrode Diameter: 1.6 mm to 5.0 mm (350 mm / 450 mm length)",
      },
      {
        parameter: "Applications",
        specifications: "Pressure vessel fabrication, pipeline root/fill passes, cladding/overlaying, dissimilar metal welding",
      },
    ],
  },
  {
    id: 10,
    slug: "refractory-material",
    name: "Refractory Material",
    shortName: "Refractory Material",
    category: "Fabrication & Thermal",
    metaTitle: "Industrial Refractory Bricks, Castables, Anchors & Ceramic Fiber | Azotech Alloys",
    metaDescription:
      "High-alumina firebricks, burner muffle blocks, low-cement castables, ceramic fiber blankets & refractory anchors engineered for furnaces up to 1,800°C.",
    headline: "High-Temperature Refractory Bricks, Castables, Ceramic Fiber & Anchors",
    summary:
      "Firebricks, burner muffle blocks, low-cement castables, ceramic fiber insulation & SS/Inconel refractory anchors up to 1,800°C.",
    description:
      "We offer high-performance refractory materials engineered to provide thermal insulation, abrasion resistance, and lining protection in furnaces, kilns, boilers, and reactors. Our range includes dense and insulating firebricks, burner muffle blocks, low-cement castables, ceramic fiber blankets, boards, modules, and precision V/Y/corrugated refractory anchors capable of withstanding temperatures up to 1,800°C. Azotech's refractory solutions minimize heat loss, boost energy efficiency, and protect steel shells from thermal shock and chemical attack.",
    image: "/images/products/refractory-material.jpg",
    imageFit: "contain",
    secondaryImage: "/images/products/refractory-anchors.jpg",
    secondaryImageCaption: "Precision SS 310 & Inconel V-Anchors, Y-Anchors & Corrugated Refractory Clips",
    keywords: [
      "Refractory materials supplier India",
      "High alumina fire bricks",
      "Refractory castables manufacturer",
      "Ceramic fiber blanket insulation",
      "Refractory anchors Inconel SS310",
      "Burner muffle blocks",
    ],
    highlights: [
      "Complete lining package: Bricks, Burner Muffle Blocks, Castables, Fiber & Anchors",
      "Refractory Anchors manufactured in SS 304, 310S, Inconel 601 & Inconel 602CA",
      "Engineered for high Cold Crushing Strength (CCS) & severe thermal cycling",
    ],
    specs: [
      {
        parameter: "Product Range",
        specifications: "High-Alumina & Fireclay Bricks, Insulating Fire Bricks (IFB), Burner Muffle Blocks, Low-Cement & Dense Castables, Ceramic Fiber Blankets/Boards/Modules, SS & Alloy Anchors",
      },
      {
        parameter: "Service Temp.",
        specifications: "1,000°C to 1,800°C (1,832°F to 3,272°F)",
      },
      {
        parameter: "Standards",
        specifications: "ASTM C27, C155, C401, C892 / IS 8, IS 2042 / DIN 1089",
      },
      {
        parameter: "Key Properties",
        specifications: "Low thermal conductivity, high cold crushing strength (CCS), superior thermal shock & slag resistance",
      },
      {
        parameter: "Applications",
        specifications: "Petrochemical reformers, cement kilns, steel ladles, incinerators, boilers, heat-treatment furnaces",
      },
    ],
  },
  {
    id: 11,
    slug: "filters-and-mesh",
    name: "Filters & Mesh",
    shortName: "Filters & Mesh",
    category: "Fabrication & Thermal",
    metaTitle: "Stainless Steel Industrial Wire Mesh, Demisters & Filter Screens | Azotech Alloys",
    metaDescription:
      "Precision woven, welded & perforated wire mesh in SS 304/304L, 316/316L, 310 & Monel for filtration, demister pads, catalyst support & industrial screening.",
    headline: "Precision Stainless Steel Wire Mesh, Perforated Sheets & Demister Pads",
    summary:
      "Woven, welded & perforated wire mesh, filter discs & knitted demister pads from 2 Mesh to 635 Mesh in SS, Monel & Inconel.",
    description:
      "Azotech India Pvt. Ltd. manufactures and supplies precision woven, welded, and perforated wire mesh engineered for industrial filtration, separation, screening, and safety applications. Produced from stainless steel (304, 316, 310), nickel alloys, brass, and galvanized steel, our wire mesh features uniform aperture accuracy and high tensile strength. Widely utilized in petrochemical catalyst support, demister pads, sieving, and architectural protection, our mesh products are available in custom rolls, discs, and fabricated filter elements.",
    image: "/images/dispatch/conical-strainer-filter.jpg",
    imageFit: "cover",
    secondaryImage: "/images/products/filters-mesh.jpg",
    secondaryImageCaption: "Woven wire mesh rolls, perforated sheets, filter discs & demister pads",
    gallery: [
      {
        src: "/images/dispatch/conical-strainer-filter.jpg",
        caption: "Custom perforated SS 316 conical basket strainer with machined flange rim",
      },
      {
        src: "/images/products/filters-mesh.jpg",
        caption: "Woven wire mesh rolls, perforated sheets, filter discs & knitted demisters",
      },
    ],
    keywords: [
      "Industrial wire mesh manufacturer",
      "Stainless steel woven wire mesh",
      "SS 316 filter mesh",
      "Perforated metal sheets",
      "Demister pad wire mesh",
      "Heavy duty vibrating screen mesh India",
    ],
    highlights: [
      "Ultra-fine filtration up to 635 Mesh (Dutch, Twill & Plain weaves)",
      "Custom-fabricated catalyst support grids, candle filters & mist eliminators",
      "Uniform aperture precision certified per ASTM E2016 & ISO 9044",
    ],
    specs: [
      {
        parameter: "Mesh Types",
        specifications: "Plain/Twill/Dutch Woven Wire Mesh, Welded Wire Mesh, Perforated Sheets, Crimped Mesh, Knitted Wire Mesh (Demisters), Conical Basket Strainers",
      },
      {
        parameter: "Material Grades",
        specifications: "SS 304, 304L, 316, 316L, 310S, 321, Monel 400, Inconel 600, Brass, Copper, Galvanized Iron",
      },
      {
        parameter: "Standards",
        specifications: "ASTM E2016, ISO 9044, DIN 4189",
      },
      {
        parameter: "Specifications",
        specifications: "Mesh Count: 2 Mesh to 635 Mesh | Wire Diameter: 0.02 mm to 6.0 mm | Rolls, Discs & Custom Elements",
      },
      {
        parameter: "Applications",
        specifications: "Refinery catalyst beds, mist eliminators, polymer & chemical filtration, vibrating sieves, safety guards",
      },
    ],
  },
  {
    id: 12,
    slug: "expansion-bellows-dampers-and-spring-supports",
    name: "Expansion Bellows, Dampers & Spring Supports",
    shortName: "Expansion Bellows & Supports",
    category: "Piping & Flow",
    metaTitle: "Metallic Expansion Bellows, Dampers & Spring Hangers | Azotech Alloys",
    metaDescription:
      "Custom-engineered metallic & fabric expansion joints, flue-gas dampers & variable/constant spring supports for piping stress & thermal relief per EJMA.",
    headline: "EJMA Expansion Bellows, Flue-Gas Dampers & Variable/Constant Spring Supports",
    summary:
      "Axial/lateral/angular metallic expansion joints, flue-gas dampers & spring hanger supports per EJMA & MSS SP-58.",
    description:
      "We engineer dynamic piping and ducting accessories—including metallic and non-metallic expansion bellows, industrial dampers, and variable/constant spring hangers—to absorb thermal movement, vibration, and mechanical loads. Manufactured per EJMA standards, our expansion joints and spring supports protect sensitive rotating equipment and piping networks from structural stress. Ideal for power plants, refineries, and HVAC/flue-gas systems, these components ensure operational stability and extended system longevity.",
    image: "/images/actual/spring-support-actual.jpg",
    imageFit: "cover",
    secondaryImage: "/images/products/expansion-bellows.jpg",
    secondaryImageCaption: "Metallic Expansion Bellows, Flue-Gas Dampers & Variable Spring Hangers",
    gallery: [
      {
        src: "/images/actual/spring-support-actual.jpg",
        caption: "Calibrated Variable Spring Hanger Support with travel indicator scale (0–80 mm)",
      },
      {
        src: "/images/products/expansion-bellows.jpg",
        caption: "EJMA Metallic & Fabric Expansion Bellows Assemblies",
      },
    ],
    keywords: [
      "Metallic expansion bellows manufacturer",
      "EJMA expansion joints",
      "Industrial flue gas dampers",
      "Variable spring hanger supports",
      "Pipe stress support systems",
      "Rubber and fabric expansion joints India",
    ],
    highlights: [
      "Multi-ply hydroformed & mechanically formed bellows per EJMA 10th Edition",
      "Single-acting, tied universal, hinged, gimbal & pressure-balanced configurations",
      "Load-calibrated variable & constant spring hangers with travel indicator scales",
    ],
    specs: [
      {
        parameter: "Product Range",
        specifications: "Axial/Lateral/Angular Metallic Expansion Bellows, Rubber & Fabric Joints, Guillotine/Butterfly/Louver Dampers, Variable & Constant Spring Supports",
      },
      {
        parameter: "Material Grades",
        specifications: "Bellows: SS 321, 316L, 304, Inconel 625, Incoloy 800/825, Hastelloy C276 | Frames/Supports: Carbon Steel, Alloy Steel, SS",
      },
      {
        parameter: "Standards",
        specifications: "EJMA (Expansion Joint Manufacturers Association), ASME B31.1 / B31.3, MSS SP-58 & SP-69",
      },
      {
        parameter: "Operating Range",
        specifications: "Sizes: DN 25 to DN 4000+ | Vacuum to 100 Bar | Temperatures from -196°C to +1,000°C",
      },
      {
        parameter: "Applications",
        specifications: "Power plant exhaust & flue-gas ducts, refinery piping loops, turbine/pump connections, heat exchangers",
      },
    ],
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
