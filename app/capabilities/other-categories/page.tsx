import { Metadata } from 'next';
import Image from 'next/image';
import { 
  Package, 
  Truck, 
  CheckCircle, 
  Globe, 
  Shield, 
  Zap,
  Check,
  ChevronRight,
  FileText,
  Settings,
  Users,
  Wrench
} from 'lucide-react';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import CTASection from '@/components/shared/CTASection';
import { capabilities } from '@/data/capabilities';

export const metadata: Metadata = {
  title: 'Additional Industrial Services | DiCE Consultancy',
  description: 'Comprehensive industrial solutions including project management, quality assurance, logistics coordination, installation services, and specialized engineering consultancy.',
  keywords: 'project management, quality assurance, logistics coordination, installation services, industrial consultancy, turnkey projects, QA/QC services',
};

const capability = capabilities.find(c => c.id === 'other-categories')!;

const additionalServices = [
  {
    icon: FileText,
    title: 'Project Management',
    description: 'End-to-end project management services covering planning, execution, monitoring, and delivery for complex industrial projects.',
    capabilities: [
      'Project planning and scheduling',
      'Resource allocation and optimization',
      'Budget management and cost control',
      'Risk assessment and mitigation',
      'Stakeholder communication',
      'Progress reporting and documentation',
      'Quality and timeline compliance',
      'Post-project evaluation'
    ]
  },
  {
    icon: CheckCircle,
    title: 'Quality Assurance & QC',
    description: 'Comprehensive quality management services ensuring compliance with international standards and customer specifications.',
    capabilities: [
      'ISO 9001 implementation support',
      'Quality management system development',
      'Inspection and testing protocols',
      'Non-conformance management',
      'Supplier quality audits',
      'Statistical process control',
      'Quality documentation and traceability',
      'Continuous improvement programs'
    ]
  },
  {
    icon: Truck,
    title: 'Logistics & Supply Chain',
    description: 'Integrated logistics solutions including freight forwarding, customs clearance, warehousing, and last-mile delivery.',
    capabilities: [
      'International freight coordination',
      'Customs clearance and documentation',
      'Warehousing and inventory management',
      'Packaging and crating services',
      'Transportation management',
      'Import/export compliance',
      'Supply chain optimization',
      'Delivery tracking and reporting'
    ]
  },
  {
    icon: Wrench,
    title: 'Installation & Commissioning',
    description: 'Professional installation, commissioning, and startup services for industrial equipment and complete production lines.',
    capabilities: [
      'Equipment installation and alignment',
      'Electrical and mechanical integration',
      'System commissioning and testing',
      'Performance validation',
      'Safety system verification',
      'Operator training and handover',
      'Documentation and manuals',
      'Warranty activation support'
    ]
  },
  {
    icon: Settings,
    title: 'Engineering Consultancy',
    description: 'Specialized engineering consultancy covering process optimization, energy efficiency, and technical feasibility studies.',
    capabilities: [
      'Process engineering and optimization',
      'Energy efficiency assessments',
      'Technical feasibility studies',
      'Plant layout and design review',
      'Equipment selection support',
      'Regulatory compliance consulting',
      'Technology transfer assistance',
      'Vendor evaluation and selection'
    ]
  },
  {
    icon: Shield,
    title: 'Safety & Compliance',
    description: 'Industrial safety consulting, risk assessments, and regulatory compliance support for manufacturing facilities.',
    capabilities: [
      'Safety audits and assessments',
      'HAZOP and HAZID studies',
      'Compliance gap analysis',
      'Safety management system development',
      'Emergency response planning',
      'Industrial hygiene monitoring',
      'Safety training programs',
      'Incident investigation support'
    ]
  }
];

const turnkeyProjects = [
  {
    name: 'Greenfield Projects',
    description: 'Complete new facility setup from site selection to production startup',
    scope: ['Site selection and feasibility', 'Plant design and engineering', 'Equipment procurement', 'Construction management', 'Installation and commissioning', 'Training and handover']
  },
  {
    name: 'Brownfield Expansions',
    description: 'Facility expansion, modernization, and capacity enhancement projects',
    scope: ['Existing facility assessment', 'Expansion planning and design', 'Minimal disruption execution', 'Integration with existing systems', 'Performance optimization', 'Documentation updates']
  },
  {
    name: 'Turnkey Solutions',
    description: 'Single-point responsibility for complete project delivery',
    scope: ['Concept to commissioning', 'Design-build execution', 'Equipment supply and integration', 'Quality assurance', 'On-time, on-budget delivery', 'Post-project support']
  }
];

const industries = [
  'Oil & Gas',
  'Petrochemicals',
  'Pharmaceuticals',
  'Food & Beverage',
  'Power Generation',
  'Water Treatment',
  'Mining & Minerals',
  'Pulp & Paper',
  'Automotive',
  'Aerospace',
  'Steel & Metals',
  'Chemical Processing'
];

const whyChooseUs = [
  {
    icon: Globe,
    title: 'Global Network',
    description: 'Access to specialized partners across Europe, Asia, and beyond for comprehensive project support.'
  },
  {
    icon: Users,
    title: 'Experienced Team',
    description: 'Seasoned professionals with decades of combined experience in industrial project execution.'
  },
  {
    icon: Shield,
    title: 'Quality Focus',
    description: 'Unwavering commitment to quality, safety, and compliance in every aspect of service delivery.'
  },
  {
    icon: Zap,
    title: 'Timely Delivery',
    description: 'Proven track record of on-time project completion through effective planning and execution.'
  }
];

const valueAddedServices = [
  'Technical documentation translation',
  'Vendor development and qualification',
  'Prototype development support',
  'Reverse engineering services',
  'Equipment refurbishment and upgrades',
  'Spare parts sourcing and management',
  'Training material development',
  'As-built documentation',
  'Maintenance manuals creation',
  'Technical literature compilation',
  'Regulatory submission support',
  'Performance benchmarking'
];

const certifications = [
  'ISO 9001 Quality Management',
  'ISO 14001 Environmental Management',
  'ISO 45001 Occupational Health & Safety',
  'ISO 17025 Testing & Calibration',
  'ASME Certifications',
  'API Specifications',
  'CE Marking Support',
  'ATEX Certification Assistance'
];

export default function OtherCategoriesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <PageHero
        title={capability.name}
        description={capability.description}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Capabilities', href: '/capabilities' },
          { label: capability.name }
        ]}
      />

      {/* Introduction Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                title="Beyond Core Manufacturing"
                subtitle="Comprehensive Industrial Solutions"
              />
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  DiCE Consultancy offers a comprehensive range of additional industrial services through 
                  our extensive partner network. From project management and quality assurance to logistics 
                  coordination and installation services, we provide the complete support ecosystem your 
                  industrial operations require.
                </p>
                <p>
                  Our partners bring specialized expertise in project execution, compliance management, 
                  supply chain optimization, and technical consultancy. Whether you need a single service 
                  or complete turnkey project delivery, we connect you with the right experts.
                </p>
              </div>
            </div>
            <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/images/other-categories/hero.jpg"
                alt="Industrial Project Management"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Additional Services"
            subtitle="Complete Industrial Support Ecosystem"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {additionalServices.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.capabilities.map((cap, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                      <Check className="w-4 h-4 text-primary-600 mt-0.5 flex-shrink-0" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Turnkey Projects */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Turnkey Project Delivery"
            subtitle="Complete Solutions from Concept to Commissioning"
            centered
          />
          <div className="grid md:grid-cols-3 gap-8">
            {turnkeyProjects.map((project, index) => (
              <div
                key={index}
                className="border-2 border-gray-200 rounded-lg p-6 hover:border-primary-300 hover:shadow-lg transition-all"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.name}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="border-t pt-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Project Scope:</h4>
                  <ul className="space-y-2">
                    {project.scope.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-600">
                        <ChevronRight className="w-4 h-4 text-primary-600 mt-1 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-16 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Industries We Serve"
            subtitle="Cross-Industry Expertise and Solutions"
            centered
            light
          />
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-navy-800 p-4 rounded-lg"
              >
                <ChevronRight className="w-5 h-5 text-electric-blue flex-shrink-0" />
                <span>{industry}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Why Choose DiCE"
            subtitle="Your Trusted Partner for Industrial Solutions"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((reason, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <reason.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{reason.title}</h3>
                <p className="text-gray-600">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value-Added Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Value-Added Services"
            subtitle="Going Beyond Standard Offerings"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
            {valueAddedServices.map((service, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 bg-white rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Check className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Standards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Certifications & Standards"
            subtitle="Compliance and Quality Assurance"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-gray-50 p-4 rounded-lg"
              >
                <CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0" />
                <span className="text-gray-700">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Services in Action"
            subtitle="Professional Industrial Solutions"
            centered
          />
          <div className="grid md:grid-cols-3 gap-6">
            <div className="relative h-[300px] rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/other-categories/project-management.jpg"
                alt="Project Management"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-[300px] rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/other-categories/quality-control.jpg"
                alt="Quality Control Inspection"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-[300px] rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/other-categories/installation.jpg"
                alt="Equipment Installation"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Need Comprehensive Industrial Solutions?"
        description="Connect with our expert partners for project management, quality assurance, logistics, and specialized consultancy services."
      />
    </div>
  );
}
