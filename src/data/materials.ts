export interface MaterialGradeInfo {
  id: string;
  name: string;
  family: "Nickel & Superalloys" | "Stainless & Duplex" | "Reactive & Copper Alloys" | "Carbon, Alloy & Composites";
  grades: string;
  standards: string;
  forms: string[];
  keyBenefits: string;
  typicalApplications: string;
}

export const MATERIAL_FAMILIES = [
  "All",
  "Nickel & Superalloys",
  "Stainless & Duplex",
  "Reactive & Copper Alloys",
  "Carbon, Alloy & Composites",
] as const;

export const MATERIALS: MaterialGradeInfo[] = [
  {
    id: "inconel",
    name: "Inconel (600 / 601 / 602CA / 625 / 718)",
    family: "Nickel & Superalloys",
    grades: "Inconel 600 (N06600), Inconel 601 (N06601), Inconel 602CA (N06025), Inconel 625 (N06625), Inconel 718 (N07718)",
    standards: "ASTM B166, B167, B168, B443, B444, B446, B670",
    forms: ["Industrial Ferrules", "Plates & Coils", "Pipes & Tubes", "Flanges & Fittings", "Fasteners", "Welding Wires"],
    keyBenefits:
      "Exceptional high-temperature oxidation, carburization, and creep strength up to 1,200°C; unmatched chloride pitting & crevice corrosion immunity.",
    typicalApplications:
      "Waste heat boiler ferrules, sulfur recovery units, reformer pigtails, furnace hardware, offshore sour gas components.",
  },
  {
    id: "stainless-steel",
    name: "Stainless Steel",
    family: "Stainless & Duplex",
    grades: "304, 304L, 304H, 316, 316L, 316Ti, 317L, 321, 347, 310S, 410, 420, 904L",
    standards: "ASTM A240, A312, A213, A269, A182, A403, A193 B8/B8M",
    forms: ["Plates & Coils", "Pipes & Tubes", "Flanges & Fittings", "Valves", "Fasteners", "Gaskets", "Wire Mesh"],
    keyBenefits:
      "Versatile corrosion resistance, clean hygienic surface finish, high cryogenic-to-elevated temperature ductility, and wide weldability.",
    typicalApplications:
      "Pharmaceuticals, food & chemical processing, refinery piping, heat exchangers, pressure vessels, architectural & filtration screens.",
  },
  {
    id: "monel",
    name: "Monel",
    family: "Nickel & Superalloys",
    grades: "Monel 400 (UNS N04400), Monel K-500 (UNS N05500)",
    standards: "ASTM B127, B163, B164, B165, B564",
    forms: ["Plates", "Pipes & Tubes", "Flanges & Fittings", "Fasteners", "Valves", "Wire Mesh"],
    keyBenefits:
      "Superior resistance to hydrofluoric acid, alkalis, rapidly flowing seawater, and brine environments without stress-corrosion cracking.",
    typicalApplications:
      "Marine & offshore engineering, hydrofluoric acid alkylation units, brine heaters, pump shafts, and valve trim.",
  },
  {
    id: "hastelloy",
    name: "Hastelloy",
    family: "Nickel & Superalloys",
    grades: "Hastelloy C-276 (N10276), C-22 (N06022), B-2 (N10665), B-3, C-2000",
    standards: "ASTM B574, B575, B619, B622, B626, B564",
    forms: ["Plates", "Pipes & Tubes", "Flanges & Fittings", "Valves", "Expansion Bellows", "Fabricated Components"],
    keyBenefits:
      "Benchmark resistance in severe oxidizing and reducing chemical media including wet chlorine, sulfuric, hydrochloric, and acetic acids.",
    typicalApplications:
      "Chemical reactors, flue-gas desulfurization (FGD) scrubbers, pharmaceutical synthesis, pulp & paper bleaching lines.",
  },
  {
    id: "duplex-steel",
    name: "Duplex & Super Duplex Steel",
    family: "Stainless & Duplex",
    grades: "Duplex 2205 (UNS S31803 / S32205, F51/F60), Super Duplex 2507 (UNS S32750 / S32760, F53/F55)",
    standards: "ASTM A240, A789, A790, A182, A815",
    forms: ["Plates", "Pipes & Tubes", "Flanges & Fittings", "Fasteners", "Valves", "Fabricated Spools"],
    keyBenefits:
      "Nearly double the yield strength of austenitic stainless steels with high PREN (>35 / >40) against chloride stress corrosion cracking.",
    typicalApplications:
      "Offshore oil & gas manifolds, desalination plants, subsea umbilicals, chemical tankers, high-pressure separators.",
  },
  {
    id: "smo-254",
    name: "SMO 254 (6Mo Austenitic)",
    family: "Stainless & Duplex",
    grades: "Alloy 254 SMO (UNS S31254 / EN 1.4547 / F44)",
    standards: "ASTM A240, A312, A213, A182 F44, A403",
    forms: ["Plates & Coils", "Pipes & Tubes", "Flanges & Fittings", "Fasteners", "Gaskets"],
    keyBenefits:
      "High molybdenum (6%) and nitrogen alloy delivering PREN ≥ 42.5 for extreme resistance in warm chlorinated seawater and halide solutions.",
    typicalApplications:
      "Seawater heat exchangers, flue-gas scrubbers, tall oil distillation columns, pulp bleach plants.",
  },
  {
    id: "nickel-alloy",
    name: "Nickel & Incoloy Alloys",
    family: "Nickel & Superalloys",
    grades: "Nickel 200 / 201 (N02200/N02201), Incoloy 800 / 800H / 800HT, Incoloy 825 (N08825), Alloy 20",
    standards: "ASTM B160, B161, B162, B407, B408, B409, B423, B424, B425",
    forms: ["Plates", "Pipes & Tubes", "Expansion Bellows", "Flanges & Fittings", "Welding Wires"],
    keyBenefits:
      "Pure nickel caustic resistance and Incoloy high-temperature structural stability with resistance to sulfuric & phosphoric acids.",
    typicalApplications:
      "Caustic soda evaporators, ethylene pyrolysis furnaces, thermal expansion bellows, acid pickling lines.",
  },
  {
    id: "titanium",
    name: "Titanium",
    family: "Reactive & Copper Alloys",
    grades: "Grade 1, Grade 2 (Commercially Pure), Grade 5 (Ti-6Al-4V), Grade 7 (Pd-stabilized), Grade 12",
    standards: "ASTM B265, B338, B348, B363, B381, B861, B862",
    forms: ["Plates & Sheets", "Seamless & Welded Tubes", "Flanges & Fittings", "Fasteners", "Heat Exchangers"],
    keyBenefits:
      "Exceptional strength-to-weight ratio and near-total immunity to seawater, wet chlorine, nitric acid, and oxidizing chlorides.",
    typicalApplications:
      "Shell-and-tube heat exchangers, offshore cooling circuits, chlor-alkali plants, aerospace & desalination vessels.",
  },
  {
    id: "copper-nickel",
    name: "Copper Nickel",
    family: "Reactive & Copper Alloys",
    grades: "Cu-Ni 90/10 (C70600), Cu-Ni 70/30 (C71500), Admiralty Brass, Naval Brass",
    standards: "ASTM B111, B171, B466, B467, EEMUA 144 / 145",
    forms: ["Condenser & Heat Exchanger Tubes", "Pipes", "Tube Sheets / Plates", "Flanges & Fittings", "Ferrules"],
    keyBenefits:
      "Natural resistance to marine biofouling, erosion-corrosion, and seawater impingement with high thermal conductivity.",
    typicalApplications:
      "Marine condensers, power plant seawater cooling, FPSO firewater piping, shipboard desalination units.",
  },
  {
    id: "zirconium",
    name: "Zirconium",
    family: "Reactive & Copper Alloys",
    grades: "Zirconium 702 (UNS R60702), Zirconium 705 (UNS R60705)",
    standards: "ASTM B493, B523, B550, B551, B658",
    forms: ["Plates & Sheets", "Pipes & Tubes", "Forgings & Bars", "Custom Fabricated Internals"],
    keyBenefits:
      "Unrivaled corrosion resistance in concentrated hydrochloric acid, sulfuric acid (up to 70%), and organic acids at boiling temperatures.",
    typicalApplications:
      "Acetic acid reactors, severe chemical heat exchangers, pharmaceutical acid recovery columns.",
  },
  {
    id: "alloy-steel",
    name: "Alloy Steel",
    family: "Carbon, Alloy & Composites",
    grades: "ASTM A335 P5, P9, P11, P22, P91 | A182 F5, F9, F11, F22, F91 | A387 Gr. 11/22 | A193 B7/B16",
    standards: "ASTM A335, A213, A387, A182, A234 WP11/WP22, A193",
    forms: ["Pipes & Boiler Tubes", "Plates", "Flanges & Fittings", "Valves", "High-Tensile Fasteners"],
    keyBenefits:
      "Chrome-molybdenum elevated-temperature creep resistance, hydrogen attack resistance, and high tensile strength.",
    typicalApplications:
      "Power plant superheater headers, high-temperature steam lines, hydrotreater reactors, high-pressure stud bolting.",
  },
  {
    id: "carbon-steel",
    name: "Carbon Steel & Low-Temp Carbon Steel",
    family: "Carbon, Alloy & Composites",
    grades: "ASTM A106 Gr. B/C, API 5L Gr. B to X70, A333 Gr. 6, A516 Gr. 60/70, A105, A350 LF2, A234 WPB",
    standards: "ASTM A106, A333, A516, A105, A350, A234, API 5L",
    forms: ["Plates & Coils", "Pipes & Tubes", "Flanges & Fittings", "Valves", "Fabricated Skids", "Fasteners"],
    keyBenefits:
      "Cost-effective structural integrity, certified HIC/NACE sour service & Charpy impact toughness down to -46°C.",
    typicalApplications:
      "Cross-country oil & gas pipelines, refinery process skids, storage vessels, boiler drums, structural supports.",
  },
  {
    id: "frp-grp",
    name: "FRP & GRP Material",
    family: "Carbon, Alloy & Composites",
    grades: "Fiberglass Reinforced Plastic (FRP) & Glass Reinforced Plastic (GRP) — Vinyl Ester, Isophthalic & Epoxy Resins",
    standards: "ASTM D2996, D3299, BS 4994, ASME RTP-1",
    forms: ["Pipes & Fittings", "Chemical Storage Tanks", "Gratings & Cable Trays", "Ducting & Dampers", "Custom Mouldings"],
    keyBenefits:
      "Lightweight, non-conductive, corrosion-immune composite construction ideal for aggressive chemical fumes, effluent, and brine lines.",
    typicalApplications:
      "Chemical scrubbers, effluent treatment plants (ETP), corrosive exhaust ducting, seawater intake headers.",
  },
];
