import { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import CTASection from '@/components/shared/CTASection';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import { getCapabilityBySlug, getRelatedCapabilities } from '@/data/capabilities';
import { FileText, Cpu, Layers, Zap } from 'lucide-react';

const capability = getCapabilityBySlug('engineering-cad')!;
const relatedCapabilities = getRelatedCapabilities('engineering-cad');

export const metadata: Metadata = {
  title: `${capability.title} - Comprehensive CAD & Engineering Services`,
  description: capability.fullDescription,
};

export default function EngineeringCADPage() {
  return (
    <>
      <PageHero
        subtitle={capability.title}
        title="Comprehensive 2D/3D Design, Modelling & Engineering Documentation"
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

          {/* Service Overview */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="card text-center">
              <FileText className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="font-bold text-primary-navy mb-2">Design & Modelling</h3>
              <p className="text-sm text-text-grey">
                2D drafting, 3D solid modelling, and parametric design services
              </p>
            </div>

            <div className="card text-center">
              <Cpu className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="font-bold text-primary-navy mb-2">Analysis & Simulation</h3>
              <p className="text-sm text-text-grey">
                FEA analysis, structural and thermal review support
              </p>
            </div>

            <div className="card text-center">
              <Layers className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="font-bold text-primary-navy mb-2">Manufacturing Data</h3>
              <p className="text-sm text-text-grey">
                Jig design, fixture design, and manufacturing-ready documentation
              </p>
            </div>
          </div>

          {/* Detailed Services */}
          <SectionHeading
            title="Complete Engineering & CAD Services"
            description="From concept to manufacturing-ready documentation"
          />

          <div className="grid md:grid-cols-3 gap-8">
            {/* Design & Modelling */}
            <div>
              <h3 className="text-xl font-bold text-primary-navy mb-4 flex items-center">
                <FileText className="w-6 h-6 text-primary-blue mr-2" />
                Design & Modelling
              </h3>
              <ul className="space-y-2 text-text-grey">
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>2D drawing and drafting</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Conceptual design</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>3D solid modelling</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Assembly modelling</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>CAD conversion</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Legacy drawing conversion to parametric 3D models</span>
                </li>
              </ul>
            </div>

            {/* Analysis & Visualization */}
            <div>
              <h3 className="text-xl font-bold text-primary-navy mb-4 flex items-center">
                <Cpu className="w-6 h-6 text-primary-blue mr-2" />
                Analysis & Visualization
              </h3>
              <ul className="space-y-2 text-text-grey">
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>FEA design analysis</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Structural review support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Thermal review support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>3D process animation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Assembly animation</span>
                </li>
              </ul>
            </div>

            {/* Manufacturing Data */}
            <div>
              <h3 className="text-xl font-bold text-primary-navy mb-4 flex items-center">
                <Layers className="w-6 h-6 text-primary-blue mr-2" />
                Manufacturing Data
              </h3>
              <ul className="space-y-2 text-text-grey">
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Jig design</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Fixture design</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Fabrication drawings</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Manufacturing-ready documentation</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Software Expertise */}
      <section className="section-padding bg-bg-grey">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="Software Expertise"
            description="Industry-standard CAD and engineering software"
            centered
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {['AutoCAD', 'Siemens NX', 'Autodesk Inventor', 'SolidWorks'].map(software => (
              <div key={software} className="bg-white p-6 rounded-lg text-center">
                <p className="font-semibold text-primary-navy">{software}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="section-padding bg-white">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="Engineering Workflow"
            description="From input to release-ready documentation"
            centered
          />

          <div className="grid md:grid-cols-5 gap-6 max-w-5xl mx-auto">
            {[
              { step: '1', title: 'Input', desc: 'Capture requirements, sketches, or legacy drawings' },
              { step: '2', title: 'Interpret', desc: 'Technical clarification and design intent review' },
              { step: '3', title: 'Model', desc: '3D parametric modelling and design development' },
              { step: '4', title: 'Validate', desc: 'Analysis, review, and design verification' },
              { step: '5', title: 'Release', desc: 'Manufacturing documentation and data handover' }
            ].map(phase => (
              <div key={phase.step} className="text-center">
                <div className="w-16 h-16 bg-primary-blue text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {phase.step}
                </div>
                <h3 className="font-bold text-primary-navy mb-2">{phase.title}</h3>
                <p className="text-sm text-text-grey">{phase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      {capability.applications && capability.applications.length > 0 && (
        <section className="section-padding bg-light-blue">
          <div className="max-width-container container-padding">
            <SectionHeading
              title="Applications"
              description="Where engineering & CAD services add value"
              centered
            />

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {capability.applications.map(application => (
                <div key={application} className="bg-white p-6 rounded-lg flex items-start space-x-3">
                  <Zap className="w-6 h-6 text-primary-blue flex-shrink-0 mt-1" />
                  <p className="text-text-grey">{application}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Capabilities */}
      {relatedCapabilities.length > 0 && (
        <section className="section-padding bg-white">
          <div className="max-width-container container-padding">
            <SectionHeading
              title="Related Capabilities"
              description="Complementary services you might need"
              centered
            />

            <div className="grid md:grid-cols-3 gap-8">
              {relatedCapabilities.map(related => (
                <Link
                  key={related.id}
                  href={`/capabilities/${related.slug}`}
                  className="card hover:shadow-lg transition-shadow"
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
        title="Need Engineering & CAD Services?"
        description="Submit your requirement details and let DiCE connect you with the right engineering capabilities."
        primaryCTA={{ text: 'Post Your Requirement', href: '/post-requirement' }}
        secondaryCTA={{ text: 'Contact Us', href: '/contact' }}
      />
    </>
  );
}
