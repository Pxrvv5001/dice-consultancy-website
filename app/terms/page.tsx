import { Metadata } from 'next';
import PageHero from '@/components/shared/PageHero';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'DiCE Consultancy terms of service - terms and conditions for using our website and services.',
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        subtitle="Terms of Service"
        title="Terms and Conditions"
        description="Last updated: November 2026"
      />

      <section className="section-padding bg-white">
        <div className="max-width-container container-padding">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <h2>Agreement to Terms</h2>
            <p>
              By accessing or using the DiCE Consultancy website and services, you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree to these Terms, please do not use our website or services.
            </p>

            <h2>Description of Services</h2>
            <p>
              DiCE Consultancy operates as an engineering coordination and partner network platform. We connect end customers with specialist industrial vendors, engineering partners, and execution resources across various capabilities including:
            </p>
            <ul>
              <li>Engineering and CAD services</li>
              <li>Fabrication and manufacturing</li>
              <li>Supply chain coordination</li>
              <li>Skilled manpower deployment</li>
              <li>Technical support services</li>
              <li>Other industrial and engineering capabilities</li>
            </ul>
            <p>
              <strong>Important:</strong> DiCE acts as a coordination hub and does not claim ownership of all manufacturing facilities or capabilities. Services are provided through our partner network.
            </p>

            <h2>Website Use</h2>
            
            <h3>Permitted Use</h3>
            <p>You may use our website to:</p>
            <ul>
              <li>Learn about our services and capabilities</li>
              <li>Submit enquiries and requirements</li>
              <li>Contact us for information</li>
              <li>Access publicly available content</li>
            </ul>

            <h3>Prohibited Use</h3>
            <p>You may not:</p>
            <ul>
              <li>Use our website for any unlawful purpose</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Transmit viruses, malware, or harmful code</li>
              <li>Scrape, harvest, or collect data without permission</li>
              <li>Interfere with the proper functioning of the website</li>
              <li>Impersonate any person or entity</li>
              <li>Submit false or misleading information</li>
            </ul>

            <h2>Requirement Submissions</h2>
            
            <h3>Enquiry Process</h3>
            <p>When you submit a requirement or enquiry through our forms:</p>
            <ul>
              <li>You represent that all information provided is accurate and complete</li>
              <li>We will review your submission and respond as appropriate</li>
              <li>Submission does not constitute a binding agreement or guarantee of service</li>
              <li>We may coordinate with partners to fulfill your requirement</li>
              <li>Response times may vary based on requirement complexity</li>
            </ul>

            <h3>No Guarantee of Service</h3>
            <p>
              Submitting a requirement does not guarantee that we will be able to provide services. Service provision depends on:
            </p>
            <ul>
              <li>Technical feasibility</li>
              <li>Partner capability availability</li>
              <li>Commercial alignment</li>
              <li>Regulatory and compliance requirements</li>
            </ul>

            <h2>Partner Network Disclaimer</h2>
            <p>
              <strong>Critical Distinction:</strong> DiCE Consultancy coordinates access to specialist partner capabilities. We do not claim that all manufacturing facilities, equipment, or certifications mentioned are directly owned or operated by DiCE.
            </p>
            <p>
              Service execution involves:
            </p>
            <ul>
              <li>Partner selection based on requirement</li>
              <li>Technical and commercial coordination</li>
              <li>Quality planning and documentation management</li>
              <li>Interface between customer and execution partner</li>
            </ul>
            <p>
              Specific partner capabilities, certifications, and compliance are verified on a project-by-project basis.
            </p>

            <h2>Intellectual Property</h2>
            
            <h3>Our Content</h3>
            <p>
              All content on our website, including text, graphics, logos, images, and software, is owned by DiCE Consultancy or our licensors and is protected by intellectual property laws.
            </p>

            <h3>Your Submissions</h3>
            <p>
              When you submit information, drawings, or specifications through our forms:
            </p>
            <ul>
              <li>You retain ownership of your intellectual property</li>
              <li>You grant us permission to use the information to fulfill your requirement</li>
              <li>You represent that you have the right to share the submitted information</li>
              <li>We will treat your submissions as confidential commercial information</li>
            </ul>

            <h2>Confidentiality</h2>
            <p>
              We treat your requirement submissions and technical information as confidential. However, to coordinate services, we may need to share relevant information with:
            </p>
            <ul>
              <li>Specialist partners for capability assessment</li>
              <li>Vendors for pricing and availability</li>
              <li>Service providers for project execution</li>
            </ul>
            <p>
              For highly sensitive projects, we can establish formal confidentiality agreements before detailed information sharing.
            </p>

            <h2>Pricing and Payment</h2>
            <p>
              Pricing for services is determined on a project-by-project basis considering:
            </p>
            <ul>
              <li>Technical requirements and complexity</li>
              <li>Partner execution costs</li>
              <li>Quantity and schedule</li>
              <li>Quality and documentation requirements</li>
            </ul>
            <p>
              Commercial terms, payment terms, and pricing will be documented in separate quotations or agreements for specific projects. These Terms do not constitute a pricing commitment.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law:
            </p>
            <ul>
              <li>DiCE Consultancy provides services on an &quot;as is&quot; and &quot;as available&quot; basis</li>
              <li>We make no warranties, express or implied, regarding service availability, quality, or fitness for purpose</li>
              <li>We are not liable for indirect, incidental, consequential, or punitive damages</li>
              <li>Our total liability for any claim shall not exceed the amount paid for services related to that claim</li>
              <li>We are not responsible for partner performance, delays, or quality issues beyond our reasonable control</li>
            </ul>

            <h2>Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless DiCE Consultancy, its partners, employees, and agents from any claims, damages, losses, or expenses arising from:
            </p>
            <ul>
              <li>Your use of our website or services</li>
              <li>Your violation of these Terms</li>
              <li>Your violation of any rights of third parties</li>
              <li>Information or specifications you provide</li>
            </ul>

            <h2>Force Majeure</h2>
            <p>
              We are not liable for delays or failures in performance resulting from circumstances beyond our reasonable control, including:
            </p>
            <ul>
              <li>Natural disasters</li>
              <li>War, terrorism, or civil unrest</li>
              <li>Government actions or regulatory changes</li>
              <li>Pandemics or health emergencies</li>
              <li>Labor disputes</li>
              <li>Partner facility issues</li>
            </ul>

            <h2>Dispute Resolution</h2>
            
            <h3>Governing Law</h3>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of India, without regard to conflict of law principles.
            </p>

            <h3>Jurisdiction</h3>
            <p>
              Any disputes arising from these Terms or your use of our services shall be subject to the exclusive jurisdiction of the courts located in [City], India.
            </p>

            <h3>Informal Resolution</h3>
            <p>
              Before initiating formal proceedings, we encourage parties to attempt informal resolution through direct communication with our team.
            </p>

            <h2>Modifications to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting to this page. Your continued use of our website after changes constitutes acceptance of the modified Terms.
            </p>
            <p>
              We will update the &quot;Last Updated&quot; date at the top of this page when changes are made.
            </p>

            <h2>Termination</h2>
            <p>
              We reserve the right to terminate or suspend your access to our website at any time, without notice, for:
            </p>
            <ul>
              <li>Violation of these Terms</li>
              <li>Fraudulent or illegal activity</li>
              <li>Abuse of our services or website</li>
              <li>Any reason at our sole discretion</li>
            </ul>

            <h2>Severability</h2>
            <p>
              If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions shall continue in full force and effect.
            </p>

            <h2>Entire Agreement</h2>
            <p>
              These Terms, together with our Privacy Policy and any specific project agreements, constitute the entire agreement between you and DiCE Consultancy regarding use of our website and services.
            </p>

            <h2>Contact Information</h2>
            <p>
              For questions about these Terms, please contact us:
            </p>
            <div className="bg-bg-grey p-6 rounded-lg">
              <p className="mb-2"><strong>DiCE Consultancy</strong></p>
              <p className="mb-2">Email: <a href={`mailto:${siteConfig.email}`} className="text-primary-blue hover:underline">{siteConfig.email}</a></p>
              <p>Phone: <a href={`tel:${siteConfig.phone}`} className="text-primary-blue hover:underline">{siteConfig.phone}</a></p>
            </div>

            <h2>Disclaimer</h2>
            <p className="text-sm text-text-grey">
              These Terms of Service are provided for informational purposes and should be reviewed by appropriate legal counsel before publication. DiCE Consultancy reserves the right to modify these terms at any time without prior notice.
            </p>

            <h2>Acknowledgment</h2>
            <p>
              By using our website and services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
