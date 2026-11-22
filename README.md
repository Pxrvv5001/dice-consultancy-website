# DiCE Consultancy - Corporate Showcase Website

> **You Name It. We Connect It.**

A premium, production-ready corporate showcase website for DiCE Consultancy - an engineering-led industrial solutions consultancy operating through a partner network model.

---

## 🎯 Project Overview

DiCE Consultancy connects end customers with capable industrial vendors, specialist engineering partners and reliable execution resources through one coordinated interface. This website showcases 11 distinct capability categories across engineering, fabrication, manufacturing, and specialized industrial services.

**Key Features:**
- 22 fully responsive pages
- 11 detailed capability category pages
- Functional contact and RFQ forms with EmailJS integration
- Premium B2B industrial design aesthetic
- WCAG 2.2 AA accessibility compliance
- SEO optimized
- Mobile-first responsive design

---

## 🚀 Technology Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Email Service**: EmailJS (@emailjs/browser)
- **Fonts**: Manrope (Google Fonts)

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v18.17.0 or later
- **npm**: v9.0.0 or later (comes with Node.js)
- **Git**: For version control

---

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/dice-consultancy.git
cd dice-consultancy
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your EmailJS credentials (see EmailJS Setup below).

---

## ⚙️ EmailJS Configuration

This project uses EmailJS for form submissions. Follow these steps to set it up:

### Step 1: Create EmailJS Account

1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

### Step 2: Connect Your Email Service

1. In EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider (Gmail recommended)
4. Follow the connection steps
5. Note your **Service ID**

### Step 3: Create Email Templates

#### Contact Form Template

1. Go to **Email Templates**
2. Click **Create New Template**
3. Name it "Contact Enquiry"
4. Use this template structure:

**Subject**: `New Contact Enquiry from DiCE Website`

**Content**:
```html
<h2>New Contact Enquiry</h2>

<p><strong>From:</strong> {{from_name}}</p>
<p><strong>Company:</strong> {{company_name}}</p>
<p><strong>Email:</strong> {{from_email}}</p>
<p><strong>Phone:</strong> {{phone}}</p>
<p><strong>Country:</strong> {{country}}</p>
<p><strong>Service Category:</strong> {{service_category}}</p>
<p><strong>Subject:</strong> {{subject}}</p>

<h3>Message:</h3>
<p>{{message}}</p>

<hr>
<p><em>This email was sent from the DiCE Consultancy contact form.</em></p>
```

5. Set **To Email**: dice.ec.2020@gmail.com
6. Set **Reply To**: {{from_email}}
7. Save and note the **Template ID**

#### RFQ Form Template

1. Create another template named "Requirement Submission"
2. Use this structure:

**Subject**: `New Requirement Submission - {{service_category}}`

**Content**:
```html
<h2>New Requirement Submission</h2>

<h3>Customer Details</h3>
<p><strong>Company:</strong> {{company_name}}</p>
<p><strong>Contact Person:</strong> {{from_name}}</p>
<p><strong>Email:</strong> {{from_email}}</p>
<p><strong>Phone:</strong> {{phone}}</p>
<p><strong>Location:</strong> {{city}}, {{country}}</p>

<h3>Requirement Details</h3>
<p><strong>Service Category:</strong> {{service_category}}</p>
<p><strong>Project Title:</strong> {{project_title}}</p>
<p><strong>Description:</strong></p>
<p>{{requirement_description}}</p>

<h3>Technical Specifications</h3>
<p><strong>Material Grade:</strong> {{material_grade}}</p>
<p><strong>Quantity:</strong> {{quantity}}</p>
<p><strong>Tolerance:</strong> {{tolerance}}</p>
<p><strong>Inspection/NDE:</strong> {{inspection_requirements}}</p>

<h3>Delivery Information</h3>
<p><strong>Target Delivery Date:</strong> {{target_delivery_date}}</p>
<p><strong>Delivery Location:</strong> {{delivery_location}}</p>

<h3>Additional Notes</h3>
<p>{{additional_notes}}</p>

<hr>
<p><em>This email was sent from the DiCE Consultancy requirement submission form.</em></p>
```

3. Set **To Email**: dice.ec.2020@gmail.com
4. Set **Reply To**: {{from_email}}
5. Save and note the **Template ID**

### Step 4: Get Your Public Key

1. In EmailJS dashboard, go to **Account**
2. Find **API Keys** section
3. Copy your **Public Key**

### Step 5: Update Environment Variables

Edit `.env.local`:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id_here
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_contact_template_id_here
NEXT_PUBLIC_EMAILJS_RFQ_TEMPLATE_ID=your_rfq_template_id_here
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key_here
```

### Step 6: Configure Domain Restrictions

1. In EmailJS dashboard, go to your **Service**
2. Navigate to **Settings** → **Allowed Domains**
3. Add:
   - `localhost` (for development)
   - Your production domain (e.g., `diceconsultancy.com`)
4. Save changes

---

## 🏃 Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The page will auto-update as you edit files.

---

## 🏗️ Building for Production

### Build the Application

```bash
npm run build
```

This creates an optimized production build in the `.next` folder.

### Test Production Build Locally

```bash
npm run start
```

### Run Type Checking

```bash
npx tsc --noEmit
```

### Run Linter

```bash
npm run lint
```

---

## 📁 Project Structure

```
dice-consultancy/
│
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout with header/footer
│   ├── page.tsx                  # Homepage
│   ├── globals.css               # Global styles
│   │
│   ├── about/page.tsx
│   ├── capabilities/
│   │   ├── page.tsx
│   │   ├── engineering-cad/page.tsx
│   │   ├── fabrication/page.tsx
│   │   └── ... (11 capability pages)
│   │
│   ├── partner-ecosystem/page.tsx
│   ├── international-support/page.tsx
│   ├── quality-safety/page.tsx
│   ├── contact/page.tsx
│   ├── post-requirement/page.tsx
│   ├── privacy-policy/page.tsx
│   └── terms/page.tsx
│
├── components/
│   ├── layout/                   # Layout components
│   │   ├── Header.tsx
│   │   ├── Navbar.tsx
│   │   ├── MobileMenu.tsx
│   │   └── Footer.tsx
│   │
│   └── shared/                   # Reusable components
│       ├── PageHero.tsx
│       ├── SectionHeading.tsx
│       ├── CTASection.tsx
│       ├── Breadcrumbs.tsx
│       └── ServiceCard.tsx
│
├── config/
│   └── site.ts                   # Site-wide configuration
│
├── data/                         # Static content
│   ├── company.ts
│   ├── navigation.ts
│   ├── capabilities.ts
│   └── industries.ts
│
├── lib/                          # Utilities
│   ├── emailjs.ts                # EmailJS integration
│   ├── validation.ts             # Form validation
│   └── utils.ts                  # General utilities
│
├── types/                        # TypeScript types
│   └── contact.ts
│
├── public/                       # Static assets
│   ├── logo/
│   └── images/
│
├── .env.example                  # Environment variables template
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.ts
└── README.md
```

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub/GitLab/Bitbucket

2. Go to [vercel.com](https://vercel.com) and sign up/login

3. Click **Add New** → **Project**

4. Import your repository

5. Configure project:
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next` (default)

6. Add environment variables:
   - Go to **Settings** → **Environment Variables**
   - Add all four EmailJS variables from `.env.local`
   - Make them available for Production, Preview, and Development

7. Click **Deploy**

8. Once deployed, update EmailJS allowed domains to include your Vercel domain

### Deploy to Netlify

1. Push code to Git repository

2. Go to [netlify.com](https://netlify.com)

3. Click **Add new site** → **Import an existing project**

4. Connect your repository

5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`

6. Add environment variables in **Site settings** → **Environment variables**

7. Deploy

### Custom Domain Setup

1. In your hosting dashboard, go to **Domains**
2. Add your custom domain
3. Update DNS records as instructed
4. Wait for SSL certificate provisioning (automatic)
5. Update EmailJS allowed domains

---

## 🧪 Testing

### Test Forms Locally

1. Ensure EmailJS is configured correctly
2. Fill out the contact form at `/contact`
3. Check if email is received at dice.ec.2020@gmail.com
4. Fill out the RFQ form at `/post-requirement`
5. Verify email delivery

### Test Responsiveness

- Desktop: 1920px, 1440px, 1280px
- Tablet: 1024px, 768px
- Mobile: 375px, 390px, 430px

### Browser Testing

Test in:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

### Accessibility Testing

```bash
# Install Lighthouse CI
npm install -g @lhci/cli

# Run Lighthouse
lhci autorun --collect.url=http://localhost:3000
```

Or use Chrome DevTools → Lighthouse tab

---

## 📧 Contact Information

**Company**: DiCE Consultancy  
**Email**: dice.ec.2020@gmail.com  
**Phone**: +91-7203050180  
**Tagline**: You Name It. We Connect It.

---

## 📝 License

© 2024 DiCE Consultancy. All rights reserved.

---

## 🆘 Troubleshooting

### EmailJS Not Working

1. **Check console for errors**: Open browser DevTools → Console
2. **Verify environment variables**: Ensure all four variables are set correctly
3. **Check EmailJS dashboard**: Verify service and templates are active
4. **Domain restrictions**: Ensure localhost or your domain is allowed
5. **Service status**: Check [EmailJS status page](https://status.emailjs.com/)

### Build Errors

1. **Clear cache**: `rm -rf .next node_modules` then `npm install`
2. **Check TypeScript**: `npx tsc --noEmit`
3. **Update dependencies**: `npm update`

### Form Validation Not Working

1. Check browser console for errors
2. Verify field names match validation functions
3. Test with simple input first

---

## 🚀 Next Steps

1. ✅ Add company logo to `/public/logo/`
2. ✅ Add high-quality industrial imagery to `/public/images/`
3. ✅ Configure EmailJS account and templates
4. ✅ Test all forms thoroughly
5. ✅ Review all content for accuracy
6. ✅ Deploy to production
7. ✅ Configure custom domain
8. ✅ Submit sitemap to Google Search Console

---

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [EmailJS Documentation](https://www.emailjs.com/docs/)
- [Vercel Deployment](https://vercel.com/docs)
- [Web Accessibility Guidelines](https://www.w3.org/WAI/WCAG22/quickref/)

---

**Built with ❤️ for DiCE Consultancy**
