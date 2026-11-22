export interface NavItem {
  label: string;
  href: string;
  submenu?: NavItem[];
}

export const mainNavigation: NavItem[] = [
  {
    label: "Home",
    href: "/"
  },
  {
    label: "About Us",
    href: "/about"
  },
  {
    label: "Capabilities",
    href: "/capabilities",
    submenu: [
      {
        label: "Engineering & CAD",
        href: "/capabilities/engineering-cad"
      },
      {
        label: "Fabrication",
        href: "/capabilities/fabrication"
      },
      {
        label: "Precision Manufacturing",
        href: "/capabilities/precision-manufacturing"
      },
      {
        label: "Capex & Machineries",
        href: "/capabilities/capex-machineries"
      },
      {
        label: "Supply Chain",
        href: "/capabilities/supply-chain"
      },
      {
        label: "Surplus Materials",
        href: "/capabilities/surplus-materials"
      },
      {
        label: "Exotic Material Welding",
        href: "/capabilities/exotic-welding"
      },
      {
        label: "Skilled Manpower",
        href: "/capabilities/skilled-manpower"
      },
      {
        label: "Controlled Environments",
        href: "/capabilities/controlled-environments"
      },
      {
        label: "Technical Support",
        href: "/capabilities/technical-support"
      },
      {
        label: "Other Categories",
        href: "/capabilities/other-categories"
      }
    ]
  },
  {
    label: "Partner Ecosystem",
    href: "/partner-ecosystem"
  },
  {
    label: "International Support",
    href: "/international-support"
  },
  {
    label: "Quality & Safety",
    href: "/quality-safety"
  },
  {
    label: "Contact Us",
    href: "/contact"
  }
];

export const footerNavigation = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Partner Ecosystem", href: "/partner-ecosystem" },
    { label: "International Support", href: "/international-support" },
    { label: "Quality & Safety", href: "/quality-safety" },
  ],
  capabilities: [
    { label: "Engineering & CAD", href: "/capabilities/engineering-cad" },
    { label: "Fabrication", href: "/capabilities/fabrication" },
    { label: "Precision Manufacturing", href: "/capabilities/precision-manufacturing" },
    { label: "Capex & Machineries", href: "/capabilities/capex-machineries" },
    { label: "Supply Chain", href: "/capabilities/supply-chain" },
    { label: "Surplus Materials", href: "/capabilities/surplus-materials" },
  ],
  moreCapabilities: [
    { label: "Exotic Material Welding", href: "/capabilities/exotic-welding" },
    { label: "Skilled Manpower", href: "/capabilities/skilled-manpower" },
    { label: "Controlled Environments", href: "/capabilities/controlled-environments" },
    { label: "Technical Support", href: "/capabilities/technical-support" },
    { label: "Other Categories", href: "/capabilities/other-categories" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
  ]
};
