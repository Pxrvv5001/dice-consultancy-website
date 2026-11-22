# PRODUCT REQUIREMENTS DOCUMENT (PRD)
## DiCE Consultancy — Corporate Showcase Website

---

## DOCUMENT CONTROL

| **Field** | **Details** |
|-----------|-------------|
| **Project Name** | DiCE Consultancy Corporate Website |
| **Document Version** | 1.0 |
| **Date** | November 21, 2026 |
| **Project Type** | Production-Ready Corporate Showcase Website |
| **Author** | Development Team |
| **Status** | Approved for Development |

---

## EXECUTIVE SUMMARY

### Project Overview

This PRD defines the requirements for designing and developing a premium, production-ready corporate showcase website for **DiCE Consultancy**, an engineering-led industrial solutions consultancy operating through a partner network model.

### Business Context

DiCE Consultancy connects end customers with capable industrial vendors, specialist engineering partners, and reliable execution resources through one coordinated interface. The company operates an engineering-led, partner-network-based business model rather than owning manufacturing facilities directly.

### Project Goals

1. Create a professional digital presence that accurately represents DiCE's business model and capabilities
2. Establish credibility as an international engineering and industrial solutions consultancy
3. Generate quality enquiries through functional contact and requirement submission forms
4. Clearly communicate the value proposition of the partner-network coordination model
5. Showcase 11 distinct capability categories with detailed service descriptions
6. Provide seamless user experience across all devices and screen sizes

### Success Criteria

- Premium visual design matching international consultancy standards
- All 11 capability categories accurately represented with dedicated pages
- Functional EmailJS integration for enquiry submission
- Responsive design working flawlessly on desktop, tablet, and mobile
- Fast page load times (Lighthouse score >90)
- WCAG 2.2 AA accessibility compliance
- Production-ready codebase with proper structure and documentation
- Successful deployment capability

---

## 1. PRODUCT VISION AND STRATEGY

### 1.1 Vision Statement

To create the definitive digital showcase for DiCE Consultancy that establishes the company as a credible, professional, and technically competent engineering coordination partner capable of connecting customers with specialist industrial capabilities across India and Europe.

### 1.2 Mission

Build a premium corporate website that:
- Communicates complex B2B industrial services clearly
- Converts visitors into qualified enquiries
- Establishes trust and professional credibility
- Differentiates DiCE's partner-network model from traditional service providers
- Supports business development and customer acquisition efforts

### 1.3 Target Audience

#### Primary Audience
- **Industrial End Customers**: Manufacturing companies, EPC contractors, plant operators seeking engineering solutions, fabrication, precision manufacturing, specialized welding, or industrial supply chain services
- **Decision Makers**: Engineering managers, procurement managers, project managers, technical directors
- **Industries**: Oil & Gas, Energy, Nuclear, Renewable Energy, Food, Pharma, Industrial Manufacturing

#### Secondary Audience
- **Potential Partners**: Vendors and specialist service providers interested in collaboration
- **Skilled Professionals**: Engineers, welders, fitters, CAD designers seeking project opportunities

### 1.4 Value Proposition

**For End Customers:**
"Better access to capable suppliers, competitive pricing, and dependable execution without managing multiple vendor relationships."

**For the Market:**
"You Name It. We Connect It. — One coordinated interface to specialist industrial capabilities."

### 1.5 Competitive Differentiation

- **Partner Network Model**: Transparent coordination hub rather than claiming ownership of all capabilities
- **Engineering-Led Approach**: Technical requirement interpretation before commercial execution
- **Specialist Access**: Connection to exotic welding, precision manufacturing, and controlled environment capabilities
- **Flexible Sourcing**: Requirement-specific partner matching rather than one-size-fits-all solutions
- **International Coordination**: India-Europe collaboration model

---

## 2. SCOPE AND REQUIREMENTS

### 2.1 In Scope

#### Website Type
- Frontend-only corporate showcase website
- Static content with dynamic form functionality
- EmailJS-powered enquiry submission
- No backend, database, or authentication system

#### Pages and Routes
1. **Home** (`/`)
2. **About Us** (`/about`)
3. **Capabilities Overview** (`/capabilities`)
4. **Individual Capability Pages** (11 pages):
   - Engineering & CAD (`/capabilities/engineering-cad`)
   - Fabrication (`/capabilities/fabrication`)
   - Precision Manufacturing (`/capabilities/precision-manufacturing`)
   - Capex & Machineries (`/capabilities/capex-machineries`)
   - Supply Chain (`/capabilities/supply-chain`)
   - Surplus Materials (`/capabilities/surplus-materials`)
   - Exotic Material Welding (`/capabilities/exotic-welding`)
   - Skilled Manpower (`/capabilities/skilled-manpower`)
   - Controlled Environments (`/capabilities/controlled-environments`)
   - Technical Support (`/capabilities/technical-support`)
   - Other Categories (`/capabilities/other-categories`)
5. **Partner Ecosystem** (`/partner-ecosystem`)
6. **International Support** (`/international-support`)
7. **Quality & Safety** (`/quality-safety`)
8. **Contact** (`/contact`)
9. **Post Your Requirement** (`/post-requirement`)
10. **Privacy Policy** (`/privacy-policy`)
11. **Terms of Service** (`/terms`)

#### Core Features
- Professional navigation with mega-menu dropdown
- Responsive mobile navigation with hamburger menu
- Contact form with EmailJS integration
- Requirement submission form with EmailJS integration
- File attachment support (with size and type validation)
- Form validation and error handling
- Loading states and success/error feedback
- Smooth scroll animations
- Interactive ecosystem visualization
- SEO optimization
- Accessibility implementation

#### Technical Implementation
- Next.js 14+ with App Router
- React 18+ with TypeScript
- Tailwind CSS for styling
- Framer Motion for animations
- Lucide React for icons
- EmailJS for form submissions
- Next.js Image optimization
- Responsive design utilities

### 2.2 Out of Scope

The following are **explicitly excluded** from this project:

- Custom backend server
- Database (PostgreSQL, MySQL, MongoDB, etc.)
- Supabase or similar BaaS platforms
- User authentication and authorization
- Login/registration pages
- Admin dashboard
- Admin panel authentication
- Backend APIs
- Server-side enquiry management system
- Payment gateway integration
- E-commerce functionality
- User accounts
- Content management system (CMS)
- Blog or news section
- Server-side file storage
- Real-time chat functionality
- Analytics dashboard
- Custom backend email service

**Note**: EmailJS is the only external service integration required.

### 2.3 Assumptions

1. The 8-page DiCE Consultancy Capability Catalogue PDF is the authoritative source for all company information
2. Official company logo files will be provided
3. Client will provide or approve high-quality industrial imagery
4. Client will configure EmailJS service with appropriate templates
5. Client has access to email account: dice.ec.2020@gmail.com
6. Website will be deployed on Vercel, Netlify, or similar static hosting platform
7. Domain name and DNS configuration handled separately
8. SSL certificate managed by hosting platform
9. Client responsible for ongoing content updates post-launch
10. EmailJS free tier or paid plan configured by client

### 2.4 Constraints

#### Technical Constraints
- Frontend-only architecture (no custom backend)
- EmailJS service limitations (file size, rate limits)
- Browser compatibility: Modern browsers (last 2 versions)
- No server-side processing capability
- Client-side form validation only

#### Business Constraints
- All content must accurately reflect the catalogue
- No invented statistics, certifications, or project claims
- Partner relationships presented accurately without false endorsement claims
- No fabricated office locations or employee counts
- Contact information limited to provided email and phone

#### Design Constraints
- Must use official DiCE logo without alteration
- Brand color palette must be consistently applied
- Must maintain professional B2B industrial aesthetic
- Cannot appear as generic SaaS template

---

## 3. FUNCTIONAL REQUIREMENTS

### 3.1 Navigation System

#### FR-NAV-001: Main Navigation Bar
**Priority**: Critical  
**Description**: Fixed/sticky navigation bar appearing on all pages

**Requirements**:
- Display company logo (clickable, links to home)
- Show main menu items: Home, About Us, Capabilities (dropdown), Partner Ecosystem, International Support, Quality & Safety, Contact Us
- Include prominent "Post Your Requirement" CTA button
- Implement smooth scroll behavior
- Show active page indicator
- Support keyboard navigation
- Maintain visibility on scroll (sticky header)
- Render consistently across all pages

**Acceptance Criteria**:
- Logo links to homepage
- All navigation items functional
- Dropdown opens on hover/click
- Active state visually indicated
- Keyboard accessible (Tab, Enter, Escape)
- Mobile-responsive behavior

#### FR-NAV-002: Capabilities Mega Menu
**Priority**: Critical  
**Description**: Dropdown navigation showing all 11 capability categories

**Requirements**:
- Display all 11 service categories with icons/images
- Organize categories in logical groupings (3-4 columns)
- Show category title and brief description
- Link each item to respective capability page
- Implement hover states
- Close on outside click or Escape key
- Support touch interactions on mobile
- Accessible with screen readers

**Acceptance Criteria**:
- All 11 categories visible and clickable
- Hover states functional
- Links navigate to correct pages
- Closes appropriately
- Accessible markup (ARIA labels)
- Responsive layout adjustment

#### FR-NAV-003: Mobile Navigation
**Priority**: Critical  
**Description**: Hamburger menu for mobile and tablet devices

**Requirements**:
- Display hamburger icon on screens <1024px
- Slide-in or overlay menu panel
- Show all navigation items vertically
- Nested capabilities dropdown/accordion
- Include "Post Your Requirement" CTA
- Close button visible
- Prevent body scroll when open
- Smooth open/close animation
- Touch-optimized spacing

**Acceptance Criteria**:
- Opens and closes smoothly
- All menu items accessible
- Capabilities expand/collapse
- No horizontal overflow
- Touch targets minimum 44x44px
- Body scroll locked when open

#### FR-NAV-004: Footer Navigation
**Priority**: High  
**Description**: Comprehensive footer with navigation and contact information

**Requirements**:
- Company logo and brief description
- Main navigation links
- All capability category links
- Contact information (email, phone with mailto: and tel: links)
- Privacy Policy and Terms links
- Copyright notice
- Social media links (if applicable)
- Responsive multi-column layout

**Acceptance Criteria**:
- All links functional
- Email and phone clickable
- Consistent across all pages
- Responsive breakpoints working
- Readable typography

### 3.2 Content Pages

#### FR-PAGE-001: Homepage
**Priority**: Critical  
**Description**: Primary landing page showcasing company value proposition

**Requirements**:
1. **Hero Section**:
   - Large headline: "YOU NAME IT. WE CONNECT IT."
   - Supporting headline: "Your Requirement. Our Engineering. The Right Partner."
   - Descriptive copy explaining the business model
   - Two CTAs: "Post Your Requirement" (primary), "Explore Our Capabilities" (secondary)
   - High-quality industrial hero image
   - Entrance animation

2. **About DiCE Section**:
   - Heading: "Connecting Opportunities. Unlocking Value."
   - Company philosophy from catalogue
   - Explanation of partner-network model
   - CTA: "Learn More About Us"

3. **Industries Section**:
   - Grid of industry sectors (Oil & Gas, Energy, Nuclear, Renewable Energy, Food, Pharma, etc.)
   - Industry imagery or icons
   - Brief descriptions

4. **Capabilities Overview Section**:
   - Grid/card layout showing all 11 capabilities
   - Each with image, title, description, "Explore More" link
   - Scroll-triggered animations

5. **Philosophy Section**:
   - Four value propositions:
     - For End Customers
     - For Small Vendors
     - For Business Partners
     - For the Industry

6. **How DiCE Works Section**:
   - Five-step process visualization
   - Steps: Requirement → Technical Review → Partner Match → Execution → Delivery
   - Horizontal timeline (desktop), vertical (mobile)
   - Step animations

7. **Partner Ecosystem Visualization**:
   - Visual diagram showing coordination flow
   - Interactive or animated elements
   - Clear explanation of model

8. **Quality & Safety Section**:
   - Five principles: Safety, Quality, On-Time Delivery, Teamwork, Practical Innovation
   - Icon and description for each

9. **Final CTA Section**:
   - Heading: "Your Requirement Matters to Us."
   - Description and CTA button
   - Engaging background or imagery

**Acceptance Criteria**:
- All sections render correctly
- CTAs link to appropriate pages
- Animations trigger on scroll
- Responsive layouts function
- Content matches catalogue
- Images optimized and display properly

#### FR-PAGE-002: About Us Page
**Priority**: Critical  
**Description**: Detailed company information page

**Requirements**:
- Company introduction
- Business philosophy (from catalogue)
- Vision statement
- Mission statement
- Purpose statement
- Value proposition explanation
- Partner-led business model description
- Industry coverage
- Call-to-action section

**Acceptance Criteria**:
- All content accurate to catalogue
- No invented company history or statistics
- Clear explanation of partner model
- Engaging editorial layout
- Responsive design
- SEO metadata configured

#### FR-PAGE-003: Capabilities Overview Page
**Priority**: Critical  
**Description**: Landing page for all capabilities with links to individual service pages

**Requirements**:
- Page hero with title and description
- Grid or list layout of all 11 capabilities
- Each capability card includes:
  - Unique imagery
  - Title
  - Description
  - "Learn More" link to individual page
- Consistent visual design
- Breadcrumb navigation

**Acceptance Criteria**:
- All 11 capabilities displayed
- Links navigate to correct capability pages
- Imagery relevant and unique per category
- Responsive grid layout
- Breadcrumbs functional

#### FR-PAGE-004 to FR-PAGE-014: Individual Capability Pages (11 pages)
**Priority**: Critical  
**Description**: Dedicated page for each of 11 capability categories

**Common Requirements for All Capability Pages**:
- Page hero with capability name and tagline
- Introduction section
- Scope of capabilities
- Detailed service breakdown
- Relevant applications/use cases
- Supporting high-quality imagery
- Related services section
- "Post Your Requirement" CTA
- Breadcrumb navigation

**Specific Content by Capability**:

1. **Engineering & CAD** (`/capabilities/engineering-cad`):
   - Design & Modelling services
   - Analysis & Visualization
   - Manufacturing Data
   - Software expertise (AutoCAD, Siemens NX, Inventor, SolidWorks)
   - Workflow visualization

2. **Fabrication** (`/capabilities/fabrication`):
   - Process Equipment (pressure vessels, heat exchangers, skids)
   - Piping & Bends
   - Structural & PEB
   - Vendor associations (accurately presented)

3. **Precision Manufacturing** (`/capabilities/precision-manufacturing`):
   - CNC machining types
   - Cutting technologies (laser, plasma, waterjet)
   - Pipe preparation
   - High-tolerance components

4. **Capex & Machineries** (`/capabilities/capex-machineries`):
   - CNC-VMCs
   - Automation and robotics
   - Blasting/painting booths
   - Heat treatment furnaces
   - Clean rooms
   - Machinery sourcing

5. **Supply Chain** (`/capabilities/supply-chain`):
   - Forgings
   - Castings
   - Fasteners
   - Pipe fittings
   - Plates and pipes

6. **Surplus Materials** (`/capabilities/surplus-materials`):
   - Heading: "Don't Scrap It. Add Value to It."
   - Surplus materials recovery
   - Idle machinery redeployment
   - Value recovery services
   - Distinctive visual identity

7. **Exotic Material Welding** (`/capabilities/exotic-welding`):
   - Titanium welding
   - Super Duplex welding
   - High-integrity welding
   - Clean-room fabrication
   - Qualified welders

8. **Skilled Manpower** (`/capabilities/skilled-manpower`):
   - Welders, fitters, CAD designers
   - NDE personnel
   - Domestic and overseas deployment
   - Qualification documentation process

9. **Controlled Environments** (`/capabilities/controlled-environments`):
   - Temporary clean-room structures
   - Temperature control
   - Site execution
   - Critical assembly environments

10. **Technical Support** (`/capabilities/technical-support`):
    - CCTV & Security systems
    - Fire & Safety systems
    - IT & Instrumentation

11. **Other Categories** (`/capabilities/other-categories`):
    - Moulds
    - Surface Treatment
    - Packaging
    - Software
    - Product Development

**Acceptance Criteria**:
- Each capability has dedicated page file
- Content accurate to catalogue
- Unique imagery per page
- No content duplication
- Responsive layouts
- Proper internal linking
- SEO optimization

#### FR-PAGE-015: Partner Ecosystem Page
**Priority**: Critical  
**Description**: Explanation of DiCE's partner-network business model

**Requirements**:
- Heading: "One Interface. A Network of Capabilities."
- Explanation of coordination hub model
- Interactive ecosystem visualization diagram
- Flow: Customer → DiCE → Partner Network → Execution
- Partner capability domains listed
- Benefits explanation for each stakeholder
- Clear distinction between DiCE coordination and partner execution

**Acceptance Criteria**:
- Business model clearly explained
- Visual diagram functional and engaging
- No false claims of owned facilities
- Partner relationships accurately represented
- Responsive design

#### FR-PAGE-016: International Support Page
**Priority**: High  
**Description**: India-Europe collaboration model explanation

**Requirements**:
- Heading: "Connecting Capabilities Across Borders."
- India operations: Engineering, requirement interpretation, sourcing coordination
- Europe collaboration: Vendor collaboration, site installation, manpower deployment
- Visual representation of collaboration model
- No invented office locations or unrestricted international coverage claims

**Acceptance Criteria**:
- Geographic scope accurately presented
- Visual diagram clear and professional
- No false claims about physical presence
- Content aligned with catalogue

#### FR-PAGE-017: Quality & Safety Page
**Priority**: High  
**Description**: Quality principles and safety commitment

**Requirements**:
- Five principles clearly presented:
  1. Safety (zero tolerance for unsafe environments)
  2. Quality (adherence to inspection/NDE standards)
  3. On-Time Delivery
  4. Teamwork (DiCE-partner collaboration)
  5. Practical Innovation
- Explanation of project-specific quality planning
- No invented ISO certifications or regulatory approvals

**Acceptance Criteria**:
- Five principles visually distinct
- Descriptions accurate and credible
- No false certification claims
- Professional visual treatment

#### FR-PAGE-018: Contact Page
**Priority**: Critical  
**Description**: Contact information and contact form

**Requirements**:
- Company name and introduction
- Email: dice.ec.2020@gmail.com (clickable mailto: link)
- Phone: +91-7203050180 (clickable tel: link)
- Functional contact form (see FR-FORM-001)
- "Post Your Requirement" CTA
- No physical address (if not provided)

**Acceptance Criteria**:
- Email and phone links functional
- Contact form working
- No invented address
- Professional layout

#### FR-PAGE-019: Post Your Requirement Page
**Priority**: Critical  
**Description**: Comprehensive requirement submission form

(See Section 3.3 Form Requirements for detailed specifications)

#### FR-PAGE-020: Privacy Policy Page
**Priority**: Medium  
**Description**: Privacy policy information

**Requirements**:
- Accurate description of data handling
- EmailJS transmission explanation
- No claims about database storage, user accounts, or analytics unless actually implemented
- Legal disclaimer for client review
- Last updated date
- Contact information for privacy inquiries

**Acceptance Criteria**:
- Reflects actual website behavior
- No false claims about data practices
- Readable formatting
- Legal review pending

#### FR-PAGE-021: Terms of Service Page
**Priority**: Medium  
**Description**: Terms of service and usage terms

**Requirements**:
- Website usage terms
- Service scope description
- Limitation of liability
- Intellectual property notice
- Contact information
- Legal disclaimer for client review

**Acceptance Criteria**:
- Reflects actual business model
- Professional legal language
- Readable formatting
- Legal review pending

### 3.3 Form Requirements

#### FR-FORM-001: Contact Form
**Priority**: Critical  
**Description**: Simple contact form on /contact page

**Form Fields**:
1. **Full Name** (required, text)
2. **Company Name** (optional, text)
3. **Email** (required, email validation)
4. **Phone** (optional, phone format validation)
5. **Country** (optional, text or dropdown)
6. **Service Category** (optional, dropdown - all 11 capabilities)
7. **Subject** (optional, text)
8. **Message** (required, textarea, min 10 characters)

**Validation Requirements**:
- Required fields marked with asterisk
- Real-time or on-blur validation
- Email format validation
- Phone number format validation (international formats)
- Minimum/maximum character limits
- Field-specific error messages

**Submission Requirements**:
- Validate all fields before submission
- Disable submit button while submitting
- Show loading state during submission
- Send via EmailJS to configured template
- Display success message on confirmed EmailJS success
- Display error message on failure
- Preserve form data on failure
- Clear form on success
- Prevent duplicate submissions (debounce)

**EmailJS Template Variables**:
```
{{from_name}}
{{company_name}}
{{from_email}}
{{phone}}
{{country}}
{{subject}}
{{service_category}}
{{message}}
```

**Acceptance Criteria**:
- All fields render correctly
- Validation works for each field
- Error messages clear and helpful
- EmailJS integration functional
- Success/error states display correctly
- Form resets after success
- No console errors
- Accessible (ARIA labels, keyboard navigation)

#### FR-FORM-002: Post Your Requirement Form
**Priority**: Critical  
**Description**: Comprehensive RFQ (Request for Quotation) form on /post-requirement page

**Form Sections and Fields**:

**Section A: Requirement Category**
1. **Service Category** (required, dropdown)
   - Options: All 11 capability categories
   - Single selection

**Section B: Requirement Details**
2. **Project Title** (optional, text, max 100 chars)
3. **Requirement Description** (required, textarea, min 50 chars)
4. **Material Grade** (optional, text)
5. **Quantity** (optional, number)
6. **Tolerance Requirements** (optional, textarea)
7. **Inspection/NDE Requirements** (optional, textarea)
8. **Target Delivery Date** (optional, date picker, future dates only)
9. **Delivery Location** (optional, text)
10. **Additional Notes** (optional, textarea)

**Section C: Supporting Documents**
11. **File Attachments** (optional, multiple files)
    - Allowed formats: PDF, DWG, DXF, STEP, JPG, JPEG, PNG
    - Maximum 5 files
    - Maximum 10 MB per file
    - Display file size validation error if exceeded
    - Show selected files with remove option
    - **Critical**: Verify EmailJS attachment support limitations
    - If attachments cannot be reliably delivered, display alternative contact instruction

**Section D: Customer Details**
12. **Company Name** (required, text)
13. **Contact Person Full Name** (required, text)
14. **Mobile Number** (required, phone validation)
15. **Business Email** (required, email validation)
16. **City** (optional, text)
17. **Country** (required, text or dropdown)

**Section E: Confirmation**
18. **Privacy Policy Acceptance** (required, checkbox with link)
19. **Terms of Service Acceptance** (required, checkbox with link)

**Validation Requirements**:
- All required fields validated
- Email format validation
- Phone number format validation (international)
- Date validation (no past dates)
- File type validation (allowed extensions only)
- File size validation (per file and total)
- File count validation (max 5)
- Checkbox validation (both must be checked)
- Character limits enforced
- Real-time validation feedback

**Submission Requirements**:
- Comprehensive field validation before submission
- Disable submit button while processing
- Show clear loading indicator
- Send via EmailJS to RFQ template
- Handle attachments appropriately (or provide alternative if unsupported)
- Display detailed success message
- Display detailed error message with guidance
- Preserve all form data on failure
- Clear all fields on success
- Prevent duplicate submissions
- Log submission attempts for debugging

**EmailJS RFQ Template Variables**:
```
{{from_name}}
{{company_name}}
{{from_email}}
{{phone}}
{{city}}
{{country}}
{{service_category}}
{{project_title}}
{{requirement_description}}
{{material_grade}}
{{quantity}}
{{tolerance}}
{{inspection_requirements}}
{{delivery_location}}
{{target_delivery_date}}
{{additional_notes}}
```

**File Attachment Handling**:
- **IF EmailJS supports attachments AND configured properly**:
  - Encode files appropriately
  - Send with form submission
  - Confirm delivery in success message
  
- **IF EmailJS does NOT reliably support attachments**:
  - Allow file selection for UX
  - Display clear message: "Files selected. Please email attachments separately to dice.ec.2020@gmail.com or mention them in your requirement description."
  - Never falsely report successful attachment delivery

**Success Message**:
```
"Thank you for submitting your requirement!

We have received your enquiry and will review your requirement details.

Our team will contact you at [email] within 24-48 business hours.

Reference: [timestamp or ID]

[If attachments not sent]: Please send any technical drawings or supporting documents to dice.ec.2020@gmail.com with your reference number."
```

**Error Handling**:
- Network errors: "Unable to submit your requirement. Please check your internet connection and try again."
- EmailJS errors: "We encountered an issue submitting your form. Please contact us directly at dice.ec.2020@gmail.com or call +91-7203050180."
- Validation errors: Specific field-level messages
- File errors: "File [filename] exceeds 10MB limit" or "Only PDF, DWG, DXF, STEP, and image files are allowed"

**Acceptance Criteria**:
- Form renders with clear section organization
- All field types function correctly
- Validation prevents invalid submissions
- File selection works with proper feedback
- EmailJS integration sends enquiry
- Attachment handling documented and tested
- Success message accurate and helpful
- Error messages clear and actionable
- Form preserves data on error
- Form clears on success
- Accessible (labels, ARIA, keyboard nav)
- Responsive on all screen sizes
- No false positive success messages

### 3.4 EmailJS Integration

#### FR-EMAIL-001: EmailJS Service Configuration
**Priority**: Critical  
**Description**: Configure EmailJS for reliable email delivery

**Requirements**:
- Install official `@emailjs/browser` package
- Create centralized EmailJS utility in `src/lib/emailjs.ts`
- Environment variable configuration:
  - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
  - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` (contact form)
  - `NEXT_PUBLIC_EMAILJS_RFQ_TEMPLATE_ID` (RFQ form)
  - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
- Never hardcode credentials in code
- Support separate templates for contact and RFQ forms
- Recipient email configured in EmailJS dashboard: dice.ec.2020@gmail.com
- Visitor cannot modify destination email

**Acceptance Criteria**:
- EmailJS package installed correctly
- Utility functions exported and reusable
- Environment variables properly configured
- No credentials in version control
- Both form types supported
- Recipient email secure

#### FR-EMAIL-002: Email Template Configuration
**Priority**: Critical  
**Description**: Configure EmailJS templates with proper variable mapping

**Contact Form Template Requirements**:
- Service name: Contact Enquiry
- Subject line: "New Contact Enquiry from DiCE Website"
- Template includes all contact form variables
- Readable HTML email format
- Reply-to set to customer email
- Professional email formatting

**RFQ Form Template Requirements**:
- Service name: Requirement Submission
- Subject line: "New Requirement Submission - [Service Category]"
- Template includes all RFQ form variables
- Structured HTML layout with clear sections
- Reply-to set to customer email
- Professional formatting with company branding

**Acceptance Criteria**:
- Templates created in EmailJS dashboard
- Variable names match form field names exactly
- HTML email renders correctly
- Reply-to functionality works
- Professional appearance
- All form data captured

#### FR-EMAIL-003: Form Submission Logic
**Priority**: Critical  
**Description**: Implement reliable form submission with error handling

**Requirements**:
- TypeScript types for form data (`src/types/contact.ts`)
- Custom hook for form state management (`src/hooks/useContactForm.ts`)
- Loading state management
- Error state management
- Success state management
- Prevent duplicate submissions (debounce/disable)
- Network error handling
- EmailJS error handling
- User-friendly error messages
- Never expose technical errors to user
- Clear success confirmation
- Form reset on success
- Data preservation on error

**Acceptance Criteria**:
- Form submits successfully with valid data
- Loading state prevents multiple submissions
- Error messages clear and helpful
- Success message confirms submission
- Form behaves correctly after success/error
- No technical details exposed
- TypeScript type safety maintained

#### FR-EMAIL-004: Security and Anti-Abuse
**Priority**: High  
**Description**: Implement security measures for form submissions

**Requirements**:
- Use only EmailJS public key in client code
- Never expose private credentials
- Configure allowed domains in EmailJS dashboard
- Implement honeypot field (hidden from users, caught by bots)
- Client-side rate limiting (e.g., one submission per 60 seconds)
- Disable submit button after successful submission
- Consider CAPTCHA if EmailJS supports it
- Do not claim backend rate limiting exists

**Acceptance Criteria**:
- No credentials in client code
- Allowed domains configured
- Honeypot field functional
- Rate limiting prevents spam
- Security measures don't harm UX
- Documentation includes security setup

### 3.5 SEO and Metadata

#### FR-SEO-001: Page Metadata
**Priority**: High  
**Description**: Implement comprehensive SEO metadata for all pages

**Requirements**:
- Unique page titles (50-60 characters optimal)
- Unique meta descriptions (150-160 characters optimal)
- Canonical URLs
- Open Graph metadata (og:title, og:description, og:image, og:url, og:type)
- Twitter Card metadata
- Robots meta tags where appropriate
- Language declaration (lang="en")
- Character encoding (UTF-8)
- Viewport meta tag
- Favicon and app icons

**Title Tag Format**:
```
[Page Name] | DiCE Consultancy - Engineering & Industrial Solutions
```

**Acceptance Criteria**:
- Every page has unique title
- Every page has unique description
- OG tags configured for social sharing
- Preview in social media debuggers
- No duplicate metadata
- Character limits respected

#### FR-SEO-002: Semantic HTML and Structure
**Priority**: High  
**Description**: Use proper semantic HTML for SEO and accessibility

**Requirements**:
- Proper heading hierarchy (H1 → H2 → H3, no skipping)
- One H1 per page
- Semantic elements: `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`
- Meaningful link text (avoid "click here")
- Descriptive alt text for all images
- Structured data where appropriate (Organization, BreadcrumbList)
- Clean URL structure (lowercase, hyphens, descriptive)

**Acceptance Criteria**:
- HTML validation passes
- Heading hierarchy correct
- Semantic markup used throughout
- Alt text present and descriptive
- URLs clean and descriptive

#### FR-SEO-003: Technical SEO
**Priority**: High  
**Description**: Implement technical SEO best practices

**Requirements**:
- Generate XML sitemap
- Create robots.txt file
- Implement breadcrumb navigation
- Proper internal linking structure
- Clean URL structure (no query parameters for pages)
- Fast page load times (optimize images, minimize JS)
- Mobile-friendly (responsive design)
- HTTPS (handled by hosting platform)
- 404 page customized

**Sitemap Pages**:
- All main pages
- All capability pages
- Appropriate priority and changefreq values

**Robots.txt**:
```
User-agent: *
Allow: /
Disallow: /api/

Sitemap: https://[domain]/sitemap.xml
```

**Acceptance Criteria**:
- Sitemap generated and accessible
- Robots.txt configured correctly
- Breadcrumbs on all appropriate pages
- Internal links functional
- 404 page customized
- No broken links

#### FR-SEO-004: Target Keywords
**Priority**: Medium  
**Description**: Natural integration of relevant search terms

**Target Keywords** (for content integration, not stuffing):
- Engineering consultancy
- Industrial engineering solutions
- CAD drafting and 3D modelling
- Industrial fabrication services
- Pressure vessel fabrication
- CNC machining services
- Precision manufacturing
- Industrial machinery sourcing
- Industrial supply chain management
- Surplus industrial materials
- Titanium welding
- Super duplex welding
- Exotic material welding
- Skilled industrial manpower
- Clean room fabrication
- Industrial technical support
- Partner network model
- Engineering coordination services

**Acceptance Criteria**:
- Keywords naturally integrated
- No keyword stuffing
- Content reads naturally
- Relevant to page content

### 3.6 Accessibility

#### FR-A11Y-001: WCAG 2.2 AA Compliance
**Priority**: High  
**Description**: Ensure website meets WCAG 2.2 Level AA standards

**Requirements**:
- Keyboard navigation for all interactive elements
- Visible focus indicators (outline or custom styling)
- Color contrast ratio minimum 4.5:1 for normal text
- Color contrast ratio minimum 3:1 for large text
- Color not sole indicator of information
- Form labels associated with inputs
- Error identification and suggestions
- Skip to main content link
- Descriptive link text
- Alt text for images (decorative images: alt="")
- Proper heading hierarchy
- ARIA labels where appropriate
- Screen reader testing
- No keyboard traps
- Sufficient target sizes (44x44px minimum for touch)
- Resizable text (up to 200% without loss of functionality)

**Acceptance Criteria**:
- Automated accessibility scan passes (Lighthouse, axe)
- Keyboard navigation fully functional
- Focus indicators visible
- Color contrast meets standards
- Screen reader testing completed
- Forms fully accessible
- WCAG 2.2 AA checklist verified

#### FR-A11Y-002: Assistive Technology Support
**Priority**: High  
**Description**: Ensure compatibility with assistive technologies

**Requirements**:
- Semantic HTML elements
- ARIA landmarks: banner, navigation, main, contentinfo
- ARIA labels for icon buttons
- ARIA expanded state for dropdowns
- ARIA live regions for dynamic content (form errors, success messages)
- Descriptive page titles
- Language of page declared
- Accessible forms (labels, fieldsets, legends)
- Accessible modals (focus trap, Escape key)
- Skip navigation link

**Acceptance Criteria**:
- Screen reader navigation logical
- ARIA attributes appropriate
- Live regions announce changes
- Modals accessible
- Skip link functional

#### FR-A11Y-003: Reduced Motion Support
**Priority**: Medium  
**Description**: Respect user's motion preferences

**Requirements**:
- Detect `prefers-reduced-motion` media query
- Reduce or disable animations for users with motion sensitivity
- Maintain functionality without animations
- Apply to all Framer Motion animations
- Apply to CSS transitions and animations

**Acceptance Criteria**:
- Reduced motion setting respected
- Animations disabled or minimized appropriately
- No functionality lost
- User experience still cohesive

### 3.7 Performance

#### FR-PERF-001: Page Load Performance
**Priority**: High  
**Description**: Optimize for fast page load times

**Requirements**:
- Lighthouse Performance score >90
- First Contentful Paint (FCP) <1.8s
- Largest Contentful Paint (LCP) <2.5s
- Total Blocking Time (TBT) <200ms
- Cumulative Layout Shift (CLS) <0.1
- Image optimization (WebP/AVIF, lazy loading)
- Code splitting (automatic with Next.js App Router)
- Minimize JavaScript bundle size
- Font optimization (font-display: swap)
- Minimize unused CSS
- Leverage browser caching
- CDN delivery (via hosting platform)

**Acceptance Criteria**:
- Lighthouse scores meet targets
- Core Web Vitals pass
- Images optimized and lazy-loaded
- No unnecessary JavaScript
- Font loading optimized

#### FR-PERF-002: Image Optimization
**Priority**: High  
**Description**: Optimize all images for web delivery

**Requirements**:
- Use Next.js Image component for all images
- Provide appropriate sizes and srcset
- Lazy load below-the-fold images
- Eager load hero images
- Convert to WebP or AVIF where supported
- Compress images (80-85% quality)
- Provide appropriate dimensions
- Use placeholder (blur or color)
- Alt text for all images

**Acceptance Criteria**:
- All images use Next/Image component
- Lazy loading functional
- Format optimization working
- No layout shift from images
- Appropriate file sizes

### 3.8 Responsive Design

#### FR-RESP-001: Breakpoint Strategy
**Priority**: Critical  
**Description**: Define and implement responsive breakpoints

**Breakpoints**:
- Mobile: <640px
- Tablet: 640px - 1023px
- Desktop: 1024px - 1279px
- Large Desktop: ≥1280px

**Requirements**:
- Use Tailwind CSS breakpoint utilities
- Mobile-first approach
- Test on multiple devices and browsers
- No horizontal scrolling
- Touch-friendly on mobile/tablet (44x44px minimum)
- Readable typography at all sizes
- Appropriate image sizing
- Functional navigation at all breakpoints

**Acceptance Criteria**:
- All pages functional on mobile
- All pages functional on tablet
- All pages functional on desktop
- No horizontal overflow
- Touch targets appropriate size
- Typography readable

#### FR-RESP-002: Mobile Navigation
**Priority**: Critical  
**Description**: Optimize navigation for mobile devices

(See FR-NAV-003 for detailed requirements)

#### FR-RESP-003: Form Responsiveness
**Priority**: Critical  
**Description**: Ensure forms work perfectly on all devices

**Requirements**:
- Single column layout on mobile
- Appropriate input types (email, tel, date)
- Touch-optimized form controls
- Sufficient spacing between fields
- Readable error messages
- Visible submit button
- No horizontal scrolling
- File upload functional on mobile

**Acceptance Criteria**:
- Forms usable on mobile devices
- Input types trigger correct keyboards
- No layout issues
- All interactions functional

---

## 4. NON-FUNCTIONAL REQUIREMENTS

### 4.1 Performance Requirements

| **Metric** | **Target** | **Measurement** |
|------------|------------|-----------------|
| Page Load Time | <3 seconds | Google PageSpeed Insights |
| Lighthouse Performance | >90 | Lighthouse CI |
| First Contentful Paint | <1.8s | Lighthouse |
| Largest Contentful Paint | <2.5s | Lighthouse |
| Total Blocking Time | <200ms | Lighthouse |
| Cumulative Layout Shift | <0.1 | Lighthouse |
| Time to Interactive | <3.5s | Lighthouse |

### 4.2 Accessibility Requirements

| **Standard** | **Level** | **Compliance** |
|--------------|-----------|----------------|
| WCAG | 2.2 Level AA | Required |
| Keyboard Navigation | Full Support | Required |
| Screen Reader | Compatible | Required |
| Color Contrast | 4.5:1 (normal text) | Required |
| Focus Indicators | Visible | Required |

### 4.3 Browser Compatibility

**Supported Browsers** (last 2 versions):
- Google Chrome
- Mozilla Firefox
- Safari (macOS and iOS)
- Microsoft Edge
- Samsung Internet

**Mobile Browsers**:
- Chrome (Android)
- Safari (iOS)

**Minimum Requirements**:
- JavaScript enabled
- Cookies enabled (for EmailJS)
- Modern CSS support (Grid, Flexbox)

### 4.4 Security Requirements

| **Requirement** | **Implementation** |
|-----------------|-------------------|
| HTTPS | Enforced via hosting platform |
| Credentials | Never in client code |
| Environment Variables | NEXT_PUBLIC_ prefix for client-side |
| EmailJS Security | Public key only, allowed domains configured |
| Form Security | Honeypot, client-side rate limiting |
| XSS Prevention | React automatic escaping |
| CSRF | Not applicable (no server sessions) |
| Dependency Security | Regular updates, npm audit |

### 4.5 Maintainability Requirements

**Code Quality**:
- TypeScript strict mode enabled
- ESLint configuration
- Prettier for formatting
- Consistent naming conventions
- Meaningful component names
- Proper file organization
- Comprehensive comments for complex logic
- Self-documenting code preferred

**Documentation**:
- README with setup instructions
- EmailJS configuration guide
- Environment variable documentation
- Deployment guide
- Component documentation where needed
- Code comments for complex sections

**Version Control**:
- Git repository with meaningful commits
- .gitignore configured properly
- No credentials in repository
- Feature branch workflow recommended

### 4.6 Scalability Considerations

**Content Scalability**:
- Easy to add new capability categories
- Easy to update existing content
- Modular component structure
- Data-driven content where possible

**Technical Scalability**:
- Static site (infinite scalability via CDN)
- No database bottlenecks
- EmailJS handles email delivery
- Image optimization via Next.js
- Cacheable assets

**Limitations**:
- EmailJS rate limits (varies by plan)
- File attachment size limits
- Client-side processing only

---

## 5. DESIGN REQUIREMENTS

### 5.1 Brand Identity

#### Brand Colors

**Primary Palette**:
```css
--primary-navy: #09264B
--deep-navy: #071B35
--primary-blue: #0876D1
--electric-blue: #168DE2
--light-blue: #EAF4FC
--white: #FFFFFF
```

**Neutral Palette**:
```css
--bg-grey: #F5F7FA
--text-grey: #5E6B7A
--border-grey: #E2E8F0
```

**Usage**:
- Primary Navy: Headings, primary navigation, footer background
- Deep Navy: Accent elements, hover states
- Primary Blue: CTAs, links, active states
- Electric Blue: Secondary CTAs, hover states
- Light Blue: Backgrounds, subtle highlights
- White: Main backgrounds, text on dark
- BG Grey: Alternate section backgrounds
- Text Grey: Body text, secondary information
- Border Grey: Dividers, borders, subtle separators

#### Typography

**Recommended Font Families**:
1. Manrope (preferred)
2. Inter
3. Plus Jakarta Sans

**Fallback**: Sans-serif system fonts

**Type Scale**:
```
H1: 48-72px (desktop), 32-40px (mobile)
H2: 36-48px (desktop), 28-32px (mobile)
H3: 28-36px (desktop), 24-28px (mobile)
H4: 24-28px (desktop), 20-24px (mobile)
H5: 20-24px (desktop), 18-20px (mobile)
H6: 18-20px (desktop), 16-18px (mobile)
Body: 16-18px
Small: 14-16px
```

**Font Weights**:
- Regular: 400
- Medium: 500
- Semibold: 600
- Bold: 700

**Line Heights**:
- Headings: 1.2-1.3
- Body: 1.6-1.8
- Small: 1.5

#### Logo Usage

**Requirements**:
- Use official DiCE Consultancy logo
- Preserve original proportions
- Do not distort, recolor, or recreate
- Minimum size: 150px width
- Clear space around logo
- High-resolution version for retina displays

**Placement**:
- Header: Top left, white or original colors on navy
- Footer: Grayscale or original colors
- Favicon: Simplified icon version

### 5.2 Visual Design Direction

**Aesthetic**: Premium international industrial consultancy

**Design Characteristics**:
- Strong editorial typography
- High-quality industrial imagery
- Sophisticated whitespace usage
- Structured, grid-based layouts
- Subtle blue accents throughout
- Clean visual hierarchy
- Modern, professional navigation
- Refined micro-animations
- Consistent spacing system
- Premium section transitions
- Minimal decorative elements
- Content-focused design

**Avoid**:
- Generic SaaS templates
- Excessive gradients
- Over-rounded cards (subtle radius okay)
- Glassmorphism effects
- Random geometric shapes
- Gratuitous animation
- Repetitive stock imagery
- AI-generated generic illustrations
- Fake statistics or testimonials
- Overcrowded sections
- Unnecessary UI elements
- Consumer-oriented aesthetics

**Design Inspiration**: 
Industrial excellence, engineering precision, professional consultancy, international business credibility

### 5.3 Component Design Standards

#### Buttons

**Primary Button**:
- Background: Primary Blue (#0876D1)
- Text: White
- Hover: Electric Blue (#168DE2)
- Padding: 12px 32px (desktop), 10px 24px (mobile)
- Border radius: 4-6px
- Font weight: 600
- Transition: 0.2s ease

**Secondary Button**:
- Background: Transparent
- Border: 2px solid Primary Blue
- Text: Primary Blue
- Hover: Background Primary Blue, Text White
- Same dimensions as primary

**Text Link**:
- Color: Primary Blue
- Underline: None (or subtle)
- Hover: Electric Blue, underline

#### Cards

**Service Card**:
- Background: White
- Border: 1px solid Border Grey
- Border radius: 8px
- Padding: 24-32px
- Shadow: Subtle (0 2px 8px rgba(0,0,0,0.08))
- Hover: Slight elevation increase
- Image: Top or left
- Title: H3 or H4
- Description: Body text
- CTA: Text link or button

#### Forms

**Input Fields**:
- Border: 1px solid Border Grey
- Border radius: 4px
- Padding: 12px 16px
- Focus: Border Primary Blue, subtle shadow
- Error: Border red, error message below
- Label: Above field, font weight 500

**Dropdown**:
- Same styling as input
- Down arrow icon
- Custom styling preferred over default browser

**Textarea**:
- Same styling as input
- Minimum height: 120px
- Resizable vertical

**Checkbox/Radio**:
- Custom styling matching brand colors
- Clear focus state
- Associated label clickable

### 5.4 Spacing System

**Base Unit**: 4px

**Spacing Scale** (Tailwind default):
- 1: 4px
- 2: 8px
- 3: 12px
- 4: 16px
- 5: 20px
- 6: 24px
- 8: 32px
- 10: 40px
- 12: 48px
- 16: 64px
- 20: 80px
- 24: 96px
- 32: 128px

**Section Spacing**:
- Between sections: 80-128px (desktop), 48-64px (mobile)
- Within sections: 32-64px
- Between elements: 16-32px

### 5.5 Animation Guidelines

**Principles**:
- Purposeful: Animations should guide attention or provide feedback
- Subtle: Not distracting or overwhelming
- Performance: No janky animations, 60fps target
- Accessible: Respect prefers-reduced-motion

**Common Animations**:
- Fade in on scroll
- Slide in from bottom/side
- Hover scale (1.02-1.05)
- Button hover transitions
- Navigation transitions
- Page transitions (optional)
- Loading spinners
- Success/error feedback

**Timing**:
- Fast: 0.15-0.2s (micro-interactions)
- Medium: 0.3-0.4s (standard transitions)
- Slow: 0.5-0.7s (page transitions, reveals)

**Easing**:
- Ease-out: Elements entering (start fast, end slow)
- Ease-in: Elements exiting (start slow, end fast)
- Ease-in-out: State changes

### 5.6 Imagery Requirements

**Image Types Needed**:
1. Hero images (large, high-impact industrial scenes)
2. Capability category images (specific to each service)
3. Industry sector images
4. Process/workflow imagery
5. Team/people images (if applicable)
6. Partner ecosystem visual assets
7. Quality/safety imagery

**Image Specifications**:
- Format: JPEG, PNG, WebP, or AVIF
- Resolution: 2x for retina displays
- Optimization: Compressed for web
- Aspect ratios: Consistent within each section
- Subject matter: Relevant industrial/engineering content

**Content Guidelines**:
- Use actual DiCE or approved partner photos if available
- Commercial-use stock photography acceptable
- Avoid repetitive imagery across pages
- Relevant to section content
- Professional quality
- Diverse representation where people shown

**Alt Text**:
- Descriptive and specific
- Include relevant context
- Not "image of" or "picture of"
- Empty alt for decorative images

### 5.7 Iconography

**Icon Library**: Lucide React

**Icon Usage**:
- Consistent size within sections
- Color: Match surrounding text or brand colors
- Clear meaning (industry-standard icons)
- Supplementary to text, not replacing

**Common Icons Needed**:
- Menu (hamburger)
- Close (X)
- Chevron down (dropdowns)
- Arrow right (CTAs)
- Check (success states)
- X (error states)
- Upload (file inputs)
- Email
- Phone
- Location (if applicable)
- Industry/capability icons

---

## 6. TECHNICAL ARCHITECTURE

### 6.1 Technology Stack

#### Frontend Framework
- **Next.js 14+** with App Router
  - File-based routing
  - Server Components by default
  - Client Components where interactivity needed
  - Built-in Image optimization
  - Metadata API for SEO

#### Language
- **TypeScript** (strict mode)
  - Type safety throughout
  - Interface definitions for all data structures
  - No `any` types except where absolutely necessary

#### Styling
- **Tailwind CSS**
  - Utility-first approach
  - Custom theme configuration (colors, fonts, spacing)
  - Responsive utilities
  - Dark mode support (optional future enhancement)

#### Animation
- **Framer Motion** or **Motion** (lightweight alternative)
  - Scroll-triggered animations
  - Page transitions
  - Micro-interactions
  - Respect reduced-motion preferences

#### Icons
- **Lucide React**
  - Modern icon library
  - Tree-shakeable
  - Consistent style

#### Email Service
- **EmailJS** (@emailjs/browser package)
  - Client-side email delivery
  - Template management
  - No backend required

#### Form Handling
- React state management (useState, useReducer)
- Custom validation logic
- Custom hooks for reusability

### 6.2 Project Structure

```
dice-consultancy/
│
├── public/                           # Static assets
│   ├── logo/                         # Company logo files
│   │   └── dice-logo.png
│   ├── images/                       # Organized by section
│   │   ├── hero/
│   │   ├── engineering/
│   │   ├── fabrication/
│   │   ├── manufacturing/
│   │   └── ...
│   └── favicon.ico
│
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx                # Root layout
│   │   ├── page.tsx                  # Homepage
│   │   ├── globals.css               # Global styles
│   │   ├── not-found.tsx             # 404 page
│   │   │
│   │   ├── about/
│   │   │   └── page.tsx
│   │   │
│   │   ├── capabilities/
│   │   │   ├── page.tsx              # Capabilities overview
│   │   │   ├── engineering-cad/page.tsx
│   │   │   ├── fabrication/page.tsx
│   │   │   ├── precision-manufacturing/page.tsx
│   │   │   ├── capex-machineries/page.tsx
│   │   │   ├── supply-chain/page.tsx
│   │   │   ├── surplus-materials/page.tsx
│   │   │   ├── exotic-welding/page.tsx
│   │   │   ├── skilled-manpower/page.tsx
│   │   │   ├── controlled-environments/page.tsx
│   │   │   ├── technical-support/page.tsx
│   │   │   └── other-categories/page.tsx
│   │   │
│   │   ├── partner-ecosystem/page.tsx
│   │   ├── international-support/page.tsx
│   │   ├── quality-safety/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── post-requirement/page.tsx
│   │   ├── privacy-policy/page.tsx
│   │   └── terms/page.tsx
│   │
│   ├── components/
│   │   ├── layout/                   # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── MobileMenu.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── PageContainer.tsx
│   │   │
│   │   ├── shared/                   # Reusable components
│   │   │   ├── PageHero.tsx
│   │   │   ├── SectionHeading.tsx
│   │   │   ├── CTASection.tsx
│   │   │   ├── Breadcrumbs.tsx
│   │   │   ├── BackToTop.tsx
│   │   │   └── ServiceCard.tsx
│   │   │
│   │   ├── home/                     # Homepage-specific components
│   │   ├── about/                    # About page components
│   │   ├── capabilities/             # Capabilities components
│   │   ├── partner-ecosystem/
│   │   ├── international-support/
│   │   ├── quality-safety/
│   │   └── contact/                  # Contact/form components
│   │
│   ├── data/                         # Static content data
│   │   ├── company.ts                # Company information
│   │   ├── navigation.ts             # Navigation structure
│   │   ├── capabilities.ts           # Capabilities data
│   │   └── industries.ts             # Industry information
│   │
│   ├── lib/                          # Utility libraries
│   │   ├── emailjs.ts                # EmailJS configuration
│   │   ├── validation.ts             # Form validation utilities
│   │   └── utils.ts                  # General utilities
│   │
│   ├── hooks/                        # Custom React hooks
│   │   └── useContactForm.ts         # Form handling hook
│   │
│   ├── types/                        # TypeScript types
│   │   ├── contact.ts                # Contact form types
│   │   └── capability.ts             # Capability types
│   │
│   └── config/                       # Configuration
│       └── site.ts                   # Site-wide config
│
├── .env.example                      # Environment variables template
├── .env.local                        # Local environment (gitignored)
├── .gitignore
├── .eslintrc.json                    # ESLint configuration
├── package.json
├── tsconfig.json                     # TypeScript configuration
├── tailwind.config.ts                # Tailwind configuration
├── next.config.ts                    # Next.js configuration
├── postcss.config.js                 # PostCSS configuration
└── README.md                         # Project documentation
```

### 6.3 Data Flow

#### Page Rendering Flow
1. User requests page
2. Next.js Server Component renders page structure
3. Static content loaded from data files
4. Client Components hydrate where interactivity needed
5. Images optimized and lazy-loaded
6. Animations trigger on scroll

#### Form Submission Flow
1. User fills form
2. Client-side validation on blur/submit
3. Validation errors displayed inline
4. On valid submission:
   - Submit button disabled
   - Loading state shown
   - EmailJS service called
   - Email sent to dice.ec.2020@gmail.com
   - Success/error message displayed
   - Form reset on success or preserved on error

#### Navigation Flow
1. User clicks navigation item
2. Next.js client-side routing (no page reload)
3. New page content loads
4. Scroll to top
5. Update active navigation state

### 6.4 State Management

**Approach**: Local component state (useState, useReducer)

**No global state management needed** (Redux, Zustand, etc.)

**State Locations**:
- Form state: Custom hooks (useContactForm, useRFQForm)
- UI state: Local component state (mobile menu open, dropdown open)
- Navigation: Next.js router

### 6.5 API Integration

**External Services**:
- EmailJS only

**No custom backend APIs**

**EmailJS Integration**:
- Service ID, Template IDs, Public Key from environment variables
- Centralized in `src/lib/emailjs.ts`
- Error handling in submission logic
- Retry logic optional (if EmailJS supports)

### 6.6 Environment Configuration

**Environment Variables**:

**.env.local** (gitignored):
```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_contact_template_id
NEXT_PUBLIC_EMAILJS_RFQ_TEMPLATE_ID=your_rfq_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

**.env.example** (committed to repo):
```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_RFQ_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
```

**Note**: `NEXT_PUBLIC_` prefix required for client-side access in Next.js

### 6.7 Build and Deployment

**Development**:
```bash
npm install
npm run dev
# Opens http://localhost:3000
```

**Production Build**:
```bash
npm run build
npm run start
```

**Static Export** (optional):
```bash
npm run build
# Outputs to .next/ or out/ directory
```

**Deployment Platforms** (recommended):
- Vercel (optimal for Next.js)
- Netlify
- AWS Amplify
- Cloudflare Pages

**Deployment Steps**:
1. Connect Git repository to hosting platform
2. Configure environment variables in platform dashboard
3. Set build command: `npm run build`
4. Set output directory: `.next` (or default)
5. Deploy
6. Configure custom domain (if applicable)
7. Verify EmailJS functionality in production

---

## 7. CONTENT REQUIREMENTS

### 7.1 Content Source

**Primary Source**: DiCE Consultancy Capability Catalogue (8-page PDF, updated version)

**Content Extraction**:
- Company introduction and philosophy
- Vision, Mission, Purpose statements
- Business model explanation
- All 11 capability categories with detailed descriptions
- Industry coverage
- Quality and safety principles
- Requirement submission fields
- Contact information

**Content Accuracy**:
- All content must accurately reflect the catalogue
- No invented company history, statistics, or project claims
- Partner relationships presented accurately
- No false endorsements or certifications

### 7.2 Tone and Voice

**Brand Voice**: Professional, knowledgeable, trustworthy, solution-oriented

**Writing Style**:
- Clear and concise
- Industry-appropriate technical language
- Avoid jargon where possible
- Active voice preferred
- Confident but not boastful
- Focus on customer value

**Tone Characteristics**:
- Professional: Serious, credible, business-appropriate
- Expert: Knowledgeable, technically competent
- Approachable: Helpful, solution-focused
- Transparent: Honest about partner-network model

**Avoid**:
- Superlatives without substance ("best," "world-class" without evidence)
- Exaggerated claims
- Marketing buzzwords
- Overly casual language
- Aggressive sales language

### 7.3 Messaging Pillars

**Core Messages**:

1. **Connection**: "We connect opportunities"
   - DiCE acts as coordination hub between customers and specialist partners
   
2. **Engineering-Led**: "Engineering drives our approach"
   - Technical requirement understanding before commercial execution
   
3. **Partner Network**: "Access to specialist capabilities"
   - Transparent about partner-network model, not claiming ownership of all facilities
   
4. **Value Creation**: "Creating value for everyone"
   - End customers, small vendors, partners, and the industry ecosystem benefit

5. **Reliability**: "Dependable execution"
   - Coordinated delivery through trusted partners

### 7.4 Tagline and Headlines

**Primary Tagline**: "YOU NAME IT. WE CONNECT IT."

**Supporting Headlines**:
- "Your Requirement. Our Engineering. The Right Partner."
- "Connecting Opportunities. Unlocking Value."
- "One Interface. A Network of Capabilities."
- "Connecting Capabilities Across Borders."
- "Don't Scrap It. Add Value to It." (for Surplus Materials)

### 7.5 Call-to-Action Copy

**Primary CTA**: "Post Your Requirement"

**Secondary CTAs**:
- "Explore Our Capabilities"
- "Learn More About Us"
- "Get In Touch"
- "Explore More"
- "Contact Us Today"
- "Submit Your Enquiry"

**Button Copy Guidelines**:
- Action-oriented verbs
- Clear expected outcome
- Concise (2-4 words preferred)
- Consistent across similar actions

### 7.6 SEO Content Guidelines

**Requirements**:
- Naturally integrate target keywords (see FR-SEO-004)
- No keyword stuffing
- Headings contain relevant keywords where natural
- Meta descriptions compelling and accurate
- Alt text descriptive and keyword-aware

**Content Length**:
- Homepage: 1500-2500 words
- About page: 1000-1500 words
- Capability pages: 800-1200 words each
- Other pages: 500-1000 words

### 7.7 Legal and Compliance Copy

**Requirements**:
- Privacy Policy and Terms of Service written in plain language where possible
- Legal disclaimers accurate to actual website behavior
- No claims about data practices that don't exist
- Cookie notice if cookies used
- GDPR compliance considerations if applicable
- Client review required before publication

---

## 8. TESTING REQUIREMENTS

### 8.1 Functional Testing

#### Test Cases: Navigation
- [ ] Logo links to homepage from all pages
- [ ] All main navigation items link to correct pages
- [ ] Capabilities dropdown opens/closes correctly
- [ ] All 11 capability links navigate correctly
- [ ] Mobile menu opens/closes correctly
- [ ] Mobile capabilities menu expands/collapses
- [ ] Footer links all functional
- [ ] Breadcrumbs show correct path and link correctly
- [ ] Active page indicator works

#### Test Cases: Forms
- [ ] Contact form renders correctly
- [ ] RFQ form renders correctly
- [ ] All required fields enforced
- [ ] Email validation works
- [ ] Phone validation works
- [ ] Date validation works (no past dates)
- [ ] File type validation works
- [ ] File size validation works
- [ ] File count validation works (max 5)
- [ ] Checkbox validation works
- [ ] Error messages display correctly
- [ ] Field-specific errors show for correct fields
- [ ] Submit button disabled when processing
- [ ] Loading state displays during submission
- [ ] Success message displays on EmailJS success
- [ ] Error message displays on EmailJS failure
- [ ] Form data preserved on error
- [ ] Form resets on success
- [ ] Duplicate submission prevention works
- [ ] EmailJS integration sends email
- [ ] Email received at dice.ec.2020@gmail.com
- [ ] Email contains all submitted data
- [ ] Email template formatting correct

#### Test Cases: Pages
- [ ] Homepage loads and displays correctly
- [ ] All sections present on homepage
- [ ] About page loads correctly
- [ ] Capabilities overview page loads correctly
- [ ] All 11 individual capability pages load correctly
- [ ] Partner Ecosystem page loads correctly
- [ ] International Support page loads correctly
- [ ] Quality & Safety page loads correctly
- [ ] Contact page loads correctly
- [ ] Post Requirement page loads correctly
- [ ] Privacy Policy page loads correctly
- [ ] Terms page loads correctly
- [ ] 404 page loads for invalid routes

### 8.2 Responsive Testing

**Test Devices/Viewports**:
- iPhone SE (375px)
- iPhone 12/13 Pro (390px)
- iPhone 14 Pro Max (430px)
- iPad Mini (768px)
- iPad Pro (1024px)
- Desktop 1280px
- Desktop 1920px
- Desktop 2560px

**Test Checklist per Viewport**:
- [ ] No horizontal scrolling
- [ ] All text readable
- [ ] Images display correctly
- [ ] Navigation functional
- [ ] Forms usable
- [ ] Buttons accessible
- [ ] Touch targets adequate (mobile/tablet)
- [ ] Layout looks intentional (not broken)

### 8.3 Browser Testing

**Test Browsers**:
- Chrome (latest)
- Firefox (latest)
- Safari (latest macOS)
- Safari (latest iOS)
- Edge (latest)
- Samsung Internet (if possible)

**Test Checklist per Browser**:
- [ ] All pages load correctly
- [ ] Styling consistent
- [ ] Animations smooth
- [ ] Forms functional
- [ ] EmailJS works
- [ ] No console errors

### 8.4 Accessibility Testing

**Automated Tools**:
- Lighthouse (Chrome DevTools)
- axe DevTools
- WAVE browser extension

**Manual Testing**:
- [ ] Keyboard navigation complete site
- [ ] Screen reader testing (NVDA, JAWS, or VoiceOver)
- [ ] Focus indicators visible
- [ ] Skip to main content link works
- [ ] Color contrast sufficient
- [ ] Headings hierarchy correct
- [ ] Form labels associated
- [ ] ARIA labels appropriate
- [ ] Alt text present and descriptive
- [ ] No keyboard traps
- [ ] Modals accessible (if any)
- [ ] Reduced motion respected

**Target**: WCAG 2.2 Level AA compliance

### 8.5 Performance Testing

**Tools**:
- Google Lighthouse
- Google PageSpeed Insights
- WebPageTest

**Metrics to Verify**:
- [ ] Lighthouse Performance >90
- [ ] FCP <1.8s
- [ ] LCP <2.5s
- [ ] TBT <200ms
- [ ] CLS <0.1
- [ ] TTI <3.5s

**Test Conditions**:
- Desktop and Mobile
- Simulated slow 3G (for mobile)
- Multiple pages (not just homepage)

### 8.6 SEO Testing

**Checklist**:
- [ ] All pages have unique titles
- [ ] All pages have unique descriptions
- [ ] Meta tags present (OG, Twitter)
- [ ] Canonical URLs set
- [ ] XML sitemap generated and accessible
- [ ] Robots.txt present and correct
- [ ] Heading hierarchy correct on all pages
- [ ] Alt text present on all images
- [ ] Internal links functional
- [ ] No broken links
- [ ] Structured data valid (if implemented)
- [ ] Mobile-friendly test passes
- [ ] Rich results preview (if applicable)

**Tools**:
- Google Search Console
- Google Mobile-Friendly Test
- Meta Tags Preview Tools
- W3C Markup Validation

### 8.7 Security Testing

**Checklist**:
- [ ] No credentials in client-side code
- [ ] Environment variables properly configured
- [ ] No sensitive data exposed in console
- [ ] EmailJS domain restrictions configured
- [ ] Honeypot field present in forms
- [ ] No XSS vulnerabilities (automatic in React)
- [ ] Dependencies scanned (npm audit)
- [ ] HTTPS enforced (via hosting platform)

### 8.8 Email Testing

**Contact Form Email**:
- [ ] Email received at correct address
- [ ] All form fields present in email
- [ ] Formatting readable and professional
- [ ] Reply-to works (responds to customer email)
- [ ] Subject line appropriate

**RFQ Form Email**:
- [ ] Email received at correct address
- [ ] All form fields present in email
- [ ] Sections clearly organized
- [ ] Attachments included (if supported and configured)
- [ ] Formatting readable and professional
- [ ] Reply-to works
- [ ] Subject line includes service category

**Error Cases**:
- [ ] Invalid EmailJS credentials show user-friendly error
- [ ] Network failure shows appropriate message
- [ ] EmailJS service down handled gracefully

### 8.9 User Acceptance Testing (UAT)

**Stakeholder Review**:
- [ ] Client reviews all content for accuracy
- [ ] Client approves visual design
- [ ] Client tests all forms
- [ ] Client verifies emails received correctly
- [ ] Client approves legal pages (Privacy, Terms)
- [ ] Client confirms no false claims or statistics

**Test Scenarios**:
1. **Visitor exploring capabilities**:
   - Navigate from homepage to specific capability
   - Read capability details
   - Click "Post Your Requirement"
   
2. **Customer submitting requirement**:
   - Navigate to Post Requirement page
   - Fill out RFQ form
   - Attach files (if supported)
   - Submit enquiry
   - Receive confirmation
   
3. **Mobile visitor**:
   - Browse site on mobile device
   - Use hamburger menu
   - Read multiple pages
   - Submit contact form

4. **Partner exploring collaboration**:
   - Read About page
   - View Partner Ecosystem page
   - Contact via contact form

---

## 9. DEPLOYMENT AND LAUNCH

### 9.1 Pre-Launch Checklist

#### Content
- [ ] All pages complete with final content
- [ ] All images optimized and uploaded
- [ ] Logo files in place
- [ ] Favicon configured
- [ ] No placeholder text or "Lorem ipsum"
- [ ] No TODO comments in code
- [ ] Legal pages reviewed by client

#### Technical
- [ ] Production build succeeds
- [ ] No TypeScript errors
- [ ] No ESLint errors
- [ ] All environment variables documented
- [ ] .env.example updated
- [ ] Dependencies updated
- [ ] Security audit passed (npm audit)

#### EmailJS
- [ ] EmailJS account created
- [ ] Service configured
- [ ] Contact template created and tested
- [ ] RFQ template created and tested
- [ ] Environment variables set in hosting platform
- [ ] Test emails sent and received
- [ ] Domain restrictions configured

#### SEO
- [ ] XML sitemap generated
- [ ] Robots.txt configured
- [ ] All meta tags configured
- [ ] Google Search Console prepared
- [ ] Analytics configured (if applicable)

#### Testing
- [ ] All functional tests passed
- [ ] Responsive testing complete
- [ ] Browser testing complete
- [ ] Accessibility testing complete
- [ ] Performance testing complete
- [ ] SEO testing complete
- [ ] Security testing complete
- [ ] UAT completed

### 9.2 Deployment Process

**Hosting Platform**: Vercel (recommended)

**Steps**:
1. **Repository Setup**:
   - Push code to Git repository (GitHub, GitLab, Bitbucket)
   - Ensure .gitignore excludes .env.local, node_modules, .next

2. **Vercel Configuration**:
   - Create Vercel account
   - Import Git repository
   - Configure project:
     - Framework Preset: Next.js
     - Root Directory: ./
     - Build Command: `npm run build`
     - Output Directory: .next (default)
     - Install Command: `npm install`

3. **Environment Variables**:
   - In Vercel dashboard, add environment variables:
     - NEXT_PUBLIC_EMAILJS_SERVICE_ID
     - NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
     - NEXT_PUBLIC_EMAILJS_RFQ_TEMPLATE_ID
     - NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
   - Available for Production, Preview, and Development

4. **Domain Configuration**:
   - Add custom domain in Vercel dashboard
   - Update DNS records as instructed
   - Wait for SSL certificate provisioning (automatic)
   - Verify HTTPS working

5. **Deploy**:
   - Trigger initial deployment
   - Monitor build logs
   - Verify deployment successful
   - Test live site thoroughly

6. **Post-Deployment Verification**:
   - [ ] All pages load correctly
   - [ ] Forms submit successfully
   - [ ] Emails received
   - [ ] Navigation working
   - [ ] Images loading
   - [ ] No console errors
   - [ ] HTTPS active
   - [ ] Domain configured correctly

### 9.3 Post-Launch Tasks

#### Immediate (Day 1)
- [ ] Monitor form submissions
- [ ] Check email delivery
- [ ] Verify analytics working (if configured)
- [ ] Test all critical user journeys
- [ ] Monitor error logs

#### Week 1
- [ ] Submit sitemap to Google Search Console
- [ ] Submit sitemap to Bing Webmaster Tools
- [ ] Monitor performance metrics
- [ ] Collect initial user feedback
- [ ] Address any critical issues

#### Month 1
- [ ] Review analytics data
- [ ] Review enquiry quality and volume
- [ ] Performance optimization if needed
- [ ] Content updates if needed
- [ ] SEO monitoring

### 9.4 Ongoing Maintenance

**Regular Tasks**:
- Monitor EmailJS quota and delivery
- Review and respond to enquiries promptly
- Update dependencies periodically (security patches)
- Monitor site performance
- Review analytics (if configured)
- Content updates as business evolves
- Backup codebase regularly (via Git)

**Emergency Procedures**:
- If EmailJS fails: Provide direct contact email prominently
- If hosting down: Contact hosting provider support
- If security issue: Take site offline if necessary, patch, redeploy
- If critical bug: Rollback to previous deployment, fix, redeploy

---

## 10. DOCUMENTATION REQUIREMENTS

### 10.1 README.md

**Required Sections**:
1. Project overview
2. Technology stack
3. Prerequisites (Node.js version, etc.)
4. Installation instructions
5. Environment variable configuration
6. EmailJS setup instructions (detailed)
7. Development commands
8. Build commands
9. Deployment instructions
10. Project structure explanation
11. Key features
12. Browser support
13. Accessibility statement
14. License (if applicable)
15. Contact information

### 10.2 EmailJS Configuration Guide

**Detailed Documentation**:
1. Creating EmailJS account
2. Connecting email service (Gmail, etc.)
3. Configuring SMTP service
4. Creating contact form template
5. Creating RFQ form template
6. Template variable mapping
7. HTML email design
8. Reply-to configuration
9. Domain restrictions
10. Obtaining Service ID
11. Obtaining Template IDs
12. Obtaining Public Key
13. Testing email delivery
14. Troubleshooting common issues

### 10.3 Code Documentation

**Requirements**:
- JSDoc comments for complex functions
- Inline comments for non-obvious logic
- Component props documented with TypeScript interfaces
- README files in component directories if needed
- Utility function documentation

### 10.4 Deployment Documentation

**Detailed Guide**:
1. Platform selection considerations
2. Step-by-step deployment (Vercel)
3. Alternative platforms (Netlify, etc.)
4. Environment variable configuration
5. Custom domain setup
6. SSL certificate configuration
7. Build optimization tips
8. Troubleshooting deployment issues

---

## 11. RISKS AND MITIGATION

### 11.1 Technical Risks

| **Risk** | **Impact** | **Probability** | **Mitigation** |
|----------|------------|-----------------|----------------|
| EmailJS service limitations (file size, rate limits) | High | Medium | Document limitations clearly, provide alternative contact method, consider EmailJS paid plan |
| EmailJS service outage | High | Low | Display prominent contact email/phone, implement robust error handling |
| Browser compatibility issues | Medium | Medium | Test on all major browsers, use polyfills if needed, document supported browsers |
| Performance issues on low-end devices | Medium | Medium | Optimize images aggressively, minimize JavaScript, test on slower devices |
| Third-party dependency vulnerabilities | Medium | Medium | Regular dependency updates, npm audit, use dependabot |
| Form spam submissions | Medium | High | Implement honeypot, client-side rate limiting, consider CAPTCHA |
| Large file uploads (>10MB) failing | Medium | Medium | Clear validation messages, guide users to compress files or email directly |

### 11.2 Content Risks

| **Risk** | **Impact** | **Probability** | **Mitigation** |
|----------|------------|-----------------|----------------|
| Inaccurate company information | High | Low | Strict adherence to catalogue content, client review |
| False claims or exaggerations | High | Low | Conservative language, no invented statistics, client approval |
| Outdated content post-launch | Medium | Medium | Document content update process, plan for periodic reviews |
| Legal compliance issues (GDPR, etc.) | High | Low | Accurate Privacy Policy, legal review, no unnecessary data collection |
| Misrepresentation of partner relationships | High | Low | Clear language about partner network model, no false endorsements |

### 11.3 Business Risks

| **Risk** | **Impact** | **Probability** | **Mitigation** |
|----------|------------|-----------------|----------------|
| Low enquiry conversion rate | Medium | Medium | Clear CTAs, easy form, compelling content, iterative improvement |
| Poor enquiry quality (spam, irrelevant) | Medium | Medium | Form validation, clear service descriptions, qualification questions |
| Visitor confusion about business model | Medium | Medium | Clear explanation of partner network model throughout site |
| Competitor copying design/content | Low | High | Copyright notice, unique value proposition, ongoing differentiation |

### 11.4 Project Risks

| **Risk** | **Impact** | **Probability** | **Mitigation** |
|----------|------------|-----------------|----------------|
| Scope creep (backend additions) | High | Medium | Clear PRD defining frontend-only scope, firm boundaries |
| Timeline delays | Medium | Medium | Phased development approach, regular progress checks |
| Resource availability | Medium | Low | Clear role definitions, backup resources |
| Client feedback delays | Medium | Medium | Scheduled review cycles, clear approval process |
| Technical skill gaps | Medium | Low | Technology stack well-documented, training resources available |

---

## 12. SUCCESS METRICS

### 12.1 Technical Metrics

| **Metric** | **Target** | **Measurement Method** |
|------------|------------|------------------------|
| Lighthouse Performance Score | >90 | Google Lighthouse |
| Lighthouse Accessibility Score | >95 | Google Lighthouse |
| Page Load Time (desktop) | <2s | Google PageSpeed Insights |
| Page Load Time (mobile) | <3s | Google PageSpeed Insights |
| First Contentful Paint | <1.8s | Lighthouse |
| Largest Contentful Paint | <2.5s | Lighthouse |
| Cumulative Layout Shift | <0.1 | Lighthouse |
| Zero Critical Bugs | 0 | Issue tracking |
| Browser Compatibility | 99%+ | Cross-browser testing |
| Mobile Responsiveness | 100% | Device testing |
| WCAG 2.2 AA Compliance | 100% | Accessibility audit |

### 12.2 User Experience Metrics

| **Metric** | **Target** | **Measurement Method** |
|------------|------------|------------------------|
| Form Submission Success Rate | >95% | EmailJS logs / manual tracking |
| Email Delivery Success Rate | >99% | Email receipt verification |
| Average Time on Site | >2 minutes | Analytics (if implemented) |
| Bounce Rate | <60% | Analytics (if implemented) |
| Pages per Session | >3 | Analytics (if implemented) |
| Mobile vs Desktop Traffic | Track ratio | Analytics (if implemented) |

### 12.3 Business Metrics

| **Metric** | **Target** | **Measurement Method** |
|------------|------------|------------------------|
| Monthly Form Submissions | Track volume | EmailJS logs |
| Enquiry Response Time | <48 hours | Manual tracking |
| Enquiry-to-Quote Conversion | Track % | CRM or manual tracking |
| Service Category Interest Distribution | Track distribution | Form submission analysis |
| Repeat Visitor Rate | Track % | Analytics (if implemented) |

### 12.4 SEO Metrics

| **Metric** | **Target** | **Measurement Method** |
|------------|------------|------------------------|
| Google Search Console Impressions | Track growth | Google Search Console |
| Organic Search Traffic | Track growth | Analytics + Search Console |
| Average Position (target keywords) | <20 (6 months) | Google Search Console |
| Indexed Pages | 100% | Google Search Console |
| Mobile Usability Issues | 0 | Google Search Console |
| Core Web Vitals (Good URLs) | >90% | Google Search Console |

### 12.5 Launch Criteria

**Mandatory** (must be met before launch):
- [ ] All pages complete and content-reviewed
- [ ] Forms functional and tested
- [ ] EmailJS working with real emails received
- [ ] No critical bugs
- [ ] Responsive on all target devices
- [ ] Lighthouse Performance >85
- [ ] Lighthouse Accessibility >90
- [ ] Browser compatibility verified
- [ ] Client approval received

**Desirable** (aim to meet before launch):
- [ ] Lighthouse Performance >90
- [ ] Lighthouse Accessibility >95
- [ ] All UAT scenarios passed
- [ ] SEO fully optimized
- [ ] Legal pages finalized
- [ ] Analytics configured

---

## 13. ASSUMPTIONS AND DEPENDENCIES

### 13.1 Assumptions

1. **Content**: The 8-page DiCE Consultancy Capability Catalogue is complete and accurate
2. **Assets**: Official logo and approved imagery will be provided or sourced
3. **Email**: dice.ec.2020@gmail.com is active and monitored
4. **EmailJS**: Client will configure EmailJS account or provide credentials
5. **Hosting**: Client has or will create account on Vercel/Netlify or similar
6. **Domain**: Domain name will be provided or purchased separately
7. **Timeline**: Reasonable time for client reviews and feedback
8. **Scope**: Frontend-only website is sufficient for business needs
9. **Maintenance**: Client will handle post-launch content updates with guidance
10. **Legal**: Privacy Policy and Terms will be reviewed by appropriate personnel

### 13.2 Dependencies

#### External Dependencies
1. **EmailJS Service**: Third-party email delivery service operational
2. **Hosting Platform**: Vercel/Netlify/similar hosting service available
3. **Domain Registrar**: DNS configuration accessible
4. **SSL Provider**: Automatic SSL via hosting platform (Let's Encrypt)
5. **NPM Registry**: Package dependencies available for download

#### Internal Dependencies
1. **Client Approval**: Timely review and approval of designs and content
2. **Content Provision**: Company information, images, and copy as needed
3. **EmailJS Configuration**: Client setup or access to EmailJS account
4. **Testing Support**: Access to test on various devices if needed
5. **Legal Review**: Privacy Policy and Terms reviewed and approved

#### Technical Dependencies
1. **Node.js**: v18.17.0 or later required
2. **Modern Browsers**: Users must use supported browsers (last 2 versions)
3. **JavaScript Enabled**: Website requires JavaScript for full functionality
4. **Internet Connection**: Users must be online (no offline functionality)

---

## 14. GLOSSARY

| **Term** | **Definition** |
|----------|---------------|
| **App Router** | Next.js 13+ routing system using the `app/` directory |
| **ARIA** | Accessible Rich Internet Applications - web accessibility standards |
| **CLS** | Cumulative Layout Shift - visual stability metric |
| **CTA** | Call-to-Action - buttons or links prompting user action |
| **EmailJS** | Client-side email service for sending emails without backend |
| **FCP** | First Contentful Paint - time to first content render |
| **Framer Motion** | React animation library |
| **LCP** | Largest Contentful Paint - time to largest content render |
| **Lucide React** | Icon library for React |
| **Mega Menu** | Large dropdown navigation menu showing multiple options |
| **Next.js** | React framework for production web applications |
| **RFQ** | Request for Quotation - formal request for pricing and details |
| **SEO** | Search Engine Optimization |
| **TBT** | Total Blocking Time - interactivity delay metric |
| **TTI** | Time to Interactive - time until page fully interactive |
| **UAT** | User Acceptance Testing - final testing by stakeholders |
| **WCAG** | Web Content Accessibility Guidelines |
| **WebP/AVIF** | Modern image formats with superior compression |

---

## 15. APPENDICES

### Appendix A: Capability Categories Quick Reference

1. **Engineering & CAD**: Design, modelling, FEA, manufacturing data
2. **Fabrication**: Pressure vessels, heat exchangers, piping, structural
3. **Precision Manufacturing**: CNC machining, cutting technologies
4. **Capex & Machineries**: Industrial equipment sourcing and integration
5. **Supply Chain**: Forgings, castings, fasteners, fittings, plates, pipes
6. **Surplus Materials**: Industrial asset recovery and redeployment
7. **Exotic Material Welding**: Titanium, Super Duplex, high-integrity welding
8. **Skilled Manpower**: Welders, fitters, CAD designers, NDE personnel
9. **Controlled Environments**: Clean rooms, temperature control, critical assembly
10. **Technical Support**: CCTV, security, fire & safety, IT & instrumentation
11. **Other Categories**: Moulds, surface treatment, packaging, software, product development

### Appendix B: Contact Information

**Company**: DiCE Consultancy  
**Tagline**: You Name It. We Connect It.  
**Email**: dice.ec.2020@gmail.com  
**Phone**: +91-7203050180  
**Website**: [To be configured]

### Appendix C: Key User Journeys

**Journey 1: New Visitor Exploring Services**
1. Land on homepage via search or referral
2. Read hero and understand value proposition
3. Scroll to view capabilities overview
4. Click on relevant capability (e.g., "Fabrication")
5. Read detailed capability page
6. Click "Post Your Requirement" CTA
7. Fill out RFQ form
8. Submit enquiry
9. Receive confirmation

**Journey 2: Returning Visitor Submitting Requirement**
1. Return to site directly
2. Click "Post Your Requirement" in navigation
3. Fill out RFQ form with project details
4. Attach drawings/files
5. Submit enquiry
6. Receive confirmation

**Journey 3: Mobile User Quick Contact**
1. Land on mobile homepage
2. Open hamburger menu
3. Navigate to Contact page
4. Fill out simple contact form
5. Submit
6. Receive confirmation

**Journey 4: Partner Exploring Collaboration**
1. Land on homepage
2. Click "Partner Ecosystem" in navigation
3. Read about partnership model
4. Navigate to "About Us" to learn more
5. Click "Contact Us"
6. Send enquiry about partnership

### Appendix D: Browser and Device Testing Matrix

| **Browser** | **Desktop** | **Tablet** | **Mobile** | **Priority** |
|-------------|-------------|------------|------------|--------------|
| Chrome | Yes | Yes | Yes | Critical |
| Safari | Yes (Mac) | Yes (iPad) | Yes (iPhone) | Critical |
| Firefox | Yes | Yes | Yes | High |
| Edge | Yes | Yes | Yes | High |
| Samsung Internet | N/A | N/A | Yes | Medium |

**Device Testing Priorities**:
- High: iPhone 12/13, iPad, Desktop 1920px
- Medium: iPhone SE, iPad Pro, Desktop 1280px
- Low: Older devices, extreme screen sizes

---

## 16. APPROVAL AND SIGN-OFF

| **Role** | **Name** | **Signature** | **Date** |
|----------|----------|---------------|----------|
| **Project Sponsor** | | | |
| **Product Owner** | | | |
| **Technical Lead** | | | |
| **Design Lead** | | | |
| **Client Representative** | | | |

---

## DOCUMENT REVISION HISTORY

| **Version** | **Date** | **Author** | **Changes** |
|-------------|----------|------------|-------------|
| 1.0 | November 21, 2026 | Development Team | Initial PRD creation |

---

## NEXT STEPS

1. **Review and Approval**: Circulate PRD to stakeholders for review
2. **Finalize Content**: Extract all content from 8-page catalogue
3. **Asset Collection**: Gather logo files and imagery
4. **Environment Setup**: Initialize Next.js project
5. **Development Kickoff**: Begin Phase 1 (Project Analysis)
6. **Regular Reviews**: Schedule weekly progress reviews
7. **Testing Preparation**: Set up testing environments and tools
8. **Deployment Planning**: Configure hosting platform accounts

---

**END OF PRODUCT REQUIREMENTS DOCUMENT**

This PRD serves as the authoritative specification for the DiCE Consultancy corporate showcase website project. All development, design, testing, and deployment activities should align with the requirements outlined in this document.

For questions or clarifications, contact the project team.
