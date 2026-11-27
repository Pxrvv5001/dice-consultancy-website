import { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import CTASection from '@/components/shared/CTASection';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import { getCapabilityBySlug, getRelatedCapabilities } from '@/data/capabilities';
import { Recycle, TrendingUp, Package, Zap } from 'lucide-react';

const capability = getCapabilityBySlug('surplus-materials')!;
const relatedCapabilities = getRelatedCapabilities('surplus-materials');

export const metadata: Metadata = {
  title: `${capability.title} - Industrial Asset Recovery & Value Realization`,
  description: capability.fullDescription,
};

export default function SurplusMaterialsPage() {
  return (
    <>
      <PageHero
        subtitle={capability.title}
        title="Don't Scrap It. Add Value to It."
        description="Value recovery from surplus industrial materials, alloys, idle machinery and industrial inventory through redeployment and buyer connections."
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
            <div className="card text-center bg-light-blue">
              <Recycle className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="font-bold text-primary-navy mb-2">Value Recovery</h3>
              <p className="text-sm text-text-grey">
                Recover value from surplus materials and idle assets
              </p>
            </div>

            <div className="card text-center bg-light-blue">
              <TrendingUp className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="font-bold text-primary-navy mb-2">Redeployment</h3>
              <p className="text-sm text-text-grey">
                Find new applications and projects for existing inventory
              </p>
            </div>

            <div className="card text-center bg-light-blue">
              <Package className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="font-bold text-primary-navy mb-2">Buyer Connections</h3>
              <p className="text-sm text-text-grey">
                Connect surplus materials with active buyers
              </p>
            </div>
          </div>

          <SectionHeading
            title="Surplus Materials Services"
            description="DiCE connects surplus industrial materials, alloys, idle machinery and industrial inventory with active buyers and reuse applications"
          />

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="card">
              <h3 className="text-xl font-bold text-primary-navy mb-4">What We Handle</h3>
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
              <h3 className="text-xl font-bold text-primary-navy mb-4">How We Add Value</h3>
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
            title="Why Not Scrap?"
            centered
          />

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-lg">
              <h3 className="font-bold text-primary-navy mb-3">Better Value</h3>
              <p className="text-text-grey text-sm">
                Surplus materials and idle machinery often have residual value far exceeding scrap prices when connected with the right buyer or application.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <h3 className="font-bold text-primary-navy mb-3">Environmental</h3>
              <p className="text-text-grey text-sm">
                Reuse and redeployment reduce industrial waste and support circular economy principles without compromising commercial value.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <h3 className="font-bold text-primary-navy mb-3">Opportunity</h3>
              <p className="text-text-grey text-sm">
                One company&apos;s surplus is another&apos;s requirement. DiCE connects these opportunities rather than defaulting to scrap or disposal.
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
        title="Have Surplus Materials or Idle Equipment?"
        description="Tell us what you have. DiCE will explore value recovery options and buyer connections for your surplus industrial assets."
        primaryCTA={{ text: 'Contact Us', href: '/contact' }}
        background="bg-gradient-to-r from-primary-navy to-deep-navy text-white"
      />
    </>
  );
}
