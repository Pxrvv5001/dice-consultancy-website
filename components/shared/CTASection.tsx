import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface CTASectionProps {
  title: string;
  description: string;
  primaryCTA?: {
    text: string;
    href: string;
  };
  secondaryCTA?: {
    text: string;
    href: string;
  };
  background?: string;
}

export default function CTASection({
  title,
  description,
  primaryCTA = { text: 'Post Your Requirement', href: '/post-requirement' },
  secondaryCTA,
  background = 'bg-light-blue'
}: CTASectionProps) {
  const isDark = background.includes('navy');

  return (
    <section className={`${background} section-padding`}>
      <div className="max-width-container container-padding">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-6 ${isDark ? 'text-white' : 'text-primary-navy'}`}>
            {title}
          </h2>
          <p className={`text-xl mb-8 leading-relaxed ${isDark ? 'text-gray-300' : 'text-text-grey'}`}>
            {description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {primaryCTA && (
              <Link
                href={primaryCTA.href}
                className="btn-primary inline-flex items-center justify-center space-x-2"
              >
                <span>{primaryCTA.text}</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            )}
            {secondaryCTA && (
              <Link
                href={secondaryCTA.href}
                className="btn-secondary inline-flex items-center justify-center"
              >
                {secondaryCTA.text}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
