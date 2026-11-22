import type { ContactFormData, RFQFormData, FormErrors } from '@/types/contact';

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Phone validation regex (international format)
const phoneRegex = /^[\d\s\-\+\(\)]+$/;

// Validate email format
export const validateEmail = (email: string): boolean => {
  return emailRegex.test(email);
};

// Validate phone number format
export const validatePhone = (phone: string): boolean => {
  if (!phone) return true; // Optional field
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
};

// Validate file type
export const validateFileType = (fileName: string, allowedTypes: string[]): boolean => {
  const extension = fileName.split('.').pop()?.toLowerCase();
  return extension ? allowedTypes.includes(extension) : false;
};

// Validate file size (in bytes)
export const validateFileSize = (size: number, maxSizeMB: number = 10): boolean => {
  const maxBytes = maxSizeMB * 1024 * 1024;
  return size <= maxBytes;
};

// Validate contact form
export const validateContactForm = (data: Partial<ContactFormData>): FormErrors => {
  const errors: FormErrors = {};
  
  // Name validation
  if (!data.from_name?.trim()) {
    errors.from_name = 'Name is required';
  } else if (data.from_name.trim().length < 2) {
    errors.from_name = 'Name must be at least 2 characters';
  }
  
  // Email validation
  if (!data.from_email?.trim()) {
    errors.from_email = 'Email is required';
  } else if (!validateEmail(data.from_email)) {
    errors.from_email = 'Please enter a valid email address';
  }
  
  // Phone validation (optional)
  if (data.phone && !validatePhone(data.phone)) {
    errors.phone = 'Please enter a valid phone number';
  }
  
  // Message validation
  if (!data.message?.trim()) {
    errors.message = 'Message is required';
  } else if (data.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters';
  }
  
  return errors;
};

// Validate RFQ form
export const validateRFQForm = (data: Partial<RFQFormData>): FormErrors => {
  const errors: FormErrors = {};
  
  // Company name
  if (!data.company_name?.trim()) {
    errors.company_name = 'Company name is required';
  }
  
  // Contact person name
  if (!data.from_name?.trim()) {
    errors.from_name = 'Contact person name is required';
  } else if (data.from_name.trim().length < 2) {
    errors.from_name = 'Name must be at least 2 characters';
  }
  
  // Mobile number
  if (!data.phone?.trim()) {
    errors.phone = 'Mobile number is required';
  } else if (!validatePhone(data.phone)) {
    errors.phone = 'Please enter a valid phone number';
  }
  
  // Email
  if (!data.from_email?.trim()) {
    errors.from_email = 'Email is required';
  } else if (!validateEmail(data.from_email)) {
    errors.from_email = 'Please enter a valid email address';
  }
  
  // Country
  if (!data.country?.trim()) {
    errors.country = 'Country is required';
  }
  
  // Service category
  if (!data.service_category) {
    errors.service_category = 'Please select a service category';
  }
  
  // Requirement description
  if (!data.requirement_description?.trim()) {
    errors.requirement_description = 'Requirement description is required';
  } else if (data.requirement_description.trim().length < 50) {
    errors.requirement_description = 'Please provide at least 50 characters describing your requirement';
  }
  
  // Target delivery date (if provided, must be future date)
  if (data.target_delivery_date) {
    const selectedDate = new Date(data.target_delivery_date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
      errors.target_delivery_date = 'Delivery date cannot be in the past';
    }
  }
  
  // Privacy acceptance
  if (!data.privacy_accepted) {
    errors.privacy_accepted = 'You must accept the privacy policy';
  }
  
  // Terms acceptance
  if (!data.terms_accepted) {
    errors.terms_accepted = 'You must accept the terms of service';
  }
  
  return errors;
};

// Check if form has errors
export const hasFormErrors = (errors: FormErrors): boolean => {
  return Object.keys(errors).length > 0;
};

// Format file size for display
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
};
