export interface Capability {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  image: string;
  services: string[];
  applications?: string[];
  relatedCapabilities?: string[];
}

export const capabilities: Capability[] = [
  {
    id: "engineering-cad",
    title: "Engineering & CAD",
    slug: "engineering-cad",
    shortDescription: "Comprehensive 2D/3D design, modelling, FEA analysis and manufacturing-ready documentation services.",
    fullDescription: "Transform concepts into detailed engineering designs with our comprehensive CAD services covering 2D drafting, 3D solid modelling, assembly design, FEA analysis, and manufacturing data preparation.",
    icon: "drafting-compass",
    image: "/images/engineering/hero.jpg",
    services: [
      "2D drawing and drafting",
      "Conceptual design",
      "3D solid modelling",
      "Assembly modelling",
      "CAD conversion",
      "Conversion of legacy manufacturing drawings into parametric 3D models",
      "FEA design analysis",
      "Structural review support",
      "Thermal review support",
      "3D process animation",
      "Assembly animation",
      "Jig design",
      "Fixture design",
      "Fabrication drawings",
      "Manufacturing-ready documentation"
    ],
    applications: [
      "Product design and development",
      "Manufacturing process planning",
      "Engineering documentation",
      "Design verification and validation"
    ],
    relatedCapabilities: ["fabrication", "precision-manufacturing"]
  },
  {
    id: "fabrication",
    title: "Fabrication",
    slug: "fabrication",
    shortDescription: "Pressure vessels, heat exchangers, process equipment, piping systems and structural fabrication through specialist partners.",
    fullDescription: "Access to specialist fabrication capabilities for pressure vessels, heat exchangers, process skids, piping systems and structural assemblies with appropriate NDE and quality documentation.",
    icon: "factory",
    image: "/images/fabrication/hero.jpg",
    services: [
      "Pressure vessels",
      "Heat exchangers",
      "Process skids",
      "Custom fabricated assemblies",
      "NDE scope coordination",
      "Engineered pipe spools",
      "Pipe supports",
      "Induction bends",
      "Cold bends",
      "Pre-Engineered Buildings (PEB)",
      "Heavy structural frames",
      "Platforms",
      "Industrial fixtures"
    ],
    applications: [
      "Oil & Gas processing",
      "Chemical plants",
      "Power generation",
      "Industrial infrastructure"
    ],
    relatedCapabilities: ["exotic-welding", "supply-chain"]
  },
  {
    id: "precision-manufacturing",
    title: "Precision Manufacturing",
    slug: "precision-manufacturing",
    shortDescription: "CNC machining, multi-axis milling, laser/plasma/waterjet cutting and high-tolerance component manufacturing.",
    fullDescription: "Connect with precision manufacturing capabilities including CNC machining, advanced cutting technologies and high-tolerance component production matched to your technical requirements.",
    icon: "settings",
    image: "/images/manufacturing/hero.jpg",
    services: [
      "Precision CNC machining",
      "CNC milling",
      "Multi-axis CNC machining",
      "Specialized machining",
      "Laser cutting",
      "Plasma cutting",
      "Waterjet cutting",
      "Heavy-thickness plate cutting",
      "Pipe cutting",
      "Pipe bevel preparation",
      "High-tolerance components"
    ],
    applications: [
      "Aerospace components",
      "Automotive parts",
      "Industrial machinery components",
      "Precision tooling"
    ],
    relatedCapabilities: ["engineering-cad", "capex-machineries"]
  },
  {
    id: "capex-machineries",
    title: "Capex & Machineries",
    slug: "capex-machineries",
    shortDescription: "Industrial machinery sourcing, CNC equipment, automation systems, and processing equipment integration.",
    fullDescription: "Coordinate sourcing of CNC machines, automation systems, processing equipment and industrial machinery from appropriate suppliers with integration support where required.",
    icon: "cpu",
    image: "/images/machinery/hero.jpg",
    services: [
      "CNC-VMCs",
      "Industrial automation",
      "Robotics",
      "Blasting booths",
      "Painting booths",
      "Heat treatment furnaces",
      "Clean rooms",
      "Industrial machinery sourcing",
      "Machinery integration support"
    ],
    applications: [
      "Manufacturing facility setup",
      "Production line automation",
      "Quality control systems",
      "Processing equipment"
    ],
    relatedCapabilities: ["precision-manufacturing", "controlled-environments"]
  },
  {
    id: "supply-chain",
    title: "Supply Chain",
    slug: "supply-chain",
    shortDescription: "Forgings, castings, fasteners, pipe fittings, plates and pipes sourced to project specifications.",
    fullDescription: "Access to industrial supply chain for forgings, castings, fasteners, pipe fittings and raw materials procured according to material grade and project-specific requirements.",
    icon: "package",
    image: "/images/supply-chain/hero.jpg",
    services: [
      "Special forgings",
      "All types of castings",
      "Industrial fasteners",
      "Pipe fittings",
      "Plates",
      "Pipes"
    ],
    applications: [
      "Project procurement",
      "Maintenance, Repair & Operations (MRO)",
      "Capital project supply",
      "Material specification matching"
    ],
    relatedCapabilities: ["fabrication", "surplus-materials"]
  },
  {
    id: "surplus-materials",
    title: "Surplus Materials",
    slug: "surplus-materials",
    shortDescription: "Value recovery from surplus industrial materials, alloys, idle machinery and industrial inventory.",
    fullDescription: "Don't scrap it. Add value to it. Connect surplus industrial materials, alloys, idle machinery and industrial inventory with active buyers and reuse applications.",
    icon: "recycle",
    image: "/images/surplus/hero.jpg",
    services: [
      "Surplus industrial materials",
      "Surplus alloys",
      "Idle machinery",
      "Industrial inventory",
      "Value recovery",
      "Redeployment",
      "Connections with active buyers",
      "Reuse applications"
    ],
    applications: [
      "Asset recovery",
      "Inventory optimization",
      "Equipment redeployment",
      "Material reuse"
    ],
    relatedCapabilities: ["supply-chain", "capex-machineries"]
  },
  {
    id: "exotic-welding",
    title: "Exotic Material Welding",
    slug: "exotic-welding",
    shortDescription: "Titanium, Super Duplex and high-integrity welding through qualified welders in controlled environments.",
    fullDescription: "Access to specialist welding capabilities for titanium, Super Duplex and other exotic materials with qualified welders and clean-room fabrication facilities where required.",
    icon: "flame",
    image: "/images/welding/hero.jpg",
    services: [
      "Titanium welding",
      "Super Duplex welding",
      "High-integrity welding",
      "Critical assemblies",
      "Clean-room fabrication",
      "Qualified clean-room welders",
      "Skilled shop welders"
    ],
    applications: [
      "Aerospace components",
      "Nuclear applications",
      "High-purity systems",
      "Corrosion-resistant assemblies"
    ],
    relatedCapabilities: ["fabrication", "controlled-environments"]
  },
  {
    id: "skilled-manpower",
    title: "Skilled Manpower",
    slug: "skilled-manpower",
    shortDescription: "Qualified welders, fitters, CAD designers, NDE personnel and multi-trade technicians for project deployment.",
    fullDescription: "Access to qualified welders, pipe fitters, structural fitters, CAD designers, NDE personnel and multi-trade technicians for domestic and overseas project deployment.",
    icon: "hard-hat",
    image: "/images/manpower/hero.jpg",
    services: [
      "Qualified welders",
      "Pipe fitters",
      "Structural fitters",
      "CAD designers",
      "NDE personnel",
      "Multi-trade technicians",
      "Skilled trade support",
      "Domestic project deployment",
      "Overseas project deployment"
    ],
    applications: [
      "Site construction",
      "Shutdown & turnaround projects",
      "Installation works",
      "Engineering support"
    ],
    relatedCapabilities: ["fabrication", "exotic-welding"]
  },
  {
    id: "controlled-environments",
    title: "Controlled Environments",
    slug: "controlled-environments",
    shortDescription: "Temporary clean-room structures, temperature-controlled environments and critical assembly facilities.",
    fullDescription: "Coordinate planning and partner-led execution of temporary clean-room structures, temperature-controlled environments and critical mechanical assembly facilities.",
    icon: "air-vent",
    image: "/images/cleanroom/hero.jpg",
    services: [
      "Temporary clean-room structures",
      "Temperature-controlled environments",
      "Planning",
      "Partner-led site execution",
      "Heating installations",
      "Cooling installations",
      "Critical mechanical assembly"
    ],
    applications: [
      "Sensitive equipment assembly",
      "Clean manufacturing",
      "Pharmaceutical applications",
      "Precision assembly"
    ],
    relatedCapabilities: ["exotic-welding", "capex-machineries"]
  },
  {
    id: "technical-support",
    title: "Technical Support",
    slug: "technical-support",
    shortDescription: "CCTV systems, fire & safety equipment, IT hardware and instrumentation support services.",
    fullDescription: "Access to technical support capabilities across security systems, fire & safety equipment, IT infrastructure and instrumentation consultancy.",
    icon: "wrench",
    image: "/images/technical/hero.jpg",
    services: [
      "CCTV camera systems",
      "Industrial surveillance",
      "Access control integration",
      "ELV security networks",
      "Fire alarms",
      "Fire detection",
      "Fire suppression",
      "Public address systems",
      "Gas detection",
      "Enterprise IT hardware",
      "Software support",
      "Instrumentation",
      "Process control consultancy"
    ],
    applications: [
      "Industrial security",
      "Safety systems",
      "IT infrastructure",
      "Process automation"
    ],
    relatedCapabilities: ["capex-machineries"]
  },
  {
    id: "other-categories",
    title: "Other Categories",
    slug: "other-categories",
    shortDescription: "Moulds, surface treatment, packaging, software and product development services.",
    fullDescription: "Additional capabilities including tooling and moulds, surface finishing, industrial packaging, engineering software and product development support.",
    icon: "grid",
    image: "/images/other/hero.jpg",
    services: [
      "Tooling design",
      "Precision mould manufacturing",
      "Partner sourcing",
      "Industrial blasting",
      "Protective coatings",
      "Painting",
      "Plating",
      "Specialized surface finishing",
      "Export-grade industrial packaging",
      "Crating",
      "Preservation",
      "Protective transit solutions",
      "Engineering software",
      "Enterprise software",
      "Workflow software",
      "Concept-to-prototype engineering",
      "Vendor matching",
      "Testing",
      "Commercialization support"
    ],
    applications: [
      "Manufacturing tooling",
      "Corrosion protection",
      "Export logistics",
      "Product commercialization"
    ],
    relatedCapabilities: ["engineering-cad", "precision-manufacturing"]
  }
];

export const getCapabilityBySlug = (slug: string): Capability | undefined => {
  return capabilities.find(cap => cap.slug === slug);
};

export const getRelatedCapabilities = (currentSlug: string, limit: number = 3): Capability[] => {
  const current = getCapabilityBySlug(currentSlug);
  if (!current?.relatedCapabilities) return [];
  
  return current.relatedCapabilities
    .map(slug => getCapabilityBySlug(slug))
    .filter((cap): cap is Capability => cap !== undefined)
    .slice(0, limit);
};
