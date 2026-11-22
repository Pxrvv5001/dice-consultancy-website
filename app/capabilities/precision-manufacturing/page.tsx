import { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import CTASection from '@/components/shared/CTASection';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import { getCapabilityBySlug, getRelatedCapabilities } from '@/data/capabilities';
import { Cpu, Scissors, Target, Zap } from 'lucide-react';

const capability = getCapabilityBySlug('precision-manufacturing')!;
const relatedCapabilities = getRelatedCapabilities('precision-manufacturing');

export const metadata: Metadata = {
  title: `${capability.title} - CNC Machining & Advanced Cutting Technologies`,
  description: capability.fullDescription,
};

export default function PrecisionManufacturingPage() {
  return (
    <>
      <PageHero
        subtitle={capability.title}
        title="CNC Machining, Multi-Axis Milling & Advanced Cutting Technologies"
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
              <Cpu className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="font-bold text-primary-navy mb-2">CNC Machining</h3>
              <p className="text-sm text-text-grey">
                Precision milling, multi-axis machining, and specialized operations
              </p>
            </div>

            <div className="card text-center">
              <Scissors className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="font-bold text-primary-navy mb-2">Advanced Cutting</h3>
              <p className="text-sm text-text-grey">
                Laser, plasma, waterjet cutting with bevel preparation
              </p>
            </div>

            <div className="card text-center">
              <Target className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="font-bold text-primary-navy mb-2">High-Tolerance</h3>
              <p className="text-sm text-text-grey">
                Components manufactured to precise specifications
              </p>
            </div>
          </div>

          <SectionHeading
            title="Precision Manufacturing Services"
            description="Partner network access for CNC machining and advanced manufacturing processes"
          />

          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold text-primary-navy mb-4 flex items-center">
                <Cpu className="w-6 h-6 text-primary-blue mr-2" />
                CNC Machining
              </h3>
              <ul className="space-y-2 text-text-grey">
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Precision CNC machining</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>CNC milling</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Multi-axis CNC machining</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Specialized machining</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-primary-navy mb-4 flex items-center">
                <Scissors className="w-6 h-6 text-primary-blue mr-2" />
                Advanced Cutting
              </h3>
              <ul className="space-y-2 text-text-grey">
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Laser cutting</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Plasma cutting</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Waterjet cutting</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Heavy-thickness plate cutting</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-primary-navy mb-4 flex items-center">
                <Target className="w-6 h-6 text-primary-blue mr-2" />
                Specialized Services
              </h3>
              <ul className="space-y-2 text-text-grey">
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Pipe cutting</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Pipe bevel preparation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>High-tolerance components</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-bg-grey">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="Process Selection"
            description="Manufacturing process matched to drawing, material, and batch size requirements"
            centered
          />

          <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg">
            <p className="text-text-grey mb-4">
              Manufacturing processes are selected based on:
            </p>
            <ul className="space-y-2 text-text-grey">
              <li className="flex items-start">
                <span className="text-primary-blue mr-2">✓</span>
                <span><strong>Drawing specifications:</strong> Dimensional requirements, tolerances, and surface finish</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-blue mr-2">✓</span>
                <span><strong>Material grade:</strong> Machinability, cutting parameters, and tool selection</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-blue mr-2">✓</span>
                <span><strong>Batch size:</strong> Setup costs vs. production volumes for process optimization</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-blue mr-2">✓</span>
                <span><strong>Complexity:</strong> Part geometry, features, and manufacturing challenges</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {capability.applications && capability.applications.length > 0 && (
        <section className="section-padding bg-white">
          <div className="max-width-container container-padding">
            <SectionHeading
              title="Applications"
              description="Where precision manufacturing delivers value"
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
              description="Complementary services"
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
        title="Need Precision Manufacturing?"
        description="Submit your drawings and specifications. DiCE will coordinate with precision manufacturing partners matched to your requirements."
        primaryCTA={{ text: 'Post Your Requirement', href: '/post-requirement' }}
        secondaryCTA={{ text: 'Contact Us', href: '/contact' }}
      />
    </>
  );
}
