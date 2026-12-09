import emailjs from '@emailjs/browser';
import type { ContactFormData, RFQFormData } from '@/types/contact';

// In development, append the real failure reason to the user-facing message.
// Production visitors only ever see the generic message.
const withDevDetail = (message: string, error: unknown): string => {
  if (process.env.NODE_ENV === 'production') return message;
  const detail =
    error instanceof Error
      ? error.message
      : typeof error === 'object' && error !== null
        ? JSON.stringify(error)
        : String(error);
  return `${message} [dev detail: ${detail}]`;
};

// Initialize EmailJS with public key
const initEmailJS = () => {
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
  
  if (!publicKey) {
    console.error('EmailJS public key is not configured');
    return false;
  }
  
  emailjs.init(publicKey);
  return true;
};

// Send contact form email
export const sendContactEmail = async (formData: ContactFormData): Promise<{ success: boolean; message: string }> => {
  try {
    if (!initEmailJS()) {
      throw new Error('EmailJS is not properly configured. Please check environment variables.');
    }
    
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    
    if (!serviceId || !templateId) {
      throw new Error('EmailJS service or template ID is missing.');
    }
    
    // Send email
    const response = await emailjs.send(
      serviceId,
      templateId,
      {
        from_name: formData.from_name,
        company_name: formData.company_name || 'Not provided',
        from_email: formData.from_email,
        phone: formData.phone || 'Not provided',
        country: formData.country || 'Not provided',
        service_category: formData.service_category || 'General Enquiry',
        subject: formData.subject || 'General Enquiry',
        message: formData.message,
        reply_to: formData.from_email,
      }
    );
    
    if (response.status === 200) {
      return {
        success: true,
        message: 'Thank you for contacting us! We will get back to you within 24-48 business hours.'
      };
    } else {
      throw new Error('Failed to send email');
    }
  } catch (error) {
    console.error('EmailJS Error:', error);
    return {
      success: false,
      message: withDevDetail('We encountered an issue submitting your form. Please contact us directly at dice.ec.2020@gmail.com or call +91-7203050180.', error)
    };
  }
};

// Send RFQ form email
export const sendRFQEmail = async (formData: RFQFormData): Promise<{ success: boolean; message: string }> => {
  try {
    if (!initEmailJS()) {
      throw new Error('EmailJS is not properly configured. Please check environment variables.');
    }
    
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_RFQ_TEMPLATE_ID;
    
    if (!serviceId || !templateId) {
      throw new Error('EmailJS service or RFQ template ID is missing.');
    }
    
    // Send email
    const response = await emailjs.send(
      serviceId,
      templateId,
      {
        from_name: formData.from_name,
        company_name: formData.company_name,
        from_email: formData.from_email,
        phone: formData.phone,
        city: formData.city || 'Not provided',
        country: formData.country,
        service_category: formData.service_category,
        project_title: formData.project_title || 'Not provided',
        requirement_description: formData.requirement_description,
        material_grade: formData.material_grade || 'Not specified',
        quantity: formData.quantity || 'Not specified',
        tolerance: formData.tolerance || 'Not specified',
        inspection_requirements: formData.inspection_requirements || 'Not specified',
        delivery_location: formData.delivery_location || 'Not specified',
        target_delivery_date: formData.target_delivery_date || 'To be discussed',
        additional_notes: formData.additional_notes || 'None',
        reply_to: formData.from_email,
      }
    );
    
    if (response.status === 200) {
      const timestamp = new Date().toISOString();
      return {
        success: true,
        message: `Thank you for submitting your requirement!

We have received your enquiry and will review your requirement details.

Our team will contact you at ${formData.from_email} within 24-48 business hours.

Reference: ${timestamp}

Note: If you have technical drawings or supporting documents, please send them to dice.ec.2020@gmail.com with your reference number.`
      };
    } else {
      throw new Error('Failed to send email');
    }
  } catch (error) {
    console.error('EmailJS Error:', error);
    return {
      success: false,
      message: withDevDetail('We encountered an issue submitting your requirement. Please contact us directly at dice.ec.2020@gmail.com or call +91-7203050180.', error)
    };
  }
};

// Validate EmailJS configuration
export const validateEmailJSConfig = (): boolean => {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const contactTemplateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const rfqTemplateId = process.env.NEXT_PUBLIC_EMAILJS_RFQ_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
  
  return !!(serviceId && contactTemplateId && rfqTemplateId && publicKey);
};
