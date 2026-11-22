import { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import CTASection from '@/components/shared/CTASection';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import { getCapabilityBySlug, getRelatedCapabilities } from '@/data/capabilities';
import { Container, Layers, Building, Zap } from 'lucide-react';

const capability = getCapabilityBySlug('fabrication')!;
const relatedCapabilities = getRelatedCapabilities('fabrication');

export const metadata: Metadata = {
  title: `${capability.title} - Pressure Vessels, Heat Exchangers & Structural Fabrication`,
  description: capability.fullDescription,
};

export default function FabricationPage() {
  return (
    <>
      <PageHero
        subtitle={capability.title}
        title="Pressure Vessels, Heat Exchangers & Heavy Structural Fabrication"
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
              <Container className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="font-bold text-primary-navy mb-2">Process Equipment</h3>
              <p className="text-sm text-text-grey">
                Pressure vessels, heat exchangers, and process skids with NDE scope
              </p>
            </div>

            <div className="card text-center">
              <Layers className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="font-bold text-primary-navy mb-2">Piping & Bends</h3>
              <p className="text-sm text-text-grey">
                Engineered pipe spools, supports, induction and cold bends
              </p>
            </div>

            <div className="card text-center">
              <Building className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="font-bold text-primary-navy mb-2">Structural & PEB</h3>
              <p className="text-sm text-text-grey">
                Pre-engineered buildings, heavy frames, platforms, and fixtures
              </p>
            </div>
          </div>

          <SectionHeading
            title="Fabrication Capabilities"
            description="Partner-coordinated fabrication services across process equipment, piping, and structural domains"
          />

          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold text-primary-navy mb-4 flex items-center">
                <Container className="w-6 h-6 text-primary-blue mr-2" />
                Process Equipment
              </h3>
              <ul className="space-y-2 text-text-grey">
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Pressure vessels</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Heat exchangers</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Process skids</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Custom fabricated assemblies</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>NDE scope coordination</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-primary-navy mb-4 flex items-center">
                <Layers className="w-6 h-6 text-primary-blue mr-2" />
                Piping & Bends
              </h3>
              <ul className="space-y-2 text-text-grey">
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Engineered pipe spools</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Pipe supports</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Induction bends</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Cold bends</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-primary-navy mb-4 flex items-center">
                <Building className="w-6 h-6 text-primary-blue mr-2" />
                Structural & PEB
              </h3>
              <ul className="space-y-2 text-text-grey">
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Pre-Engineered Buildings (PEB)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Heavy structural frames</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Platforms</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Industrial fixtures</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-bg-grey">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="Partner Network & Vendor Associations"
            description="Coordinated access to specialist fabrication capabilities"
            centered
          />

          <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg">
            <p className="text-text-grey mb-4">
              DiCE coordinates fabrication requirements with specialist partners across India. Vendor associations mentioned in our capability catalogue include established organizations such as Larsen & Toubro Ltd., ISGEC Heavy Engineering, and Godrej Process Equipments.
            </p>
            <p className="text-text-grey">
              <strong>Important Note:</strong> These associations are project-specific and vendor-contextual as documented in our catalogue. DiCE does not claim ownership of these organizations or imply endorsement. Partner selection is based on requirement-specific capability matching.
            </p>
          </div>
        </div>
      </section>

      {capability.applications && capability.applications.length > 0 && (
        <section className="section-padding bg-white">
          <div className="max-width-container container-padding">
            <SectionHeading
              title="Applications"
              description="Industries and projects where fabrication services are essential"
              centered
            />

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
            <SectionHeading
              title="Related Capabilities"
              description="Complementary services for complete project execution"
              centered
            />

            <div className="grid md:grid-cols-3 gap-8">
              {relatedCapabilities.map(related => (
                <Link
                  key={related.id}
                  href={`/capabilities/${related.slug}`}
                  className="card hover:shadow-lg transition-shadow bg-white"
                >
                  <h3 className="text-xl font-bold text-primary-navy mb-3">
                    {related.title}
                  </h3>
                  <p className="text-text-grey mb-4">
                    {related.shortDescription}
                  </p>
                  <span className="text-primary-blue font-semibold">
                    Learn More →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        title="Need Fabrication Services?"
        description="Submit your fabrication requirements with drawings and specifications. DiCE will coordinate with appropriate fabrication partners."
        primaryCTA={{ text: 'Post Your Requirement', href: '/post-requirement' }}
        secondaryCTA={{ text: 'Contact Us', href: '/contact' }}
      />
    </>
  );
}
