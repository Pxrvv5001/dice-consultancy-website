import Link from 'next/link';
import { Check, Zap } from 'lucide-react';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import CTASection from '@/components/shared/CTASection';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import { getCapabilityBySlug, getRelatedCapabilities } from '@/data/capabilities';

interface CapabilityTemplateProps {
  slug: string;
  heroTitle: string;
  servicesIntro: string;
  note?: { title: string; body: string };
  ctaTitle: string;
  ctaDescription: string;
}

export default function CapabilityTemplate({
  slug,
  heroTitle,
  servicesIntro,
  note,
  ctaTitle,
  ctaDescription,
}: CapabilityTemplateProps) {
  const capability = getCapabilityBySlug(slug);
  if (!capability) return null;
  const related = getRelatedCapabilities(slug);

  return (
    <>
      <PageHero
        subtitle={capability.title}
        title={heroTitle}
        description={capability.fullDescription}
        backgroundImage={`/images/capabilities/${capability.slug}/background.jpg`}
      />

      <section className="section-padding bg-white">
        <div className="max-width-container container-padding">
          <Breadcrumbs
            items={[
              { label: 'Capabilities', href: '/capabilities' },
              { label: capability.title, href: `/capabilities/${capability.slug}` },
            ]}
          />

          <SectionHeading
            title="What We Coordinate"
            description={servicesIntro}
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capability.services.map((service) => (
              <div key={service} className="card">
                <p className="text-text-grey flex items-start">
                  <Check className="w-5 h-5 text-primary-blue mr-2 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{service}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {capability.applications && (
        <section className="section-padding bg-bg-grey">
          <div className="max-width-container container-padding">
            <SectionHeading title="Applications" centered />
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {capability.applications.map((application) => (
                <div key={application} className="card flex items-start space-x-3">
                  <Zap className="w-6 h-6 text-primary-blue flex-shrink-0 mt-1" aria-hidden="true" />
                  <p className="text-text-grey">{application}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {note && (
        <section className="section-padding bg-light-blue">
          <div className="max-width-container container-padding">
            <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg">
              <h3 className="text-xl font-bold text-primary-navy mb-4">{note.title}</h3>
              <p className="text-text-grey">{note.body}</p>
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="section-padding bg-white">
          <div className="max-width-container container-padding">
            <SectionHeading title="Related Capabilities" centered />
            <div className="grid md:grid-cols-3 gap-8">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/capabilities/${item.slug}`}
                  className="card hover:shadow-lg transition-shadow"
                >
                  <h3 className="text-xl font-bold text-primary-navy mb-3">{item.title}</h3>
                  <p className="text-text-grey mb-4">{item.shortDescription}</p>
                  <span className="text-primary-blue font-semibold">Learn More →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        title={ctaTitle}
        description={ctaDescription}
        primaryCTA={{ text: 'Post Your Requirement', href: '/post-requirement' }}
        secondaryCTA={{ text: 'Contact Us', href: '/contact' }}
      />
    </>
  );
}
