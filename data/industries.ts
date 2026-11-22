export interface Industry {
  name: string;
  icon: string;
  description: string;
}

export const industries: Industry[] = [
  {
    name: "Oil & Gas",
    icon: "droplet",
    description: "Process equipment, piping systems and specialized fabrication for upstream, midstream and downstream operations."
  },
  {
    name: "Energy",
    icon: "zap",
    description: "Power generation equipment, boiler components and energy infrastructure solutions."
  },
  {
    name: "Nuclear",
    icon: "radiation",
    description: "High-integrity components, clean-room assembly and quality-critical manufacturing."
  },
  {
    name: "Renewable Energy",
    icon: "wind",
    description: "Components and assemblies for solar, wind and emerging renewable energy technologies."
  },
  {
    name: "Food & Beverage",
    icon: "apple",
    description: "Hygienic equipment, stainless steel fabrication and food-grade manufacturing solutions."
  },
  {
    name: "Pharmaceutical",
    icon: "pill",
    description: "Clean-room manufacturing, validated equipment and pharmaceutical-grade materials."
  },
  {
    name: "Chemical",
    icon: "flask-conical",
    description: "Corrosion-resistant equipment, process vessels and specialized material handling."
  },
  {
    name: "Manufacturing",
    icon: "cog",
    description: "General industrial manufacturing, machinery components and production equipment."
  }
];
