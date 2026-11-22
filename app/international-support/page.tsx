import { Metadata } from 'next';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import CTASection from '@/components/shared/CTASection';
import { Globe2, MapPin, Users, Package, Wrench, FileText } from 'lucide-react';

export const metadata: Metadata = {
  title: 'International Support - India-Europe Collaboration',
  description: 'DiCE coordinates engineering and industrial capabilities across India and Europe, providing technical coordination and partner network access for international projects.',
};

export default function InternationalSupportPage() {
  return (
    <>
      <PageHero
        subtitle="International Support"
        title="Connecting Capabilities Across Borders"
        description="India-Europe collaboration model for engineering coordination, manufacturing execution, and technical support."
      />

      {/* Collaboration Model */}
      <section className="section-padding bg-white">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="India-Europe Collaboration Model"
            description="Coordinated capabilities across geographies for requirement-specific execution"
            centered
          />

          <div className="grid md:grid-cols-3 gap-8">
            {/* India */}
            <div className="card bg-light-blue">
              <MapPin className="w-12 h-12 text-primary-blue mb-4" />
              <h3 className="text-2xl font-bold text-primary-navy mb-4">India</h3>
              <p className="text-text-grey mb-4">
                Primary hub for engineering coordination, requirement interpretation, and access to manufacturing and fabrication partner network.
              </p>
              <ul className="space-y-2 text-sm text-text-grey">
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Engineering & CAD services</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Requirement interpretation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Partner sourcing coordination</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Manufacturing & fabrication</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Quality documentation</span>
                </li>
              </ul>
            </div>

            {/* Coordination */}
            <div className="card bg-gradient-to-br from-primary-navy to-deep-navy text-white">
              <Globe2 className="w-12 h-12 text-electric-blue mb-4" />
              <h3 className="text-2xl font-bold mb-4">Coordination</h3>
              <p className="text-gray-300 mb-4">
                DiCE acts as the engineering and commercial interface between customers and execution partners across geographies.
              </p>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-start">
                  <span className="text-electric-blue mr-2">•</span>
                  <span>Technical requirement alignment</span>
                </li>
                <li className="flex items-start">
                  <span className="text-electric-blue mr-2">•</span>
                  <span>Partner capability matching</span>
                </li>
                <li className="flex items-start">
                  <span className="text-electric-blue mr-2">•</span>
                  <span>Cross-border logistics</span>
                </li>
                <li className="flex items-start">
                  <span className="text-electric-blue mr-2">•</span>
                  <span>Quality & documentation management</span>
                </li>
                <li className="flex items-start">
                  <span className="text-electric-blue mr-2">•</span>
                  <span>Communication coordination</span>
                </li>
              </ul>
            </div>

            {/* Europe */}
            <div className="card bg-light-blue">
              <MapPin className="w-12 h-12 text-primary-blue mb-4" />
              <h3 className="text-2xl font-bold text-primary-navy mb-4">Europe</h3>
              <p className="text-text-grey mb-4">
                Collaboration with European vendors, site installation support, and skilled manpower deployment where applicable.
              </p>
              <ul className="space-y-2 text-sm text-text-grey">
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>European vendor collaboration</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Site installation support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Skilled manpower deployment</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Specialized equipment sourcing</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Technical coordination</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 p-6 bg-bg-grey rounded-lg max-w-3xl mx-auto">
            <p className="text-center text-text-grey">
              <strong>Important Note:</strong> Geographic scope is project-specific and requirement-driven. DiCE coordinates capabilities where they exist rather than claiming unrestricted international operations or physical offices in multiple countries.
            </p>
          </div>
        </div>
      </section>

      {/* International Capabilities */}
      <section className="section-padding bg-bg-grey">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="Cross-Border Capabilities"
            description="Engineering, manufacturing, and technical coordination across geographies"
            centered
          />

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="card">
              <Users className="w-10 h-10 text-primary-blue mb-4" />
              <h3 className="text-xl font-bold text-primary-navy mb-3">Engineering Services</h3>
              <p className="text-text-grey mb-4">
                CAD services, technical documentation, and engineering support coordinated from India with delivery to international projects.
              </p>
              <ul className="space-y-1 text-sm text-text-grey">
                <li>• 2D/3D engineering drawings</li>
                <li>• FEA analysis and simulation</li>
                <li>• Manufacturing documentation</li>
                <li>• Technical support</li>
              </ul>
            </div>

            <div className="card">
              <Package className="w-10 h-10 text-primary-blue mb-4" />
              <h3 className="text-xl font-bold text-primary-navy mb-3">Manufacturing & Fabrication</h3>
              <p className="text-text-grey mb-4">
                Access to fabrication and manufacturing capabilities in India with appropriate quality documentation for international delivery.
              </p>
              <ul className="space-y-1 text-sm text-text-grey">
                <li>• Pressure vessels and heat exchangers</li>
                <li>• Precision-machined components</li>
                <li>• Piping systems and assemblies</li>
                <li>• Export-grade packaging</li>
              </ul>
            </div>

            <div className="card">
              <Wrench className="w-10 h-10 text-primary-blue mb-4" />
              <h3 className="text-xl font-bold text-primary-navy mb-3">Site Installation Support</h3>
              <p className="text-text-grey mb-4">
                Coordination of skilled manpower for site installation, commissioning, and technical support in Europe where applicable.
              </p>
              <ul className="space-y-1 text-sm text-text-grey">
                <li>• Qualified welders and fitters</li>
                <li>• Installation supervision</li>
                <li>• Commissioning support</li>
                <li>• Technical troubleshooting</li>
              </ul>
            </div>

            <div className="card">
              <FileText className="w-10 h-10 text-primary-blue mb-4" />
              <h3 className="text-xl font-bold text-primary-navy mb-3">Documentation & Compliance</h3>
              <p className="text-text-grey mb-4">
                Quality documentation, compliance certificates, and technical dossiers prepared for international project requirements.
              </p>
              <ul className="space-y-1 text-sm text-text-grey">
                <li>• Material certificates</li>
                <li>• Inspection reports</li>
                <li>• NDT documentation</li>
                <li>• Compliance certificates</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-white">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="International Project Coordination"
            description="From requirement to delivery across borders"
            centered
          />

          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-start space-x-4 p-6 bg-bg-grey rounded-lg">
              <div className="w-10 h-10 bg-primary-blue text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="font-bold text-primary-navy mb-2">Requirement Capture</h3>
                <p className="text-text-grey">
                  Customer submits technical requirements, project specifications, delivery location, and compliance requirements.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-6 bg-bg-grey rounded-lg">
              <div className="w-10 h-10 bg-primary-blue text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="font-bold text-primary-navy mb-2">Technical Clarification</h3>
                <p className="text-text-grey">
                  Engineering review of specifications, standards alignment, documentation requirements, and feasibility assessment.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-6 bg-bg-grey rounded-lg">
              <div className="w-10 h-10 bg-primary-blue text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="font-bold text-primary-navy mb-2">Partner Coordination</h3>
                <p className="text-text-grey">
                  Match requirement with appropriate manufacturing, fabrication, or service partners in India or Europe based on capability fit.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-6 bg-bg-grey rounded-lg">
              <div className="w-10 h-10 bg-primary-blue text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                4
              </div>
              <div>
                <h3 className="font-bold text-primary-navy mb-2">Execution & Quality Management</h3>
                <p className="text-text-grey">
                  Manufacturing or service execution with quality monitoring, inspection coordination, and documentation management.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-6 bg-bg-grey rounded-lg">
              <div className="w-10 h-10 bg-primary-blue text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                5
              </div>
              <div>
                <h3 className="font-bold text-primary-navy mb-2">Logistics & Delivery</h3>
                <p className="text-text-grey">
                  Export packaging, shipping coordination, customs documentation, and delivery to international destination.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-6 bg-bg-grey rounded-lg">
              <div className="w-10 h-10 bg-primary-blue text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                6
              </div>
              <div>
                <h3 className="font-bold text-primary-navy mb-2">Site Support (if required)</h3>
                <p className="text-text-grey">
                  Installation support, commissioning assistance, or technical services coordinated at customer location.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Considerations */}
      <section className="section-padding bg-light-blue">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="International Project Considerations"
            centered
          />

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-lg">
              <h3 className="font-bold text-primary-navy mb-3">Standards & Compliance</h3>
              <p className="text-text-grey">
                Project-specific alignment with applicable standards (ASME, EN, ISO, etc.), regulatory requirements, and customer-specified compliance needs.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <h3 className="font-bold text-primary-navy mb-3">Documentation</h3>
              <p className="text-text-grey">
                Quality plans, material certificates, inspection reports, and compliance documentation prepared according to destination country requirements.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <h3 className="font-bold text-primary-navy mb-3">Logistics</h3>
              <p className="text-text-grey">
                Export packaging, shipping, customs clearance, and delivery logistics coordinated with appropriate freight forwarders and customs agents.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <h3 className="font-bold text-primary-navy mb-3">Timeline Planning</h3>
              <p className="text-text-grey">
                Manufacturing lead times, shipping durations, customs clearance, and site-readiness coordinated for on-time project delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Have an International Project Requirement?"
        description="Submit your requirements and let DiCE coordinate the engineering, manufacturing, and delivery across borders."
        primaryCTA={{ text: 'Post Your Requirement', href: '/post-requirement' }}
        secondaryCTA={{ text: 'Contact Us', href: '/contact' }}
      />
    </>
  );
}
