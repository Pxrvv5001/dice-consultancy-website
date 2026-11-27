import { Metadata } from 'next';
import PageHero from '@/components/shared/PageHero';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'DiCE Consultancy privacy policy - how we collect, use, and protect your information.',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        subtitle="Privacy Policy"
        title="How We Handle Your Information"
        description="Last updated: November 2026"
      />

      <section className="section-padding bg-white">
        <div className="max-width-container container-padding">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <h2>Introduction</h2>
            <p>
              DiCE Consultancy (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
            </p>

            <h2>Information We Collect</h2>
            
            <h3>Information You Provide</h3>
            <p>
              When you use our contact forms or submit requirements, we collect information that you provide directly, including:
            </p>
            <ul>
              <li>Name and contact person details</li>
              <li>Company name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Country and city</li>
              <li>Project requirements and technical specifications</li>
              <li>Any other information you choose to provide</li>
            </ul>

            <h3>Technical Information</h3>
            <p>
              We may automatically collect certain technical information when you visit our website, including:
            </p>
            <ul>
              <li>Browser type and version</li>
              <li>Device type</li>
              <li>IP address (anonymized where possible)</li>
              <li>Pages visited and time spent</li>
              <li>Referring website</li>
            </ul>

            <h2>How We Use Your Information</h2>
            <p>
              We use the information we collect for the following purposes:
            </p>
            <ul>
              <li><strong>To Respond to Your Enquiries:</strong> Process and respond to your contact form submissions and requirement requests</li>
              <li><strong>To Provide Our Services:</strong> Coordinate with partners and provide the engineering and industrial solutions you request</li>
              <li><strong>To Communicate:</strong> Send you information about your projects, updates, or responses to your enquiries</li>
              <li><strong>To Improve Our Services:</strong> Analyze usage patterns to improve our website and service offerings</li>
              <li><strong>To Comply with Legal Obligations:</strong> Meet any applicable legal, regulatory, or contractual requirements</li>
            </ul>

            <h2>How We Share Your Information</h2>
            <p>
              We do not sell your personal information. We may share your information in the following circumstances:
            </p>
            <ul>
              <li><strong>With Partner Network:</strong> When coordinating your requirements with specialist partners, we share relevant technical and contact information necessary for project execution</li>
              <li><strong>With Service Providers:</strong> We use EmailJS to process form submissions. Your enquiry data is transmitted through their service to reach our email</li>
              <li><strong>For Legal Compliance:</strong> We may disclose information if required by law or in response to valid legal requests</li>
              <li><strong>With Your Consent:</strong> We may share information for any other purpose disclosed to you with your consent</li>
            </ul>

            <h2>Data Transmission and Storage</h2>
            
            <h3>EmailJS Integration</h3>
            <p>
              Our contact and requirement submission forms use EmailJS, a third-party email service, to deliver your enquiries to us. When you submit a form:
            </p>
            <ul>
              <li>Your form data is transmitted to EmailJS&apos;s servers</li>
              <li>EmailJS processes and sends the email to our designated email address ({siteConfig.email})</li>
              <li>We do not store form submissions in a database on our website</li>
            </ul>
            <p>
              EmailJS&apos;s privacy practices are governed by their own privacy policy. We recommend reviewing their privacy policy at{' '}
              <a href="https://www.emailjs.com/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">
                https://www.emailjs.com/legal/privacy-policy/
              </a>
            </p>

            <h3>Email Storage</h3>
            <p>
              Enquiries sent to our email address are stored in our email system and may be retained for business purposes, including:
            </p>
            <ul>
              <li>Responding to your enquiry</li>
              <li>Project execution and coordination</li>
              <li>Record-keeping and compliance</li>
              <li>Future communication related to your requirements</li>
            </ul>

            <h2>File Attachments</h2>
            <p>
              If you upload files through our requirement submission form, please note:
            </p>
            <ul>
              <li>Files are transmitted via EmailJS along with your form submission</li>
              <li>We recommend not including sensitive or confidential information in file attachments unless necessary</li>
              <li>For large files or sensitive documents, we may request alternative secure transmission methods</li>
            </ul>

            <h2>Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal information, including:
            </p>
            <ul>
              <li>HTTPS encryption for data transmission</li>
              <li>Secure email systems</li>
              <li>Access controls and authentication</li>
              <li>Regular security assessments</li>
            </ul>
            <p>
              However, no method of transmission over the internet or electronic storage is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.
            </p>

            <h2>Your Rights and Choices</h2>
            <p>
              Depending on your location, you may have certain rights regarding your personal information, including:
            </p>
            <ul>
              <li><strong>Access:</strong> Request access to the personal information we hold about you</li>
              <li><strong>Correction:</strong> Request correction of inaccurate or incomplete information</li>
              <li><strong>Deletion:</strong> Request deletion of your personal information</li>
              <li><strong>Objection:</strong> Object to our processing of your personal information</li>
              <li><strong>Restriction:</strong> Request restriction of processing</li>
              <li><strong>Data Portability:</strong> Request transfer of your information to another service provider</li>
            </ul>
            <p>
              To exercise any of these rights, please contact us at {siteConfig.email}
            </p>

            <h2>Data Retention</h2>
            <p>
              We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law. Enquiry emails and project-related communications may be retained for:
            </p>
            <ul>
              <li>The duration of project execution</li>
              <li>Legal compliance requirements</li>
              <li>Legitimate business purposes (e.g., warranty, liability, dispute resolution)</li>
            </ul>

            <h2>Cookies and Tracking</h2>
            <p>
              Our website currently does not use cookies for tracking or analytics purposes. If we implement cookies or tracking in the future, we will update this Privacy Policy and provide appropriate notice and consent mechanisms.
            </p>

            <h2>Third-Party Links</h2>
            <p>
              Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. We encourage you to review their privacy policies.
            </p>

            <h2>Children&apos;s Privacy</h2>
            <p>
              Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately.
            </p>

            <h2>International Data Transfers</h2>
            <p>
              Your information may be transferred to and processed in countries other than your country of residence. These countries may have different data protection laws. By using our services, you consent to such transfers.
            </p>

            <h2>Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the &quot;Last Updated&quot; date. We encourage you to review this Privacy Policy periodically.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
            </p>
            <div className="bg-bg-grey p-6 rounded-lg">
              <p className="mb-2"><strong>DiCE Consultancy</strong></p>
              <p className="mb-2">Email: <a href={`mailto:${siteConfig.email}`} className="text-primary-blue hover:underline">{siteConfig.email}</a></p>
              <p>Phone: <a href={`tel:${siteConfig.phone}`} className="text-primary-blue hover:underline">{siteConfig.phone}</a></p>
            </div>

            <h2>Disclaimer</h2>
            <p className="text-sm text-text-grey">
              This Privacy Policy is provided for informational purposes and should be reviewed by appropriate legal counsel before publication. DiCE Consultancy reserves the right to modify this policy at any time.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
