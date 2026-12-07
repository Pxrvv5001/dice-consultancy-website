'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, LucideIcon } from 'lucide-react';
import * as Icons from 'lucide-react';
import { useState } from 'react';

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  icon?: string;
  backgroundImage?: string;
}

export default function ServiceCard({ title, description, href, icon, backgroundImage }: ServiceCardProps) {
  const [imageError, setImageError] = useState(false);
  
  // Dynamically get the icon component
  const IconComponent = icon ? (Icons[icon as keyof typeof Icons] as LucideIcon) : null;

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
              className="object-cover opacity-40 group-hover:opacity-50 transition-opacity duration-300"
              onError={() => setImageError(true)}
            />
          </div>
          <div className="absolute inset-0 z-0 bg-gradient-to-br from-white/80 to-white/70 group-hover:from-white/75 group-hover:to-white/65 transition-all duration-300" />
        </>
      )}
      
      {/* Content */}
      <div className="relative z-10 p-6">
        {IconComponent && (
          <div className="w-12 h-12 bg-light-blue rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-blue transition-colors">
            <IconComponent className="w-6 h-6 text-primary-blue group-hover:text-white transition-colors" />
          </div>
        )}
        <h3 className="text-xl font-bold text-primary-navy mb-3 group-hover:text-primary-blue transition-colors">
          {title}
        </h3>
        <p className="text-text-grey mb-4 line-clamp-3">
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
