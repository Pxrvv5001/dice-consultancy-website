import { Metadata } from 'next';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import ServiceCard from '@/components/shared/ServiceCard';
import CTASection from '@/components/shared/CTASection';
import { capabilities } from '@/data/capabilities';
import Breadcrumbs from '@/components/shared/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Capabilities - Engineering & Industrial Solutions',
  description: 'Comprehensive engineering and industrial capabilities across 11 service categories. From CAD engineering to exotic welding, precision manufacturing to skilled manpower deployment.',
};

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        subtitle="Our Capabilities"
        title="Comprehensive Engineering & Industrial Solutions"
        description="Access to specialist capabilities across 11 service categories, coordinated through DiCE's engineering-led partner network model."
      />

      <section className="section-padding bg-white">
        <div className="max-width-container container-padding">
          <Breadcrumbs
            items={[
              { label: 'Capabilities', href: '/capabilities' }
            ]}
          />

          <SectionHeading
            title="All Service Categories"
            description="DiCE connects your requirements with specialist partner capabilities across engineering, fabrication, manufacturing, and technical support domains."
            centered
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities.map((capability) => (
              <ServiceCard
                key={capability.id}
                title={capability.title}
                description={capability.shortDescription}
                href={`/capabilities/${capability.slug}`}
                icon={capability.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Overview */}
      <section className="section-padding bg-bg-grey">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="Capability Domains"
            description="Our service categories span the complete industrial value chain"
            centered
          />

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Engineering & Design */}
            <div className="card">
              <h3 className="text-xl font-bold text-primary-navy mb-4">Engineering & Design</h3>
              <ul className="space-y-2 text-text-grey">
                <li>• Engineering & CAD</li>
                <li>• Product Development</li>
                <li>• Technical Documentation</li>
              </ul>
            </div>

            {/* Manufacturing & Fabrication */}
            <div className="card">
              <h3 className="text-xl font-bold text-primary-navy mb-4">Manufacturing & Fabrication</h3>
              <ul className="space-y-2 text-text-grey">
                <li>• Fabrication</li>
                <li>• Precision Manufacturing</li>
                <li>• Exotic Material Welding</li>
              </ul>
            </div>

            {/* Machinery & Equipment */}
            <div className="card">
              <h3 className="text-xl font-bold text-primary-navy mb-4">Machinery & Equipment</h3>
              <ul className="space-y-2 text-text-grey">
                <li>• Capex & Machineries</li>
                <li>• Controlled Environments</li>
                <li>• Technical Support</li>
              </ul>
            </div>

            {/* Supply Chain & Resources */}
            <div className="card">
              <h3 className="text-xl font-bold text-primary-navy mb-4">Supply Chain & Resources</h3>
              <ul className="space-y-2 text-text-grey">
                <li>• Supply Chain</li>
                <li>• Surplus Materials</li>
                <li>• Skilled Manpower</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-white">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="How DiCE Connects You"
            description="Engineering-led coordination from requirement to delivery"
            centered
          />

          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-blue text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="font-bold text-primary-navy mb-2">Submit Requirement</h3>
              <p className="text-sm text-text-grey">
                Tell us your technical needs, specifications, and delivery requirements
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-blue text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="font-bold text-primary-navy mb-2">Engineering Review</h3>
              <p className="text-sm text-text-grey">
                Technical clarification, feasibility assessment, and execution planning
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-blue text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="font-bold text-primary-navy mb-2">Partner Match</h3>
              <p className="text-sm text-text-grey">
                Connect with appropriate specialist capabilities from our partner network
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-blue text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="font-bold text-primary-navy mb-2">Coordinated Delivery</h3>
              <p className="text-sm text-text-grey">
                Quality verification, documentation, and close-out against requirements
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="section-padding bg-light-blue">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="Industries We Serve"
            centered
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {['Oil & Gas', 'Energy', 'Nuclear', 'Renewable Energy', 'Food & Beverage', 'Pharmaceutical', 'Chemical', 'Manufacturing'].map(industry => (
              <div key={industry} className="bg-white p-4 rounded-lg text-center">
                <p className="font-semibold text-primary-navy">{industry}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Have a Specific Requirement?"
        description="Submit your project details and let DiCE connect you with the right capabilities."
        primaryCTA={{ text: 'Post Your Requirement', href: '/post-requirement' }}
        secondaryCTA={{ text: 'Contact Us', href: '/contact' }}
      />
    </>
  );
}
