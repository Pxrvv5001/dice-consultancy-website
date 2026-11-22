import { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import CTASection from '@/components/shared/CTASection';
import { companyInfo } from '@/data/company';
import { Target, Eye, Heart, Users, Building2, Globe2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us - Engineering Coordination & Partner Network',
  description: 'Learn about DiCE Consultancy\'s mission to connect opportunities, unlock value, and create a world where business growth is accessible to everyone through our partner network model.',
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        subtitle="About DiCE Consultancy"
        title="Connecting Opportunities. Unlocking Value."
        description="We believe that business opportunities should not be limited by the size of a company or hidden behind layers of intermediaries."
      />

      {/* Philosophy Section */}
      <section className="section-padding bg-white">
        <div className="max-width-container container-padding">
          <div className="max-w-4xl mx-auto">
            <SectionHeading
              title="Our Business Philosophy"
              centered
            />
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-text-grey leading-relaxed whitespace-pre-line text-center">
                {companyInfo.philosophy}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Purpose */}
      <section className="section-padding bg-bg-grey">
        <div className="max-width-container container-padding">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Vision */}
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-blue rounded-full flex items-center justify-center mx-auto mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-primary-navy mb-4">Vision</h2>
              <p className="text-text-grey leading-relaxed">
                {companyInfo.vision}
              </p>
            </div>

            {/* Mission */}
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-blue rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-primary-navy mb-4">Mission</h2>
              <p className="text-text-grey leading-relaxed">
                {companyInfo.mission}
              </p>
            </div>

            {/* Purpose */}
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-blue rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-primary-navy mb-4">Purpose</h2>
              <p className="text-text-grey leading-relaxed">
                {companyInfo.purpose}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why DiCE Exists */}
      <section className="section-padding bg-white">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="Why DiCE Exists"
            description="Addressing real challenges in the industrial supply chain"
            centered
          />
          
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="card">
              <h3 className="text-2xl font-bold text-primary-navy mb-4">The Challenge</h3>
              <ul className="space-y-3 text-text-grey">
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Small and medium vendors struggle to access larger opportunities</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>End customers face difficulties finding capable suppliers</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Multiple intermediaries add cost without adding value</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">•</span>
                  <span>Technical requirements often get lost in commercial discussions</span>
                </li>
              </ul>
            </div>

            <div className="card bg-light-blue">
              <h3 className="text-2xl font-bold text-primary-navy mb-4">The DiCE Solution</h3>
              <ul className="space-y-3 text-text-grey">
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">✓</span>
                  <span>One coordinated interface for customers</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">✓</span>
                  <span>Direct access for capable vendors</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">✓</span>
                  <span>Engineering-led requirement interpretation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-2">✓</span>
                  <span>Transparent partner collaboration model</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Partner-Led Business Model */}
      <section className="section-padding bg-gradient-to-br from-primary-navy to-deep-navy text-white">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="Partner-Led Business Model"
            description="DiCE operates as an engineering-led coordination hub, connecting customers with specialist partner capabilities rather than claiming ownership of all manufacturing facilities."
            centered
          />
          
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20">
              <Users className="w-12 h-12 text-electric-blue mb-4" />
              <h3 className="text-xl font-bold mb-3">Customer Interface</h3>
              <p className="text-gray-300">
                Single point of contact for requirement submission, technical coordination, and project management.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20">
              <Building2 className="w-12 h-12 text-electric-blue mb-4" />
              <h3 className="text-xl font-bold mb-3">Partner Network</h3>
              <p className="text-gray-300">
                Access to specialist fabrication, manufacturing, welding, and engineering capabilities matched to specific requirements.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20">
              <Globe2 className="w-12 h-12 text-electric-blue mb-4" />
              <h3 className="text-xl font-bold mb-3">Coordinated Execution</h3>
              <p className="text-gray-300">
                Engineering oversight, quality planning, documentation management, and delivery coordination.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link href="/partner-ecosystem" className="btn-primary bg-white text-primary-navy hover:bg-gray-100">
              Learn More About Our Partner Ecosystem
            </Link>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="section-padding bg-white">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="Creating Value for Everyone"
            description="Our partner network model benefits all stakeholders in the industrial supply chain"
            centered
          />
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {Object.entries(companyInfo.valuePropositions).map(([key, value]) => (
              <div key={key} className="card hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-primary-blue mb-3">
                  {value.title}
                </h3>
                <p className="text-text-grey">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready to Work Together?"
        description="Let's discuss your engineering and industrial requirements. DiCE connects you with the right capabilities."
        primaryCTA={{ text: 'Post Your Requirement', href: '/post-requirement' }}
        secondaryCTA={{ text: 'Contact Us', href: '/contact' }}
      />
    </>
  );
}
