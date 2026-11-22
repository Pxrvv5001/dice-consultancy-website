"use client";

import { useState, FormEvent, ChangeEvent } from 'react';
import { Metadata } from 'next';
import PageHero from '@/components/shared/PageHero';
import { capabilities } from '@/data/capabilities';
import { sendRFQEmail } from '@/lib/emailjs';
import { validateRFQForm, hasFormErrors, validateFileType, validateFileSize, formatFileSize } from '@/lib/validation';
import type { RFQFormData, FormState, FormErrors, FileAttachment } from '@/types/contact';
import { Upload, X, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const serviceCategories = capabilities.map(cap => cap.title);

const allowedFileTypes = ['pdf', 'dwg', 'dxf', 'step', 'jpg', 'jpeg', 'png'];
const maxFiles = 5;
const maxFileSize = 10; // MB

export default function PostRequirementPage() {
  const [formData, setFormData] = useState<Partial<RFQFormData>>({
    privacy_accepted: false,
    terms_accepted: false,
  });
  
  const [files, setFiles] = useState<FileAttachment[]>([]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formState, setFormState] = useState<FormState>({
    isSubmitting: false,
    isSuccess: false,
    isError: false,
  });

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    
    if (files.length + selectedFiles.length > maxFiles) {
      setErrors(prev => ({ ...prev, files: `Maximum ${maxFiles} files allowed` }));
      return;
    }
    
    const validFiles: FileAttachment[] = [];
    const fileErrors: string[] = [];
    
    selectedFiles.forEach(file => {
      // Validate file type
      if (!validateFileType(file.name, allowedFileTypes)) {
        fileErrors.push(`${file.name}: Invalid file type. Allowed: ${allowedFileTypes.join(', ').toUpperCase()}`);
        return;
      }
      
      // Validate file size
      if (!validateFileSize(file.size, maxFileSize)) {
        fileErrors.push(`${file.name}: File size exceeds ${maxFileSize}MB limit`);
        return;
      }
      
      validFiles.push({
        file,
        name: file.name,
        size: file.size,
        type: file.type,
      });
    });
    
    if (fileErrors.length > 0) {
      setErrors(prev => ({ ...prev, files: fileErrors.join('. ') }));
    } else {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.files;
        return newErrors;
      });
    }
    
    setFiles(prev => [...prev, ...validFiles]);
    
    // Reset input
    e.target.value = '';
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
    if (errors.files) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.files;
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    // Validate form
    const validationErrors = validateRFQForm(formData);
    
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
      const result = await sendRFQEmail(formData as RFQFormData);
      
      if (result.success) {
        setFormState({
          isSubmitting: false,
          isSuccess: true,
          isError: false,
          successMessage: result.message,
        });
        
        // Reset form
        setFormData({ privacy_accepted: false, terms_accepted: false });
        setFiles([]);
        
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
        errorMessage: error instanceof Error ? error.message : 'Failed to submit requirement. Please try again.',
      });
      
      // Scroll to error message
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <PageHero
        subtitle="Post Your Requirement"
        title="Tell Us What You Need"
        description="Submit your engineering and industrial requirements. Our team will review your details and connect you with the right capabilities."
      />

      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto container-padding">
          
          {/* Success Message */}
          {formState.isSuccess && (
            <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6 mb-8 flex items-start space-x-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="font-bold text-green-900 text-lg mb-2">Requirement Submitted Successfully!</h3>
                <p className="text-green-800 whitespace-pre-line">{formState.successMessage}</p>
              </div>
            </div>
          )}

          {/* Error Message */}
          {formState.isError && (
            <div className="bg-red-50 border-2 border-red-500 rounded-lg p-6 mb-8 flex items-start space-x-3">
              <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="font-bold text-red-900 text-lg mb-2">Submission Failed</h3>
                <p className="text-red-800">{formState.errorMessage}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Section A: Requirement Category */}
            <div className="card">
              <h2 className="text-2xl font-bold text-primary-navy mb-6">Requirement Category</h2>
              
              <div>
                <label htmlFor="service_category" className="label">
                  Service Category <span className="text-red-600">*</span>
                </label>
                <select
                  id="service_category"
                  name="service_category"
                  value={formData.service_category || ''}
                  onChange={handleInputChange}
                  className={`input-field ${errors.service_category ? 'input-error' : ''}`}
                  disabled={formState.isSubmitting}
                >
                  <option value="">Select a service category...</option>
                  {serviceCategories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
                {errors.service_category && (
                  <p className="error-message">{errors.service_category}</p>
                )}
              </div>
            </div>

            {/* Section B: Requirement Details */}
            <div className="card">
              <h2 className="text-2xl font-bold text-primary-navy mb-6">Requirement Details</h2>
              
              <div className="space-y-6">
                {/* Project Title */}
                <div>
                  <label htmlFor="project_title" className="label">
                    Project Title (Optional)
                  </label>
                  <input
                    type="text"
                    id="project_title"
                    name="project_title"
                    value={formData.project_title || ''}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="e.g., Heat Exchanger Fabrication"
                    maxLength={100}
                    disabled={formState.isSubmitting}
                  />
                </div>

                {/* Requirement Description */}
                <div>
                  <label htmlFor="requirement_description" className="label">
                    Requirement Description <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="requirement_description"
                    name="requirement_description"
                    value={formData.requirement_description || ''}
                    onChange={handleInputChange}
                    className={`input-field h-32 ${errors.requirement_description ? 'input-error' : ''}`}
                    placeholder="Please describe your requirement in detail (minimum 50 characters)..."
                    disabled={formState.isSubmitting}
                  />
                  {errors.requirement_description && (
                    <p className="error-message">{errors.requirement_description}</p>
                  )}
                  <p className="text-sm text-text-grey mt-1">
                    {(formData.requirement_description || '').length} / 50 characters minimum
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Material Grade */}
                  <div>
                    <label htmlFor="material_grade" className="label">
                      Material Grade (Optional)
                    </label>
                    <input
                      type="text"
                      id="material_grade"
                      name="material_grade"
                      value={formData.material_grade || ''}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="e.g., SS316L, A36"
                      disabled={formState.isSubmitting}
                    />
                  </div>

                  {/* Quantity */}
                  <div>
                    <label htmlFor="quantity" className="label">
                      Quantity (Optional)
                    </label>
                    <input
                      type="text"
                      id="quantity"
                      name="quantity"
                      value={formData.quantity || ''}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="e.g., 5 units, 1000 kg"
                      disabled={formState.isSubmitting}
                    />
                  </div>
                </div>

                {/* Tolerance Requirements */}
                <div>
                  <label htmlFor="tolerance" className="label">
                    Tolerance Requirements (Optional)
                  </label>
                  <textarea
                    id="tolerance"
                    name="tolerance"
                    value={formData.tolerance || ''}
                    onChange={handleInputChange}
                    className="input-field h-24"
                    placeholder="Specify dimensional tolerances..."
                    disabled={formState.isSubmitting}
                  />
                </div>

                {/* Inspection/NDE Requirements */}
                <div>
                  <label htmlFor="inspection_requirements" className="label">
                    Inspection/NDE Requirements (Optional)
                  </label>
                  <textarea
                    id="inspection_requirements"
                    name="inspection_requirements"
                    value={formData.inspection_requirements || ''}
                    onChange={handleInputChange}
                    className="input-field h-24"
                    placeholder="e.g., RT, UT, PT requirements..."
                    disabled={formState.isSubmitting}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Target Delivery Date */}
                  <div>
                    <label htmlFor="target_delivery_date" className="label">
                      Target Delivery Date (Optional)
                    </label>
                    <input
                      type="date"
                      id="target_delivery_date"
                      name="target_delivery_date"
                      value={formData.target_delivery_date || ''}
                      onChange={handleInputChange}
                      className={`input-field ${errors.target_delivery_date ? 'input-error' : ''}`}
                      min={new Date().toISOString().split('T')[0]}
                      disabled={formState.isSubmitting}
                    />
                    {errors.target_delivery_date && (
                      <p className="error-message">{errors.target_delivery_date}</p>
                    )}
                  </div>

                  {/* Delivery Location */}
                  <div>
                    <label htmlFor="delivery_location" className="label">
                      Delivery Location (Optional)
                    </label>
                    <input
                      type="text"
                      id="delivery_location"
                      name="delivery_location"
                      value={formData.delivery_location || ''}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="e.g., Mumbai, India"
                      disabled={formState.isSubmitting}
                    />
                  </div>
                </div>

                {/* Additional Notes */}
                <div>
                  <label htmlFor="additional_notes" className="label">
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    id="additional_notes"
                    name="additional_notes"
                    value={formData.additional_notes || ''}
                    onChange={handleInputChange}
                    className="input-field h-24"
                    placeholder="Any additional information..."
                    disabled={formState.isSubmitting}
                  />
                </div>
              </div>
            </div>

            {/* Section C: Supporting Documents */}
            <div className="card">
              <h2 className="text-2xl font-bold text-primary-navy mb-4">Supporting Documents</h2>
              <p className="text-text-grey mb-6">
                You can select files here. Note: Please email technical drawings and large files directly to <a href="mailto:dice.ec.2020@gmail.com" className="text-primary-blue hover:underline font-medium">dice.ec.2020@gmail.com</a> with your reference number after submission.
              </p>
              
              <div>
                <label htmlFor="files" className="label">
                  Attach Files (Optional) - Max {maxFiles} files, {maxFileSize}MB each
                </label>
                <div className="mt-2">
                  <label
                    htmlFor="files"
                    className="flex items-center justify-center w-full px-4 py-6 border-2 border-dashed border-border-grey rounded-lg cursor-pointer hover:border-primary-blue transition-colors"
                  >
                    <div className="text-center">
                      <Upload className="w-8 h-8 text-text-grey mx-auto mb-2" />
                      <p className="text-sm text-text-grey">
                        <span className="text-primary-blue font-medium">Click to select files</span> or drag and drop
                      </p>
                      <p className="text-xs text-text-grey mt-1">
                        PDF, DWG, DXF, STEP, JPG, JPEG, PNG
                      </p>
                    </div>
                    <input
                      type="file"
                      id="files"
                      name="files"
                      multiple
                      accept=".pdf,.dwg,.dxf,.step,.jpg,.jpeg,.png"
                      onChange={handleFileChange}
                      className="hidden"
                      disabled={formState.isSubmitting || files.length >= maxFiles}
                    />
                  </label>
                </div>

                {errors.files && (
                  <p className="error-message">{errors.files}</p>
                )}

                {/* Selected Files List */}
                {files.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {files.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-bg-grey rounded-md">
                        <div className="flex-1">
                          <p className="text-sm font-medium text-primary-navy">{file.name}</p>
                          <p className="text-xs text-text-grey">{formatFileSize(file.size)}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className="text-red-600 hover:text-red-800 p-1"
                          disabled={formState.isSubmitting}
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Section D: Customer Details */}
            <div className="card">
              <h2 className="text-2xl font-bold text-primary-navy mb-6">Customer Details</h2>
              
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Company Name */}
                  <div>
                    <label htmlFor="company_name" className="label">
                      Company Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="company_name"
                      name="company_name"
                      value={formData.company_name || ''}
                      onChange={handleInputChange}
                      className={`input-field ${errors.company_name ? 'input-error' : ''}`}
                      placeholder="Your company name"
                      disabled={formState.isSubmitting}
                    />
                    {errors.company_name && (
                      <p className="error-message">{errors.company_name}</p>
                    )}
                  </div>

                  {/* Contact Person Name */}
                  <div>
                    <label htmlFor="from_name" className="label">
                      Contact Person Name <span className="text-red-600">*</span>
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
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Mobile Number */}
                  <div>
                    <label htmlFor="phone" className="label">
                      Mobile Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone || ''}
                      onChange={handleInputChange}
                      className={`input-field ${errors.phone ? 'input-error' : ''}`}
                      placeholder="+91-XXXXXXXXXX"
                      disabled={formState.isSubmitting}
                    />
                    {errors.phone && (
                      <p className="error-message">{errors.phone}</p>
                    )}
                  </div>

                  {/* Business Email */}
                  <div>
                    <label htmlFor="from_email" className="label">
                      Business Email <span className="text-red-600">*</span>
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
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* City */}
                  <div>
                    <label htmlFor="city" className="label">
                      City (Optional)
                    </label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city || ''}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="Your city"
                      disabled={formState.isSubmitting}
                    />
                  </div>

                  {/* Country */}
                  <div>
                    <label htmlFor="country" className="label">
                      Country <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="country"
                      name="country"
                      value={formData.country || ''}
                      onChange={handleInputChange}
                      className={`input-field ${errors.country ? 'input-error' : ''}`}
                      placeholder="Your country"
                      disabled={formState.isSubmitting}
                    />
                    {errors.country && (
                      <p className="error-message">{errors.country}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Section E: Confirmation */}
            <div className="card">
              <h2 className="text-2xl font-bold text-primary-navy mb-6">Confirmation</h2>
              
              <div className="space-y-4">
                {/* Privacy Policy */}
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="privacy_accepted"
                    name="privacy_accepted"
                    checked={formData.privacy_accepted || false}
                    onChange={handleInputChange}
                    className="mt-1"
                    disabled={formState.isSubmitting}
                  />
                  <label htmlFor="privacy_accepted" className="text-sm text-text-grey flex-1">
                    <span className="text-red-600">*</span> I have read and accept the{' '}
                    <a href="/privacy-policy" target="_blank" className="text-primary-blue hover:underline">
                      Privacy Policy
                    </a>
                  </label>
                </div>
                {errors.privacy_accepted && (
                  <p className="error-message ml-6">{errors.privacy_accepted}</p>
                )}

                {/* Terms of Service */}
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="terms_accepted"
                    name="terms_accepted"
                    checked={formData.terms_accepted || false}
                    onChange={handleInputChange}
                    className="mt-1"
                    disabled={formState.isSubmitting}
                  />
                  <label htmlFor="terms_accepted" className="text-sm text-text-grey flex-1">
                    <span className="text-red-600">*</span> I agree to the{' '}
                    <a href="/terms" target="_blank" className="text-primary-blue hover:underline">
                      Terms of Service
                    </a>
                  </label>
                </div>
                {errors.terms_accepted && (
                  <p className="error-message ml-6">{errors.terms_accepted}</p>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center">
              <button
                type="submit"
                disabled={formState.isSubmitting}
                className="btn-primary px-12 py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                {formState.isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <span>Submit Enquiry</span>
                )}
              </button>
            </div>

            <p className="text-center text-sm text-text-grey">
              Fields marked with <span className="text-red-600">*</span> are required
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
