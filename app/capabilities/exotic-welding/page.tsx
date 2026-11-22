import { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import CTASection from '@/components/shared/CTASection';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import { getCapabilityBySlug, getRelatedCapabilities } from '@/data/capabilities';
import { Flame, Shield, Layers, Zap } from 'lucide-react';

const capability = getCapabilityBySlug('exotic-welding')!;
const relatedCapabilities = getRelatedCapabilities('exotic-welding');

export const metadata: Metadata = {
  title: `${capability.title} - Titanium, Super Duplex & High-Integrity Welding`,
  description: capability.fullDescription,
};

export default function ExoticWeldingPage() {
  return (
    <>
      <PageHero
        subtitle={capability.title}
        title="Titanium, Super Duplex & High-Integrity Welding Services"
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
            title="Specialist Welding Capabilities"
            description="Access to specialist welding capabilities for titanium, Super Duplex and other exotic materials with qualified welders and clean-room fabrication facilities where required"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capability.services.map((service, index) => (
              <div key={index} className="card">
                <p className="text-text-grey flex items-start">
                  <Flame className="w-5 h-5 text-primary-blue mr-2 flex-shrink-0 mt-0.5" />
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
            title="Why Specialist Welding Matters"
            centered
          />

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-lg text-center">
              <Shield className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="font-bold text-primary-navy mb-3">Material Sensitivity</h3>
              <p className="text-text-grey text-sm">
                Exotic materials like titanium and Super Duplex require controlled environments, qualified welders, and specific welding procedures to maintain material properties.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg text-center">
              <Layers className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="font-bold text-primary-navy mb-3">Clean-Room Requirements</h3>
              <p className="text-text-grey text-sm">
                High-purity applications and sensitive materials require clean-room fabrication to prevent contamination during welding and assembly operations.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg text-center">
              <Flame className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="font-bold text-primary-navy mb-3">Critical Assemblies</h3>
              <p className="text-text-grey text-sm">
                High-integrity welding for critical assemblies requires documented welder qualifications, procedure specifications, and NDE verification.
              </p>
            </div>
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

      <section className="section-padding bg-light-blue">
        <div className="max-width-container container-padding">
          <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg">
            <h3 className="text-xl font-bold text-primary-navy mb-4">Important Note on Certifications</h3>
            <p className="text-text-grey mb-4">
              DiCE does not invent certifications or welding qualifications. Welder qualifications, WPS/PQR documentation, and compliance requirements are verified on a project-by-project basis at the partner level for the specific work being performed.
            </p>
            <p className="text-text-grey">
              Specialist welding requirements are coordinated with partners who possess appropriate capabilities, qualifications, and facility conditions for the materials and applications involved.
            </p>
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
        title="Need Specialist Welding?"
        description="Submit your material specifications, welding requirements, and quality documentation needs. DiCE will coordinate with qualified specialist welding partners."
        primaryCTA={{ text: 'Post Your Requirement', href: '/post-requirement' }}
        secondaryCTA={{ text: 'Contact Us', href: '/contact' }}
      />
    </>
  );
}
