import { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import CTASection from '@/components/shared/CTASection';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import { getCapabilityBySlug, getRelatedCapabilities } from '@/data/capabilities';
import { Users, Wrench, Globe, Zap } from 'lucide-react';

const capability = getCapabilityBySlug('skilled-manpower')!;
const relatedCapabilities = getRelatedCapabilities('skilled-manpower');

export const metadata: Metadata = {
  title: `${capability.title} - Qualified Welders, Fitters & Technical Personnel`,
  description: capability.fullDescription,
};

export default function SkilledManpowerPage() {
  return (
    <>
      <PageHero
        subtitle={capability.title}
        title="Qualified Welders, Fitters, CAD Designers & Multi-Trade Technicians"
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

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="card text-center">
              <Users className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="font-bold text-primary-navy mb-2">Skilled Trades</h3>
              <p className="text-sm text-text-grey">
                Welders, fitters, technicians with verified qualifications
              </p>
            </div>

            <div className="card text-center">
              <Wrench className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="font-bold text-primary-navy mb-2">Engineering Support</h3>
              <p className="text-sm text-text-grey">
                CAD designers, NDE personnel, technical specialists
              </p>
            </div>

            <div className="card text-center">
              <Globe className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="font-bold text-primary-navy mb-2">Deployment</h3>
              <p className="text-sm text-text-grey">
                Domestic and overseas project deployment
              </p>
            </div>
          </div>

          <SectionHeading
            title="Skilled Manpower Categories"
            description="Access to qualified welders, pipe fitters, structural fitters, CAD designers, NDE personnel and multi-trade technicians"
          />

          <div className="grid md:grid-cols-2 gap-8">
            <div className="card">
              <h3 className="text-xl font-bold text-primary-navy mb-4">Trade Skills</h3>
              <ul className="space-y-2 text-text-grey">
                {capability.services.slice(0, 4).map((service, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-primary-blue mr-2">•</span>
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h3 className="text-xl font-bold text-primary-navy mb-4">Deployment Scope</h3>
              <ul className="space-y-2 text-text-grey">
                {capability.services.slice(4).map((service, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-primary-blue mr-2">•</span>
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-bg-grey">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="Qualification & Compliance"
            centered
          />

          <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg">
            <p className="text-text-grey mb-4">
              Qualifications and compliance documentation are agreed project-by-project based on:
            </p>
            <ul className="space-y-2 text-text-grey">
              <li className="flex items-start">
                <span className="text-primary-blue mr-2">✓</span>
                <span><strong>Project requirements:</strong> Welder qualifications, trade certifications, safety training</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-blue mr-2">✓</span>
                <span><strong>Location-specific:</strong> Work permits, visa requirements, site access credentials</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-blue mr-2">✓</span>
                <span><strong>Client standards:</strong> Client-specific qualification or onboarding requirements</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-blue mr-2">✓</span>
                <span><strong>Regulatory:</strong> Local labor law compliance, safety regulations</span>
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
        title="Need Skilled Manpower?"
        description="Submit your project details, trade requirements, and deployment location. DiCE will coordinate access to qualified skilled personnel."
        primaryCTA={{ text: 'Post Your Requirement', href: '/post-requirement' }}
        secondaryCTA={{ text: 'Contact Us', href: '/contact' }}
      />
    </>
  );
}
