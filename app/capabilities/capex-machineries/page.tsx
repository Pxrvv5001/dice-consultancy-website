import { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import CTASection from '@/components/shared/CTASection';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import { getCapabilityBySlug, getRelatedCapabilities } from '@/data/capabilities';
import { Settings, Cpu, ThermometerSun, Zap } from 'lucide-react';

const capability = getCapabilityBySlug('capex-machineries')!;
const relatedCapabilities = getRelatedCapabilities('capex-machineries');

export const metadata: Metadata = {
  title: `${capability.title} - Industrial Machinery Sourcing & Integration`,
  description: capability.fullDescription,
};

export default function CapexMachineriesPage() {
  return (
    <>
      <PageHero
        subtitle={capability.title}
        title="Industrial Machinery Sourcing, Automation Systems & Processing Equipment"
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
            title="Machinery & Equipment Capabilities"
            description="Coordinate sourcing of CNC machines, automation systems, processing equipment and industrial machinery from appropriate suppliers"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capability.services.map((service, index) => (
              <div key={index} className="card">
                <p className="text-text-grey flex items-start">
                  <Settings className="w-5 h-5 text-primary-blue mr-2 flex-shrink-0 mt-0.5" />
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
            title="Application Areas"
            centered
          />
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {capability.applications?.map(application => (
              <div key={application} className="card bg-white flex items-start space-x-3">
                <Zap className="w-6 h-6 text-primary-blue flex-shrink-0 mt-1" />
                <p className="text-text-grey">{application}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {relatedCapabilities.length > 0 && (
        <section className="section-padding bg-white">
          <div className="max-width-container container-padding">
            <SectionHeading title="Related Capabilities" centered />
            <div className="grid md:grid-cols-3 gap-8">
              {relatedCapabilities.map(related => (
                <Link key={related.id} href={`/capabilities/${related.slug}`} className="card hover:shadow-lg transition-shadow">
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
        title="Need Industrial Machinery?"
        description="Submit your machinery requirements and specifications. DiCE will coordinate with appropriate equipment suppliers."
        primaryCTA={{ text: 'Post Your Requirement', href: '/post-requirement' }}
        secondaryCTA={{ text: 'Contact Us', href: '/contact' }}
      />
    </>
  );
}
