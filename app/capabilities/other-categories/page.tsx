import type { Metadata } from 'next';
import CapabilityTemplate from '@/components/shared/CapabilityTemplate';
import { getCapabilityBySlug } from '@/data/capabilities';

const capability = getCapabilityBySlug('other-categories')!;

export const metadata: Metadata = {
  title: `${capability.title} - Tooling, Surface Treatment, Packaging & Software`,
  description: capability.fullDescription,
};

export default function OtherCategoriesPage() {
  return (
    <CapabilityTemplate
      slug="other-categories"
      heroTitle="Tooling, Surface Treatment, Packaging & Product Development"
      servicesIntro="Additional capabilities that support manufacturing, protection, shipping and product development."
      ctaTitle="Don't See What You Need?"
      ctaDescription="If your requirement does not fit a listed category, post it anyway. DiCE will work out which partners can help."
    />
  );
}
