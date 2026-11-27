import { Metadata } from 'next';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import CTASection from '@/components/shared/CTASection';
import { companyInfo } from '@/data/company';
import type { LucideIcon } from 'lucide-react';
import { Shield, Award, Clock, Users, Lightbulb, FileCheck, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Quality & Safety - Our Commitment to Excellence',
  description: 'DiCE\'s quality and safety principles: zero tolerance for unsafe work, strict quality adherence, on-time delivery, teamwork, and practical innovation.',
};

export default function QualitySafetyPage() {
  const iconMap: Record<string, LucideIcon> = {
    shield: Shield,
    award: Award,
    clock: Clock,
    users: Users,
    lightbulb: Lightbulb,
  };

  return (
    <>
      <PageHero
        subtitle="Quality & Safety"
        title="Our Commitment to Excellence"
        description="Five core principles that guide every requirement, every partner interaction, and every delivery."
      />

      {/* Five Principles */}
      <section className="section-padding bg-white">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="Five Core Principles"
            description="Non-negotiable standards that define how we work"
            centered
          />

          <div className="grid md:grid-cols-5 gap-6">
            {companyInfo.qualityPrinciples.map((principle) => {
              const IconComponent = iconMap[principle.icon] || Shield;
              return (
                <div key={principle.title} className="card text-center hover:shadow-lg transition-shadow">
                  <div className="w-16 h-16 bg-primary-blue rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-primary-navy mb-3">
                    {principle.title}
                  </h3>
                  <p className="text-sm text-text-grey">
                    {principle.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Principles */}
      <section className="section-padding bg-bg-grey">
        <div className="max-width-container container-padding">
          <div className="space-y-12 max-w-5xl mx-auto">
            {/* Safety */}
            <div className="card">
              <div className="flex items-start space-x-6">
                <div className="w-16 h-16 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="w-8 h-8 text-red-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-primary-navy mb-4">1. Safety</h2>
                  <p className="text-text-grey mb-4">
                    <strong>Zero tolerance for unsafe work environments.</strong>
                  </p>
                  <p className="text-text-grey mb-4">
                    Safety is never compromised for schedule or cost. Partner facilities must demonstrate appropriate safety protocols for the work being performed. Site safety, PPE requirements, and hazard management are non-negotiable.
                  </p>
                  <ul className="space-y-2 text-text-grey">
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span>Partner safety capability assessment before project start</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span>Project-specific safety planning where required</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span>Incident reporting and corrective action protocols</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Quality */}
            <div className="card">
              <div className="flex items-start space-x-6">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="w-8 h-8 text-primary-blue" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-primary-navy mb-4">2. Quality</h2>
                  <p className="text-text-grey mb-4">
                    <strong>Strict adherence to agreed inspection, NDE, and documentation standards.</strong>
                  </p>
                  <p className="text-text-grey mb-4">
                    Quality requirements are established upfront based on customer specifications, applicable standards, and regulatory requirements. Inspection, testing, and documentation are planned before execution begins.
                  </p>
                  <ul className="space-y-2 text-text-grey">
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span>Project-specific quality planning</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span>Inspection and NDE coordination</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span>Material traceability and certification</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span>Documentation review and handover</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* On-Time Delivery */}
            <div className="card">
              <div className="flex items-start space-x-6">
                <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-8 h-8 text-green-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-primary-navy mb-4">3. On-Time Delivery</h2>
                  <p className="text-text-grey mb-4">
                    <strong>Focus on agreed delivery commitments.</strong>
                  </p>
                  <p className="text-text-grey mb-4">
                    Delivery schedules are realistic, agreed upfront, and tracked throughout execution. Early identification of potential delays allows for corrective action or customer communication.
                  </p>
                  <ul className="space-y-2 text-text-grey">
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span>Realistic schedule planning with partner input</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span>Progress monitoring and milestone tracking</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span>Proactive communication of any schedule impacts</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Teamwork */}
            <div className="card">
              <div className="flex items-start space-x-6">
                <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-8 h-8 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-primary-navy mb-4">4. Teamwork</h2>
                  <p className="text-text-grey mb-4">
                    <strong>Collaboration between DiCE and specialist partners.</strong>
                  </p>
                  <p className="text-text-grey mb-4">
                    Successful execution requires coordination between DiCE&apos;s engineering interface and partner execution capabilities. Open communication, clear responsibilities, and mutual respect drive project success.
                  </p>
                  <ul className="space-y-2 text-text-grey">
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span>Clear role and responsibility definition</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span>Regular coordination and progress reviews</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span>Issue escalation and resolution protocols</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Practical Innovation */}
            <div className="card">
              <div className="flex items-start space-x-6">
                <div className="w-16 h-16 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="w-8 h-8 text-yellow-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-primary-navy mb-4">5. Practical Innovation</h2>
                  <p className="text-text-grey mb-4">
                    <strong>Solutions that address actual customer requirements.</strong>
                  </p>
                  <p className="text-text-grey mb-4">
                    Innovation is valuable when it solves real problems or improves execution. We focus on practical engineering solutions, process improvements, and value engineering that benefit the project.
                  </p>
                  <ul className="space-y-2 text-text-grey">
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span>Value engineering for cost or schedule benefit</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span>Alternative execution approaches where beneficial</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span>Continuous process improvement</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Process */}
      <section className="section-padding bg-white">
        <div className="max-width-container container-padding">
          <SectionHeading
            title="Quality Management Approach"
            description="Project-specific quality planning and documentation"
            centered
          />

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="card text-center">
              <FileCheck className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="font-bold text-primary-navy mb-3">Quality Planning</h3>
              <p className="text-sm text-text-grey">
                Project-specific quality plan established before execution begins, defining inspection points, acceptance criteria, and documentation requirements.
              </p>
            </div>

            <div className="card text-center">
              <AlertTriangle className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="font-bold text-primary-navy mb-3">Inspection & Testing</h3>
              <p className="text-sm text-text-grey">
                Coordination of agreed inspection activities, NDE requirements, material testing, and acceptance verification according to specifications.
              </p>
            </div>

            <div className="card text-center">
              <CheckCircle2 className="w-12 h-12 text-primary-blue mx-auto mb-4" />
              <h3 className="font-bold text-primary-navy mb-3">Documentation</h3>
              <p className="text-sm text-text-grey">
                Quality documentation package prepared according to customer requirements: certificates, test reports, inspection records, and compliance documentation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Important Note */}
      <section className="section-padding bg-light-blue">
        <div className="max-width-container container-padding">
          <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-sm">
            <h2 className="text-2xl font-bold text-primary-navy mb-4 text-center">
              Important Note on Certifications
            </h2>
            <p className="text-text-grey text-center mb-6">
              DiCE does not claim possession of ISO certifications, industry-specific accreditations, or regulatory approvals beyond what has been explicitly documented and verified.
            </p>
            <p className="text-text-grey text-center">
              Quality management is project-specific and partner-dependent. Certifications, if required, are verified at the partner level for the specific work being performed. We do not misrepresent our quality capabilities or partner credentials.
            </p>
          </div>
        </div>
      </section>

      <CTASection
        title="Quality-Critical Project?"
        description="Discuss your quality requirements, inspection needs, and documentation expectations with DiCE."
        primaryCTA={{ text: 'Post Your Requirement', href: '/post-requirement' }}
        secondaryCTA={{ text: 'Contact Us', href: '/contact' }}
      />
    </>
  );
}
