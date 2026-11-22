import { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import CTASection from '@/components/shared/CTASection';
import { Users, Building2, Network, Shield, TrendingUp, Handshake } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Partner Ecosystem - Network-Based Business Model',
  description: 'DiCE operates as an engineering-led coordination hub, connecting customers with specialist partner capabilities rather than claiming ownership of all facilities.',
};

export default function PartnerEcosystemPage() {
  return (
    <>
      <PageHero
        subtitle="Partner Ecosystem"
        title="One Interface. A Network of Capabilities."
        description="DiCE operates as a technical and commercial coordination hub between end customers and specialist execution partners across India and Europe."
      />

      {/* Business Model Explanation */}
      <section className="section-padding bg-white">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="The DiCE Coordination Model"
            description="We don't claim to own every capability. We coordinate access to them."
            centered
          />

          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-primary-navy to-deep-navy text-white rounded-2xl p-8 md:p-12 mb-12">
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div>
                  <Users className="w-12 h-12 mx-auto mb-4 text-electric-blue" />
                  <h3 className="text-xl font-bold mb-2">Customer</h3>
                  <p className="text-gray-300">Single point of contact for all requirements</p>
                </div>
                
                <div>
                  <Network className="w-12 h-12 mx-auto mb-4 text-electric-blue" />
                  <h3 className="text-xl font-bold mb-2">DiCE Hub</h3>
                  <p className="text-gray-300">Engineering-led coordination and quality management</p>
                </div>

                <div>
                  <Building2 className="w-12 h-12 mx-auto mb-4 text-electric-blue" />
                  <h3 className="text-xl font-bold mb-2">Partners</h3>
                  <p className="text-gray-300">Specialist capabilities matched to requirements</p>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-white/20">
                <p className="text-center text-lg">
                  <strong>Key Distinction:</strong> DiCE coordinates customer requirements with appropriate specialist partners rather than claiming that every manufacturing facility or capability is directly owned by DiCE.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Partner Network Model */}
      <section className="section-padding bg-bg-grey">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="Why a Partner Network?"
            description="Flexibility, specialization, and value creation for everyone"
            centered
          />

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="card">
              <Shield className="w-12 h-12 text-primary-blue mb-4" />
              <h3 className="text-xl font-bold text-primary-navy mb-3">For Customers</h3>
              <ul className="space-y-2 text-text-grey">
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">✓</span>
                  <span>Access to specialist capabilities beyond any single organization</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">✓</span>
                  <span>Requirement-specific execution rather than one-size-fits-all</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">✓</span>
                  <span>Competitive pricing through partner flexibility</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">✓</span>
                  <span>Single coordination interface for multiple capabilities</span>
                </li>
              </ul>
            </div>

            <div className="card">
              <TrendingUp className="w-12 h-12 text-primary-blue mb-4" />
              <h3 className="text-xl font-bold text-primary-navy mb-3">For Partners</h3>
              <ul className="space-y-2 text-text-grey">
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">✓</span>
                  <span>Access to opportunities matched to their capabilities</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">✓</span>
                  <span>Engineering-interpreted requirements before commercial discussion</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">✓</span>
                  <span>Fair commercial relationships without excessive intermediaries</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">✓</span>
                  <span>Long-term collaboration opportunities</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Capability Domains */}
      <section className="section-padding bg-white">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="Partner Capability Domains"
            description="Specialist capabilities coordinated through the DiCE network"
            centered
          />

          <div className="grid md:grid-cols-3 gap-6">
            {/* Engineering */}
            <div className="card hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-bold text-primary-navy mb-3">Engineering & Design</h3>
              <ul className="space-y-1 text-sm text-text-grey">
                <li>• 2D/3D CAD services</li>
                <li>• FEA analysis</li>
                <li>• Manufacturing documentation</li>
                <li>• Jig & fixture design</li>
              </ul>
            </div>

            {/* Fabrication */}
            <div className="card hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-bold text-primary-navy mb-3">Fabrication</h3>
              <ul className="space-y-1 text-sm text-text-grey">
                <li>• Pressure vessels</li>
                <li>• Heat exchangers</li>
                <li>• Piping systems</li>
                <li>• Structural assemblies</li>
              </ul>
            </div>

            {/* Manufacturing */}
            <div className="card hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-bold text-primary-navy mb-3">Precision Manufacturing</h3>
              <ul className="space-y-1 text-sm text-text-grey">
                <li>• CNC machining</li>
                <li>• Laser/plasma cutting</li>
                <li>• High-tolerance components</li>
                <li>• Pipe preparation</li>
              </ul>
            </div>

            {/* Welding */}
            <div className="card hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-bold text-primary-navy mb-3">Specialist Welding</h3>
              <ul className="space-y-1 text-sm text-text-grey">
                <li>• Titanium welding</li>
                <li>• Super Duplex welding</li>
                <li>• Clean-room fabrication</li>
                <li>• High-integrity assemblies</li>
              </ul>
            </div>

            {/* Supply Chain */}
            <div className="card hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-bold text-primary-navy mb-3">Supply Chain</h3>
              <ul className="space-y-1 text-sm text-text-grey">
                <li>• Forgings & castings</li>
                <li>• Fasteners & fittings</li>
                <li>• Plates & pipes</li>
                <li>• Material procurement</li>
              </ul>
            </div>

            {/* Machinery */}
            <div className="card hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-bold text-primary-navy mb-3">Machinery & Equipment</h3>
              <ul className="space-y-1 text-sm text-text-grey">
                <li>• CNC equipment</li>
                <li>• Automation systems</li>
                <li>• Processing equipment</li>
                <li>• Clean room systems</li>
              </ul>
            </div>

            {/* Manpower */}
            <div className="card hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-bold text-primary-navy mb-3">Skilled Manpower</h3>
              <ul className="space-y-1 text-sm text-text-grey">
                <li>• Qualified welders</li>
                <li>• Fitters & technicians</li>
                <li>• CAD designers</li>
                <li>• NDE personnel</li>
              </ul>
            </div>

            {/* Technical Support */}
            <div className="card hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-bold text-primary-navy mb-3">Technical Support</h3>
              <ul className="space-y-1 text-sm text-text-grey">
                <li>• CCTV & security</li>
                <li>• Fire & safety</li>
                <li>• IT & instrumentation</li>
                <li>• Process control</li>
              </ul>
            </div>

            {/* Other */}
            <div className="card hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-bold text-primary-navy mb-3">Specialized Services</h3>
              <ul className="space-y-1 text-sm text-text-grey">
                <li>• Moulds & tooling</li>
                <li>• Surface treatment</li>
                <li>• Industrial packaging</li>
                <li>• Product development</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Selection Process */}
      <section className="section-padding bg-light-blue">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="How Partners Are Selected"
            description="Requirement-specific matching based on capability, capacity, and compliance"
            centered
          />

          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="w-12 h-12 bg-primary-blue text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="font-bold text-primary-navy mb-2">Technical Match</h3>
              <p className="text-sm text-text-grey">
                Capability alignment with requirement specifications
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg text-center">
              <div className="w-12 h-12 bg-primary-blue text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="font-bold text-primary-navy mb-2">Capacity Check</h3>
              <p className="text-sm text-text-grey">
                Availability and delivery timeline assessment
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg text-center">
              <div className="w-12 h-12 bg-primary-blue text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="font-bold text-primary-navy mb-2">Quality Review</h3>
              <p className="text-sm text-text-grey">
                Quality planning and documentation requirements
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg text-center">
              <div className="w-12 h-12 bg-primary-blue text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="font-bold text-primary-navy mb-2">Commercial Fit</h3>
              <p className="text-sm text-text-grey">
                Pricing, terms, and value alignment
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency & Collaboration */}
      <section className="section-padding bg-white">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="Transparent Collaboration"
            centered
          />

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex items-start space-x-4">
                <Handshake className="w-10 h-10 text-primary-blue flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-primary-navy mb-2">No Hidden Intermediaries</h3>
                  <p className="text-text-grey">
                    DiCE's role is clear: engineering coordination and quality management. Partner relationships are transparent, not obscured.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Shield className="w-10 h-10 text-primary-blue flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-primary-navy mb-2">Fair Commercial Value</h3>
                  <p className="text-text-grey">
                    Partners receive fair compensation. Customers receive competitive pricing. DiCE earns through coordination value, not excessive markups.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Network className="w-10 h-10 text-primary-blue flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-primary-navy mb-2">Long-Term Relationships</h3>
                  <p className="text-text-grey">
                    Sustainable partnerships built on mutual benefit, not transactional exploitation of information asymmetry.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Building2 className="w-10 h-10 text-primary-blue flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-primary-navy mb-2">Capability Growth</h3>
                  <p className="text-text-grey">
                    Partners grow their capabilities. Customers access expanding options. The network becomes more valuable over time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Geographic Scope */}
      <section className="section-padding bg-bg-grey">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="Geographic Partner Network"
            centered
          />

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="card">
              <h3 className="text-2xl font-bold text-primary-navy mb-4">India</h3>
              <p className="text-text-grey mb-4">
                Primary base for engineering coordination, requirement interpretation, and partner network access across manufacturing, fabrication, and specialist processes.
              </p>
              <ul className="space-y-2 text-sm text-text-grey">
                <li>• Engineering & CAD services</li>
                <li>• Fabrication partners</li>
                <li>• Precision manufacturing</li>
                <li>• Supply chain coordination</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-2xl font-bold text-primary-navy mb-4">Europe</h3>
              <p className="text-text-grey mb-4">
                Collaboration with European vendors for specific requirements, site installation support, and skilled manpower deployment where applicable.
              </p>
              <ul className="space-y-2 text-sm text-text-grey">
                <li>• European vendor collaboration</li>
                <li>• Site installation support</li>
                <li>• Specialized equipment</li>
                <li>• Technical coordination</li>
              </ul>
            </div>
          </div>

          <p className="text-center text-text-grey mt-8 max-w-3xl mx-auto">
            Note: Geographic scope is project-specific. DiCE coordinates capabilities where they exist rather than claiming unrestricted global operations.
          </p>
        </div>
      </section>

      <CTASection
        title="Interested in Partnership?"
        description="Whether you're a customer seeking capabilities or a specialist partner looking for opportunities, we'd like to hear from you."
        primaryCTA={{ text: 'Post Your Requirement', href: '/post-requirement' }}
        secondaryCTA={{ text: 'Contact Us', href: '/contact' }}
      />
    </>
  );
}
