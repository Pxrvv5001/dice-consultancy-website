import type { Metadata } from 'next';
import CapabilityTemplate from '@/components/shared/CapabilityTemplate';
import { getCapabilityBySlug } from '@/data/capabilities';

const capability = getCapabilityBySlug('controlled-environments')!;

export const metadata: Metadata = {
  title: `${capability.title} - Temporary Clean-Room & Temperature-Controlled Setups`,
  description: capability.fullDescription,
};

export default function ControlledEnvironmentsPage() {
  return (
    <CapabilityTemplate
      slug="controlled-environments"
      heroTitle="Temporary Clean-Room & Temperature-Controlled Environments"
      servicesIntro="DiCE coordinates planning and partner-led site execution for controlled environments around sensitive assembly and manufacturing work."
      note={{
        title: 'How This Is Delivered',
        body: 'Clean-room class, temperature range and any validation or documentation needs are defined per project and confirmed with the executing partner. DiCE does not claim specific classifications or certifications on behalf of partners.',
      }}
      ctaTitle="Need a Controlled Environment?"
      ctaDescription="Share your assembly or manufacturing requirement, environmental conditions and site details. DiCE will coordinate with suitable partners."
    />
  );
}
