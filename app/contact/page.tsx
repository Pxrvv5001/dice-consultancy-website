"use client";

import { useState, FormEvent, ChangeEvent } from 'react';
import { Metadata } from 'next';
import PageHero from '@/components/shared/PageHero';
import { siteConfig } from '@/config/site';
import { capabilities } from '@/data/capabilities';
import { sendContactEmail } from '@/lib/emailjs';
import { validateContactForm, hasFormErrors } from '@/lib/validation';
import type { ContactFormData, FormState, FormErrors } from '@/types/contact';
import { Mail, Phone, MapPin, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const serviceCategories = ['General Enquiry', ...capabilities.map(cap => cap.title)];

export default function ContactPage() {
  const [formData, setFormData] = useState<Partial<ContactFormData>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [formState, setFormState] = useState<FormState>({
    isSubmitting: false,
    isSuccess: false,
    isError: false,
  });

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    // Validate form
    const validationErrors = validateContactForm(formData);
    
    if (hasFormErrors(validationErrors)) {
      setErrors(validationErrors);
      // Scroll to first error
      const firstErrorField = Object.keys(validationErrors)[0];
      const element = document.getElementsByName(firstErrorField)[0];
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        element.focus();
      }
      return;
    }
    
    // Submit form
    setFormState({ isSubmitting: true, isSuccess: false, isError: false });
    setErrors({});
    
    try {
      const result = await sendContactEmail(formData as ContactFormData);
      
      if (result.success) {
        setFormState({
          isSubmitting: false,
          isSuccess: true,
          isError: false,
          successMessage: result.message,
        });
        
        // Reset form
        setFormData({});
        
        // Scroll to success message
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      setFormState({
        isSubmitting: false,
        isSuccess: false,
        isError: true,
        errorMessage: error instanceof Error ? error.message : 'Failed to send message. Please try again.',
      });
      
      // Scroll to error message
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <PageHero
        subtitle="Contact Us"
        title="Get In Touch"
        description="Have a question or need assistance? We're here to help. Reach out to us and we'll get back to you as soon as possible."
      />

      <section className="section-padding bg-white">
        <div className="max-width-container container-padding">
          <div className="grid lg:grid-cols-2 gap-12">
            
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-primary-navy mb-6">
                Contact Information
              </h2>
              <p className="text-lg text-text-grey mb-8">
                Connect with DiCE Consultancy for engineering coordination, industrial solutions, and partner network access.
              </p>

              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-light-blue rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary-blue" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary-navy mb-1">Email</h3>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-primary-blue hover:text-electric-blue transition-colors"
                    >
                      {siteConfig.email}
                    </a>
                    <p className="text-sm text-text-grey mt-1">
                      We'll respond within 24-48 business hours
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-light-blue rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary-blue" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary-navy mb-1">Phone</h3>
                    <a
                      href={`tel:${siteConfig.phone}`}
                      className="text-primary-blue hover:text-electric-blue transition-colors"
                    >
                      {siteConfig.phone}
                    </a>
                    <p className="text-sm text-text-grey mt-1">
                      Monday to Friday, 9:00 AM - 6:00 PM IST
                    </p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-light-blue rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary-blue" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary-navy mb-1">Business Hours</h3>
                    <p className="text-text-grey">Monday - Friday: 9:00 AM - 6:00 PM IST</p>
                    <p className="text-text-grey">Saturday: 9:00 AM - 2:00 PM IST</p>
                    <p className="text-text-grey">Sunday: Closed</p>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="mt-12 p-6 bg-light-blue rounded-lg">
                <h3 className="font-bold text-primary-navy mb-4">Quick Links</h3>
                <ul className="space-y-2">
                  <li>
                    <a href="/post-requirement" className="text-primary-blue hover:text-electric-blue transition-colors">
                      → Post Your Requirement
                    </a>
                  </li>
                  <li>
                    <a href="/capabilities" className="text-primary-blue hover:text-electric-blue transition-colors">
                      → View Our Capabilities
                    </a>
                  </li>
                  <li>
                    <a href="/partner-ecosystem" className="text-primary-blue hover:text-electric-blue transition-colors">
                      → Partner Ecosystem
                    </a>
                  </li>
                  <li>
                    <a href="/about" className="text-primary-blue hover:text-electric-blue transition-colors">
                      → About DiCE
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="card">
                <h2 className="text-2xl font-bold text-primary-navy mb-6">
                  Send Us a Message
                </h2>

                {/* Success Message */}
                {formState.isSuccess && (
                  <div className="bg-green-50 border border-green-500 rounded-lg p-4 mb-6 flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-green-900 mb-1">Message Sent!</h4>
                      <p className="text-sm text-green-800">{formState.successMessage}</p>
                    </div>
                  </div>
                )}

                {/* Error Message */}
                {formState.isError && (
                  <div className="bg-red-50 border border-red-500 rounded-lg p-4 mb-6 flex items-start space-x-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-red-900 mb-1">Error</h4>
                      <p className="text-sm text-red-800">{formState.errorMessage}</p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="from_name" className="label">
                      Your Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="from_name"
                      name="from_name"
                      value={formData.from_name || ''}
                      onChange={handleInputChange}
                      className={`input-field ${errors.from_name ? 'input-error' : ''}`}
                      placeholder="Your full name"
                      disabled={formState.isSubmitting}
                    />
                    {errors.from_name && (
                      <p className="error-message">{errors.from_name}</p>
                    )}
                  </div>

                  {/* Company */}
                  <div>
                    <label htmlFor="company_name" className="label">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company_name"
                      name="company_name"
                      value={formData.company_name || ''}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="Your company name (optional)"
                      disabled={formState.isSubmitting}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="from_email" className="label">
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="email"
                      id="from_email"
                      name="from_email"
                      value={formData.from_email || ''}
                      onChange={handleInputChange}
                      className={`input-field ${errors.from_email ? 'input-error' : ''}`}
                      placeholder="your.email@company.com"
                      disabled={formState.isSubmitting}
                    />
                    {errors.from_email && (
                      <p className="error-message">{errors.from_email}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="label">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone || ''}
                      onChange={handleInputChange}
                      className={`input-field ${errors.phone ? 'input-error' : ''}`}
                      placeholder="+91-XXXXXXXXXX (optional)"
                      disabled={formState.isSubmitting}
                    />
                    {errors.phone && (
                      <p className="error-message">{errors.phone}</p>
                    )}
                  </div>

                  {/* Country */}
                  <div>
                    <label htmlFor="country" className="label">
                      Country
                    </label>
                    <input
                      type="text"
                      id="country"
                      name="country"
                      value={formData.country || ''}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="Your country (optional)"
                      disabled={formState.isSubmitting}
                    />
                  </div>

                  {/* Service Category */}
                  <div>
                    <label htmlFor="service_category" className="label">
                      Service Category
                    </label>
                    <select
                      id="service_category"
                      name="service_category"
                      value={formData.service_category || ''}
                      onChange={handleInputChange}
                      className="input-field"
                      disabled={formState.isSubmitting}
                    >
                      <option value="">Select a category (optional)</option>
                      {serviceCategories.map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" className="label">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject || ''}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="Brief subject (optional)"
                      disabled={formState.isSubmitting}
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="label">
                      Message <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message || ''}
                      onChange={handleInputChange}
                      className={`input-field h-32 ${errors.message ? 'input-error' : ''}`}
                      placeholder="Your message (minimum 10 characters)..."
                      disabled={formState.isSubmitting}
                    />
                    {errors.message && (
                      <p className="error-message">{errors.message}</p>
                    )}
                    <p className="text-sm text-text-grey mt-1">
                      {(formData.message || '').length} / 10 characters minimum
                    </p>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={formState.isSubmitting}
                    className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    {formState.isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <span>Send Message</span>
                    )}
                  </button>

                  <p className="text-xs text-text-grey text-center">
                    Fields marked with <span className="text-red-600">*</span> are required
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-light-blue">
        <div className="max-width-container container-padding text-center">
          <h2 className="text-3xl font-bold text-primary-navy mb-4">
            Ready to Post a Requirement?
          </h2>
          <p className="text-lg text-text-grey mb-8 max-w-2xl mx-auto">
            Submit detailed project requirements with our comprehensive RFQ form
          </p>
          <a href="/post-requirement" className="btn-primary inline-block">
            Post Your Requirement
          </a>
        </div>
      </section>
    </>
  );
}
