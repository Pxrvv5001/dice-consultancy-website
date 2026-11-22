import { Metadata } from 'next';
import Image from 'next/image';
import { 
  Wind, 
  Droplets, 
  ThermometerSun, 
  Shield, 
  Gauge, 
  FlaskConical,
  Check,
  ChevronRight,
  Factory,
  FileCheck,
  Wrench
} from 'lucide-react';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import CTASection from '@/components/shared/CTASection';
import { capabilities } from '@/data/capabilities';

export const metadata: Metadata = {
  title: 'Controlled Environments & Cleanroom Solutions | DiCE Consultancy',
  description: 'Expert cleanroom design, ISO-certified controlled environment solutions, HVAC systems, and contamination control for pharmaceutical, biotech, semiconductor, and aerospace industries.',
  keywords: 'controlled environments, cleanroom solutions, ISO cleanrooms, HVAC systems, contamination control, pharmaceutical cleanrooms, biotech facilities, semiconductor cleanrooms',
};

const capability = capabilities.find(c => c.id === 'controlled-environments')!;

const environmentTypes = [
  {
    icon: FlaskConical,
    title: 'ISO Class 5-8 Cleanrooms',
    description: 'Design and installation of ISO-certified cleanroom facilities for pharmaceutical, biotech, and research applications.'
  },
  {
    icon: Wind,
    title: 'HVAC & Air Filtration',
    description: 'Advanced HVAC systems with HEPA/ULPA filtration, maintaining precise temperature, humidity, and pressure differentials.'
  },
  {
    icon: Droplets,
    title: 'Contamination Control',
    description: 'Comprehensive particle and microbial contamination control systems with continuous monitoring and validation.'
  },
  {
    icon: ThermometerSun,
    title: 'Environmental Monitoring',
    description: 'Real-time monitoring systems tracking temperature, humidity, pressure, particle counts, and air changes per hour.'
  },
  {
    icon: Shield,
    title: 'Modular Cleanroom Systems',
    description: 'Flexible modular cleanroom construction allowing for easy expansion, reconfiguration, and relocation.'
  },
  {
    icon: Gauge,
    title: 'Validation & Qualification',
    description: 'Complete IQ/OQ/PQ documentation and regulatory compliance support for FDA, EU GMP, and WHO standards.'
  }
];

const industries = [
  {
    name: 'Pharmaceutical',
    applications: ['Sterile manufacturing', 'API production', 'Tablet compression', 'Aseptic filling', 'Quality control labs']
  },
  {
    name: 'Biotechnology',
    applications: ['Cell culture facilities', 'Biologics production', 'Gene therapy', 'Vaccine manufacturing', 'R&D laboratories']
  },
  {
    name: 'Semiconductor',
    applications: ['Wafer fabrication', 'Chip assembly', 'Microelectronics', 'Photolithography', 'Testing facilities']
  },
  {
    name: 'Aerospace',
    applications: ['Satellite assembly', 'Precision optics', 'Avionics manufacturing', 'Composite fabrication', 'Quality inspection']
  },
  {
    name: 'Medical Devices',
    applications: ['Implant manufacturing', 'Surgical instruments', 'Diagnostic equipment', 'Sterile packaging', 'Device assembly']
  },
  {
    name: 'Food & Beverage',
    applications: ['Aseptic packaging', 'Nutraceuticals', 'Infant formula', 'Probiotics production', 'Quality testing']
  }
];

const standards = [
  'ISO 14644-1 Cleanroom Classification',
  'ISO 14644-2 Testing and Monitoring',
  'EU GMP Annex 1 Sterile Products',
  'FDA 21 CFR Part 211 cGMP',
  'WHO Technical Report Series',
  'IEST Recommended Practices',
  'ASHRAE Standards for HVAC',
  'ISPE Baseline Guides'
];

const features = [
  'Turnkey cleanroom design and construction',
  'Modular and hardwall cleanroom solutions',
  'HEPA/ULPA filtration systems (99.97%-99.9995%)',
  'Positive/negative pressure rooms',
  'Pass-through chambers and airlocks',
  'Cleanroom furniture and equipment',
  'ESD-safe flooring and surfaces',
  'Specialized lighting (low-particle generation)',
  'Validation and certification support',
  'Preventive maintenance programs',
  'Contamination control training',
  'Environmental monitoring systems'
];

const procesSteps = [
  {
    icon: FileCheck,
    title: 'Requirements Analysis',
    description: 'Understand your process requirements, regulatory standards, classification needs, and operational workflows.'
  },
  {
    icon: Wrench,
    title: 'Design & Engineering',
    description: 'Create detailed cleanroom layout, HVAC design, filtration specifications, and material selection with CFD modeling.'
  },
  {
    icon: Factory,
    title: 'Construction & Commissioning',
    description: 'Manage installation, integrate systems, perform testing, validation (IQ/OQ/PQ), and provide comprehensive training.'
  }
];

export default function ControlledEnvironmentsPage() {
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
                title="Precision Environmental Control"
                subtitle="Where Contamination is Not an Option"
              />
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  DiCE Consultancy connects you with global experts specializing in controlled environment 
                  solutions and cleanroom facilities. Through our extensive partner network, we deliver 
                  ISO-certified cleanrooms, advanced HVAC systems, and contamination control solutions for 
                  industries where environmental precision is critical.
                </p>
                <p>
                  From pharmaceutical sterile manufacturing to semiconductor fabrication, our partners provide 
                  end-to-end cleanroom solutions including design, construction, validation, and ongoing 
                  compliance support.
                </p>
              </div>
            </div>
            <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/images/controlled-environments/hero.jpg"
                alt="ISO Cleanroom Facility"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Environment Types Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Cleanroom Solutions"
            subtitle="Complete Controlled Environment Systems"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {environmentTypes.map((type, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center mb-4">
                  <type.icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{type.title}</h3>
                <p className="text-gray-600">{type.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Industries We Serve"
            subtitle="Critical Environments Across Multiple Sectors"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-6 hover:border-primary-300 hover:shadow-lg transition-all"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">{industry.name}</h3>
                <ul className="space-y-2">
                  {industry.applications.map((app, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-600">
                      <ChevronRight className="w-4 h-4 text-primary-600 mt-1 flex-shrink-0" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Standards & Compliance */}
      <section className="py-16 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Regulatory Compliance"
            subtitle="Meeting Global Cleanroom Standards"
            centered
            light
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {standards.map((standard, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-navy-800 p-4 rounded-lg"
              >
                <Check className="w-5 h-5 text-electric-blue flex-shrink-0" />
                <span className="text-sm">{standard}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features & Capabilities */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Capabilities"
            subtitle="Comprehensive Cleanroom Solutions"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Check className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Process"
            subtitle="From Concept to Certified Cleanroom"
            centered
          />
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {procesSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Cleanroom Solutions"
            subtitle="State-of-the-Art Facilities"
            centered
          />
          <div className="grid md:grid-cols-3 gap-6">
            <div className="relative h-[300px] rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/controlled-environments/cleanroom.jpg"
                alt="ISO Class 7 Cleanroom"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-[300px] rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/controlled-environments/hvac.jpg"
                alt="HVAC Filtration System"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-[300px] rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/controlled-environments/monitoring.jpg"
                alt="Environmental Monitoring"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Need a Controlled Environment Solution?"
        description="Connect with our global cleanroom experts for ISO-certified facilities and contamination control systems."
      />
    </div>
  );
}
