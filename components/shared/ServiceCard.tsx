import Link from 'next/link';
import { ArrowRight, LucideIcon } from 'lucide-react';
import * as Icons from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  icon?: string;
}

export default function ServiceCard({ title, description, href, icon }: ServiceCardProps) {
  // Dynamically get the icon component
  const IconComponent = icon ? (Icons[icon as keyof typeof Icons] as LucideIcon) : null;

  return (
    <Link href={href} className="service-card group">
      <div className="p-6">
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
