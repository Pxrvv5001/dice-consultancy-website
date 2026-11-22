import { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import CTASection from '@/components/shared/CTASection';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import { getCapabilityBySlug, getRelatedCapabilities } from '@/data/capabilities';
import { Package, Box, Zap } from 'lucide-react';

const capability = getCapabilityBySlug('supply-chain')!;
const relatedCapabilities = getRelatedCapabilities('supply-chain');

export const metadata: Metadata = {
  title: `${capability.title} - Industrial Procurement & Material Sourcing`,
  description: capability.fullDescription,
};

export default function SupplyChainPage() {
  return (
    <>
      <PageHero
        subtitle={capability.title}
        title="Forgings, Castings, Fasteners & Industrial Material Procurement"
        description={capability.fullDescription}
      />

      <section className="section-padding bg-white">
        <div className="max-width-container container-padding">
          <Breadcrumbs
            items={[
              { label: 'Capabilities', href: '/capabilities' },
              { label: capability.title, href: `/capabilities/${capability.slug}` }
            ]}
          />

          <SectionHeading
            title="Supply Chain Capabilities"
            description="Industrial supply chain for forgings, castings, fasteners, pipe fittings and raw materials procured according to material grade and project requirements"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capability.services.map((service, index) => (
              <div key={index} className="card">
                <p className="text-text-grey flex items-start">
                  <Package className="w-5 h-5 text-primary-blue mr-2 flex-shrink-0 mt-0.5" />
                  <span>{service}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-bg-grey">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="Procurement Approach"
            centered
          />
          <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg">
            <p className="text-text-grey mb-4">
              Procurement is project-specific and based on material specifications including:
            </p>
            <ul className="space-y-2 text-text-grey">
              <li className="flex items-start">
                <span className="text-primary-blue mr-2">✓</span>
                <span>Material grade and specifications</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-blue mr-2">✓</span>
                <span>Quantity requirements</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-blue mr-2">✓</span>
                <span>Quality documentation needs</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-blue mr-2">✓</span>
                <span>Delivery timeline and location</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {capability.applications && (
        <section className="section-padding bg-white">
          <div className="max-width-container container-padding">
            <SectionHeading title="Applications" centered />
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {capability.applications.map(application => (
                <div key={application} className="card flex items-start space-x-3">
                  <Zap className="w-6 h-6 text-primary-blue flex-shrink-0 mt-1" />
                  <p className="text-text-grey">{application}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {relatedCapabilities.length > 0 && (
        <section className="section-padding bg-light-blue">
          <div className="max-width-container container-padding">
            <SectionHeading title="Related Capabilities" centered />
            <div className="grid md:grid-cols-3 gap-8">
              {relatedCapabilities.map(related => (
                <Link key={related.id} href={`/capabilities/${related.slug}`} className="card hover:shadow-lg transition-shadow bg-white">
                  <h3 className="text-xl font-bold text-primary-navy mb-3">{related.title}</h3>
                  <p className="text-text-grey mb-4">{related.shortDescription}</p>
                  <span className="text-primary-blue font-semibold">Learn More →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        title="Need Industrial Materials?"
        description="Submit your material specifications and quantity requirements. DiCE will coordinate procurement from appropriate suppliers."
        primaryCTA={{ text: 'Post Your Requirement', href: '/post-requirement' }}
        secondaryCTA={{ text: 'Contact Us', href: '/contact' }}
      />
    </>
  );
}
