export interface ContactFormData {
  from_name: string;
  company_name?: string;
  from_email: string;
  phone?: string;
  country?: string;
  service_category?: string;
  subject?: string;
  message: string;
}

export interface RFQFormData {
  // Customer Details
  company_name: string;
  from_name: string;
  phone: string;
  from_email: string;
  city?: string;
  country: string;
  
  // Requirement Details
  service_category: string;
  project_title?: string;
  requirement_description: string;
  material_grade?: string;
  quantity?: string;
  tolerance?: string;
  inspection_requirements?: string;
  target_delivery_date?: string;
  delivery_location?: string;
  additional_notes?: string;
  
  // Acceptance
  privacy_accepted: boolean;
  terms_accepted: boolean;
}

export interface FormState {
  isSubmitting: boolean;
  isSuccess: boolean;
  isError: boolean;
  errorMessage?: string;
  successMessage?: string;
}

export interface FormErrors {
  [key: string]: string;
}

export interface FileAttachment {
  file: File;
  name: string;
  size: number;
  type: string;
}
