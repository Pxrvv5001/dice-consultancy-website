'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  AirVent,
  Cpu,
  DraftingCompass,
  Factory,
  Flame,
  Grid,
  HardHat,
  Package,
  Recycle,
  Settings,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';

// Keys match the `icon` values in data/capabilities.ts
const iconMap: Record<string, LucideIcon> = {
  'drafting-compass': DraftingCompass,
  factory: Factory,
  settings: Settings,
  cpu: Cpu,
  package: Package,
  recycle: Recycle,
  flame: Flame,
  'hard-hat': HardHat,
  'air-vent': AirVent,
  wrench: Wrench,
  grid: Grid,
};

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  icon?: string;
  backgroundImage?: string;
}

export default function ServiceCard({ title, description, href, icon, backgroundImage }: ServiceCardProps) {
  const [imageError, setImageError] = useState(false);
  
  const hasImage = Boolean(backgroundImage) && !imageError;

  // Look up the icon component
  const IconComponent = icon ? iconMap[icon] ?? null : null;

  return (
    <Link href={href} className="service-card group relative overflow-hidden">
      {/* Background Image with Overlay */}
      {backgroundImage && !imageError && (
        <>
          <div className="absolute inset-0 z-0">
            <Image
              src={backgroundImage}
              alt={`${title} background`}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover opacity-60 group-hover:opacity-75 transition-opacity duration-300"
              onError={() => setImageError(true)}
            />
          </div>
          {/* Light at the top so the photo shows, strong at the bottom where the text sits */}
          <div className="absolute inset-0 z-0 bg-gradient-to-t from-white/95 via-white/70 to-white/30 group-hover:from-white/90 group-hover:via-white/60 group-hover:to-white/20 transition-all duration-300" />
        </>
      )}
      
      {/* Content */}
      <div
        className={`relative z-10 p-6 ${
          hasImage ? '[text-shadow:0_0_6px_rgba(255,255,255,0.95),0_0_14px_rgba(255,255,255,0.85)]' : ''
        }`}
      >
        {IconComponent && (
          <div className="w-12 h-12 bg-light-blue rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-blue transition-colors">
            <IconComponent className="w-6 h-6 text-primary-blue group-hover:text-white transition-colors" />
          </div>
        )}
        <h3 className="text-xl font-bold text-primary-navy mb-3 group-hover:text-primary-blue transition-colors">
          {title}
        </h3>
        <p className={`mb-4 line-clamp-3 ${hasImage ? 'text-deep-navy font-medium' : 'text-text-grey'}`}>
          {description}
        </p>
        <div className="flex items-center text-primary-blue font-semibold group-hover:text-electric-blue transition-colors">
          <span>Learn More</span>
          <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}
