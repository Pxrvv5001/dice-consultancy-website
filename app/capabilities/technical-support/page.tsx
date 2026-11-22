import { Metadata } from 'next';
import Image from 'next/image';
import { 
  Headphones, 
  Settings, 
  Clock, 
  FileText, 
  Users, 
  Wrench,
  Check,
  ChevronRight,
  AlertCircle,
  BookOpen,
  Shield,
  Zap
} from 'lucide-react';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import CTASection from '@/components/shared/CTASection';
import { capabilities } from '@/data/capabilities';

export const metadata: Metadata = {
  title: 'Technical Support & After-Sales Service | DiCE Consultancy',
  description: 'Comprehensive technical support, preventive maintenance, breakdown assistance, spare parts management, and operator training for industrial equipment and systems.',
  keywords: 'technical support, after-sales service, preventive maintenance, equipment support, spare parts, operator training, breakdown assistance, maintenance contracts',
};

const capability = capabilities.find(c => c.id === 'technical-support')!;

const supportServices = [
  {
    icon: Headphones,
    title: '24/7 Helpdesk',
    description: 'Round-the-clock technical helpdesk support for troubleshooting, remote diagnostics, and emergency assistance.'
  },
  {
    icon: Wrench,
    title: 'On-Site Support',
    description: 'Field service engineers for installation, commissioning, repairs, and on-site technical consultations.'
  },
  {
    icon: Settings,
    title: 'Preventive Maintenance',
    description: 'Scheduled maintenance programs to prevent downtime, extend equipment life, and optimize performance.'
  },
  {
    icon: AlertCircle,
    title: 'Breakdown Assistance',
    description: 'Rapid response breakdown support with priority dispatch and emergency repair services.'
  },
  {
    icon: FileText,
    title: 'Spare Parts Management',
    description: 'Genuine spare parts supply, inventory management, and expedited delivery for critical components.'
  },
  {
    icon: Users,
    title: 'Operator Training',
    description: 'Comprehensive training programs covering equipment operation, safety procedures, and basic troubleshooting.'
  }
];

const supportLevels = [
  {
    name: 'Basic Support',
    description: 'Essential support for standard equipment',
    features: [
      'Business hours helpdesk (8am-6pm)',
      'Email and phone support',
      'Remote diagnostics',
      'Spare parts availability',
      '72-hour response time',
      'Basic documentation access'
    ]
  },
  {
    name: 'Premium Support',
    description: 'Enhanced support with faster response',
    features: [
      'Extended hours helpdesk (6am-10pm)',
      'Priority email and phone support',
      'Remote and on-site diagnostics',
      'Priority spare parts delivery',
      '24-hour response time',
      'Annual preventive maintenance',
      'Quarterly system health checks',
      'Technical documentation library'
    ],
    highlighted: true
  },
  {
    name: 'Enterprise Support',
    description: 'Comprehensive 24/7 dedicated support',
    features: [
      '24/7/365 dedicated helpdesk',
      'Dedicated account manager',
      'On-site and remote support',
      'Express spare parts (same/next day)',
      '4-hour response time',
      'Monthly preventive maintenance',
      'Predictive maintenance analytics',
      'Custom training programs',
      'Performance optimization reviews'
    ]
  }
];

const maintenanceTypes = [
  {
    icon: Clock,
    title: 'Preventive Maintenance',
    description: 'Scheduled inspections, lubrication, calibration, and component replacement to prevent failures.',
    frequency: 'Monthly/Quarterly/Annual'
  },
  {
    icon: Zap,
    title: 'Predictive Maintenance',
    description: 'Condition monitoring, vibration analysis, thermal imaging, and data analytics to predict failures.',
    frequency: 'Continuous Monitoring'
  },
  {
    icon: Shield,
    title: 'Corrective Maintenance',
    description: 'Rapid repair and restoration services following equipment breakdowns or performance issues.',
    frequency: 'As Needed'
  }
];

const industries = [
  'Oil & Gas Processing',
  'Pharmaceutical Manufacturing',
  'Food & Beverage Production',
  'Chemical Processing',
  'Power Generation',
  'Automotive Manufacturing',
  'Aerospace & Defense',
  'Semiconductor Fabrication',
  'Mining & Minerals',
  'Water Treatment',
  'Pulp & Paper',
  'Steel & Metals'
];

const capabilities_list = [
  'Equipment installation and commissioning',
  'Performance optimization and tuning',
  'System upgrades and retrofits',
  'Root cause failure analysis',
  'Vibration analysis and balancing',
  'Alignment and calibration services',
  'Thermal imaging inspections',
  'Oil analysis and tribology',
  'NDT (Non-Destructive Testing)',
  'Equipment relocation services',
  'Technical documentation updates',
  'Compliance and safety audits'
];

const trainingPrograms = [
  {
    title: 'Operator Training',
    topics: ['Equipment operation', 'Safety procedures', 'Basic troubleshooting', 'Routine maintenance', 'Emergency shutdown'],
    duration: '2-3 days'
  },
  {
    title: 'Maintenance Training',
    topics: ['Preventive maintenance', 'Component replacement', 'Diagnostic techniques', 'Documentation', 'Spare parts management'],
    duration: '3-5 days'
  },
  {
    title: 'Advanced Technical',
    topics: ['System architecture', 'Advanced diagnostics', 'Performance optimization', 'Predictive maintenance', 'Failure analysis'],
    duration: '5-7 days'
  }
];

const benefits = [
  {
    icon: Clock,
    title: 'Reduced Downtime',
    description: 'Minimize production interruptions with proactive maintenance and rapid response support.'
  },
  {
    icon: Settings,
    title: 'Extended Equipment Life',
    description: 'Proper maintenance and timely repairs extend the operational lifespan of your assets.'
  },
  {
    icon: Shield,
    title: 'Lower Total Cost',
    description: 'Prevent costly breakdowns and optimize performance to reduce overall operating expenses.'
  },
  {
    icon: BookOpen,
    title: 'Knowledge Transfer',
    description: 'Training programs empower your team with skills for better equipment management.'
  }
];

export default function TechnicalSupportPage() {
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
                title="Keeping Your Operations Running"
                subtitle="Expert Support When You Need It Most"
              />
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  DiCE Consultancy connects you with experienced technical support specialists and service 
                  engineers through our global partner network. We provide comprehensive after-sales support, 
                  preventive maintenance, breakdown assistance, and operator training to ensure your equipment 
                  operates at peak performance.
                </p>
                <p>
                  From 24/7 helpdesk support to on-site field service, our partners deliver responsive, 
                  reliable technical assistance across multiple industries and equipment types. Whether you 
                  need routine maintenance or emergency repair, we&apos;re here to minimize your downtime.
                </p>
              </div>
            </div>
            <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/images/technical-support/hero.jpg"
                alt="Technical Support Engineer"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Support Services Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Support Services"
            subtitle="Comprehensive Technical Assistance"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {supportServices.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support Levels */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Support Plans"
            subtitle="Choose the Right Level for Your Needs"
            centered
          />
          <div className="grid md:grid-cols-3 gap-8">
            {supportLevels.map((level, index) => (
              <div
                key={index}
                className={`rounded-lg p-8 ${
                  level.highlighted
                    ? 'bg-primary-600 text-white shadow-2xl scale-105'
                    : 'bg-white border-2 border-gray-200'
                }`}
              >
                <h3 className={`text-2xl font-bold mb-2 ${level.highlighted ? 'text-white' : 'text-gray-900'}`}>
                  {level.name}
                </h3>
                <p className={`mb-6 ${level.highlighted ? 'text-primary-100' : 'text-gray-600'}`}>
                  {level.description}
                </p>
                <ul className="space-y-3">
                  {level.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                        level.highlighted ? 'text-primary-200' : 'text-primary-600'
                      }`} />
                      <span className={level.highlighted ? 'text-primary-50' : 'text-gray-700'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance Types */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Maintenance Programs"
            subtitle="Proactive and Reactive Support Strategies"
            centered
          />
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {maintenanceTypes.map((type, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <type.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{type.title}</h3>
                <p className="text-sm text-primary-600 font-semibold mb-3">{type.frequency}</p>
                <p className="text-gray-600">{type.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-16 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Industries We Support"
            subtitle="Technical Expertise Across Multiple Sectors"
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

      {/* Capabilities */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Technical Capabilities"
            subtitle="Comprehensive Service Offerings"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
            {capabilities_list.map((capability, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Check className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">{capability}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Programs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Training Programs"
            subtitle="Empower Your Team with Expert Knowledge"
            centered
          />
          <div className="grid md:grid-cols-3 gap-8">
            {trainingPrograms.map((program, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{program.title}</h3>
                <p className="text-sm text-primary-600 font-semibold mb-4">Duration: {program.duration}</p>
                <ul className="space-y-2">
                  {program.topics.map((topic, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-600">
                      <ChevronRight className="w-4 h-4 text-primary-600 mt-1 flex-shrink-0" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Benefits of Our Support"
            subtitle="Value Beyond Technical Assistance"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Support in Action"
            subtitle="Professional Technical Services"
            centered
          />
          <div className="grid md:grid-cols-3 gap-6">
            <div className="relative h-[300px] rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/technical-support/field-service.jpg"
                alt="Field Service Engineer"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-[300px] rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/technical-support/training.jpg"
                alt="Operator Training Session"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-[300px] rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/technical-support/maintenance.jpg"
                alt="Preventive Maintenance"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Need Technical Support?"
        description="Connect with our expert support engineers for reliable after-sales service and maintenance solutions."
      />
    </div>
  );
}
