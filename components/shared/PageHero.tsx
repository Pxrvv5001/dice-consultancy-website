'use client';

import Image from 'next/image';
import { useState } from 'react';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  background?: string;
  backgroundImage?: string;
}

export default function PageHero({
  title,
  subtitle,
  description,
  background = 'bg-gradient-to-br from-primary-navy to-deep-navy',
  backgroundImage
}: PageHeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section className={`${background} text-white pt-32 pb-20 relative overflow-hidden`}>
      {/* Background Image with Overlay */}
      {backgroundImage && !imageError && (
        <>
          <div className="absolute inset-0 z-0">
            <Image
              src={backgroundImage}
              alt={`${title} background`}
              fill
              className="object-cover opacity-30"
              priority
              onError={() => setImageError(true)}
            />
          </div>
          <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary-navy/90 to-deep-navy/85" />
        </>
      )}
      
      {/* Content */}
      <div className="max-width-container container-padding relative z-10">
        <div className="max-w-4xl">
          {subtitle && (
            <p className="text-electric-blue font-semibold mb-4 uppercase tracking-wide text-sm">
              {subtitle}
            </p>
          )}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            {title}
          </h1>
          {description && (
            <p className="text-xl text-gray-300 leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
