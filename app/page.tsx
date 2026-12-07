import Link from 'next/link';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { capabilities } from '@/data/capabilities';
import { companyInfo } from '@/data/company';
import { industries } from '@/data/industries';
import ServiceCard from '@/components/shared/ServiceCard';
import CTASection from '@/components/shared/CTASection';
import SectionHeading from '@/components/shared/SectionHeading';

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-primary-navy via-deep-navy to-primary-navy text-white pt-20">
        <div className="max-width-container container-padding py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                YOU NAME IT.
                <br />
                <span className="text-electric-blue">WE CONNECT IT.</span>
              </h1>
              <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-200 mb-6">
                Your Requirement. Our Engineering. The Right Partner.
              </p>
              <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
                DiCE Consultancy connects end customers with capable industrial vendors, specialist engineering partners and reliable execution resources through one coordinated interface.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/post-requirement"
                  className="bg-primary-blue text-white font-semibold px-8 py-4 rounded-md hover:bg-electric-blue transition-all inline-flex items-center justify-center space-x-2"
                >
                  <span>Post Your Requirement</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/capabilities"
                  className="bg-transparent border-2 border-white text-white font-semibold px-8 py-4 rounded-md hover:bg-white hover:text-primary-navy transition-all inline-flex items-center justify-center"
                >
                  Explore Our Capabilities
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
                <h3 className="text-2xl font-bold mb-6">Quick Connect</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-electric-blue flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">One Customer Interface</p>
                      <p className="text-sm text-gray-300">Simplified communication and coordination</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-electric-blue flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Specialist Partner Access</p>
                      <p className="text-sm text-gray-300">Connect with verified capabilities</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-electric-blue flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Engineering-Led Coordination</p>
                      <p className="text-sm text-gray-300">Technical expertise drives execution</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-electric-blue flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Requirement-Specific Execution</p>
                      <p className="text-sm text-gray-300">Tailored solutions for your needs</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About DiCE Section */}
      <section className="section-padding bg-white">
        <div className="max-width-container container-padding">
          <SectionHeading
            subtitle="About DiCE"
            title="Connecting Opportunities. Unlocking Value."
            centered
          />
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none text-text-grey">
              <p className="text-center whitespace-pre-line leading-relaxed">
                {companyInfo.philosophy}
              </p>
            </div>
            <div className="mt-12 text-center">
              <Link href="/about" className="btn-text text-lg inline-block py-3">
                Learn More About Us →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="section-padding bg-bg-grey">
        <div className="max-width-container container-padding">
          <SectionHeading
            subtitle="Our Philosophy"
            title="Creating Value for Everyone"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(companyInfo.valuePropositions).map(([key, value]) => (
              <div key={key} className="card text-center">
                <h3 className="text-xl font-bold text-primary-navy mb-3">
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

      {/* Industries Section */}
      <section className="section-padding bg-white">
        <div className="max-width-container container-padding">
          <SectionHeading
            subtitle="Industries We Connect"
            title="Serving Diverse Industrial Sectors"
            centered
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {industries.map((industry) => (
              <div key={industry.name} className="card min-w-0 text-center hover:border-primary-blue transition-colors">
                <h3 className="text-xl font-semibold text-primary-navy mb-2 break-words">
                  {industry.name}
                </h3>
                <p className="text-sm text-text-grey">
                  {industry.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Overview */}
      <section className="section-padding bg-bg-grey">
        <div className="max-width-container container-padding">
          <SectionHeading
            subtitle="Our Capabilities"
            title="Comprehensive Engineering & Industrial Solutions"
            description="Access to specialist capabilities across 11 service categories, coordinated through one interface."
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
                backgroundImage={`/images/capabilities/${capability.slug}/background.jpg`}
              />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/capabilities" className="btn-primary">
              View All Capabilities
            </Link>
          </div>
        </div>
      </section>

      {/* How DiCE Works */}
      <section className="section-padding bg-white">
        <div className="max-width-container container-padding">
          <SectionHeading
            subtitle="Our Process"
            title="How DiCE Works"
            description="A systematic approach to connecting your requirements with the right capabilities."
            centered
          />
          <div className="grid md:grid-cols-5 gap-8">
            {companyInfo.process.map((step, index) => (
              <div key={step.step} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-primary-blue text-white rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                    {step.step}
                  </div>
                  <h3 className="font-bold text-primary-navy mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-text-grey">
                    {step.description}
                  </p>
                </div>
                {index < companyInfo.process.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-border-grey" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Principles */}
      <section className="section-padding bg-light-blue">
        <div className="max-width-container container-padding">
          <SectionHeading
            subtitle="Quality & Safety"
            title="Our Commitment to Excellence"
            centered
          />
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {companyInfo.qualityPrinciples.map((principle) => (
              <div key={principle.title} className="bg-white rounded-lg p-6 text-center">
                <h3 className="font-bold text-primary-navy mb-2">
                  {principle.title}
                </h3>
                <p className="text-sm text-text-grey">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/quality-safety" className="btn-secondary">
              Learn More About Quality & Safety
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTASection
        title="Your Requirement Matters to Us"
        description="Tell us what you are looking for. Let DiCE connect your requirement with the right people, products and capabilities."
        background="bg-gradient-to-r from-primary-navy to-deep-navy text-white"
      />
    </>
  );
}
