import type { Metadata } from 'next';
import CapabilityTemplate from '@/components/shared/CapabilityTemplate';
import { getCapabilityBySlug } from '@/data/capabilities';

const capability = getCapabilityBySlug('technical-support')!;

export const metadata: Metadata = {
  title: `${capability.title} - Security, Fire & Safety, IT and Instrumentation`,
  description: capability.fullDescription,
};

export default function TechnicalSupportPage() {
  return (
    <CapabilityTemplate
      slug="technical-support"
      heroTitle="Security, Fire & Safety, IT and Instrumentation Support"
      servicesIntro="Access to partner capabilities across security systems, fire and safety equipment, IT infrastructure and instrumentation."
      ctaTitle="Need Technical Support?"
      ctaDescription="Tell us about your site, systems and scope. DiCE will coordinate with partners who can support the requirement."
    />
  );
}
