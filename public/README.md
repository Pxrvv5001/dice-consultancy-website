# Public Assets Directory

This directory contains all static assets (images, logos, icons) for the DiCE Consultancy website.

## 📁 Directory Structure

```
public/
├── logo/                    # Company logo files
│   └── dice-logo.png       # Main logo (recommended: PNG or SVG)
│
├── images/
│   ├── hero/               # Homepage hero images
│   ├── engineering/        # Engineering & CAD service images
│   ├── fabrication/        # Fabrication service images
│   ├── manufacturing/      # Precision manufacturing images
│   ├── machinery/          # Capex & machineries images
│   ├── supply-chain/       # Supply chain images
│   ├── surplus/            # Surplus materials images
│   ├── welding/            # Exotic welding images
│   ├── manpower/           # Skilled manpower images
│   ├── cleanroom/          # Controlled environments images
│   ├── technical/          # Technical support images
│   ├── other/              # Other categories images
│   └── industries/         # Industry sector images
│
└── favicon.ico             # Website favicon
```

## 🖼️ Image Requirements

### Logo Files ✅ COMPLETE

**Location:** `public/logo/`

1. **dice-logo.png** ✅ UPLOADED
   - Format: PNG with transparent background
   - Ready to use in header, footer, and throughout the site

2. **dice-logo.jpg** ✅ UPLOADED
   - Format: JPG with white background
   - Alternative version for specific use cases

### Hero Images

**Location:** `public/images/hero/`

1. **hero-main.jpg**
   - Homepage hero image
   - Recommended size: 1920x1080px
   - Subject: Modern manufacturing/engineering/industrial scene
   - Format: JPG (optimized for web, 80-85% quality)

### Capability Images

Each capability category needs at least one hero image:

**Locations:** `public/images/[category-name]/`

1. **Engineering & CAD** (`engineering/`)
   - `hero.jpg` - CAD workstation, 3D modeling, engineering drawings
   - Size: 1200x800px minimum

2. **Fabrication** (`fabrication/`)
   - `hero.jpg` - Pressure vessels, heat exchangers, industrial fabrication
   - Size: 1200x800px minimum

3. **Precision Manufacturing** (`manufacturing/`)
   - `hero.jpg` - CNC machining, precision cutting, manufacturing floor
   - Size: 1200x800px minimum

4. **Capex & Machineries** (`machinery/`)
   - `hero.jpg` - Industrial machinery, automation, robotics
   - Size: 1200x800px minimum

5. **Supply Chain** (`supply-chain/`)
   - `hero.jpg` - Forgings, castings, industrial materials
   - Size: 1200x800px minimum

6. **Surplus Materials** (`surplus/`)
   - `hero.jpg` - Industrial inventory, materials storage
   - Size: 1200x800px minimum

7. **Exotic Welding** (`welding/`)
   - `hero.jpg` - Titanium welding, clean-room welding, specialist welding
   - Size: 1200x800px minimum

8. **Skilled Manpower** (`manpower/`)
   - `hero.jpg` - Skilled workers, welders, technicians
   - Size: 1200x800px minimum

9. **Controlled Environments** (`cleanroom/`)
   - `hero.jpg` - Clean room facilities, controlled environments
   - Size: 1200x800px minimum

10. **Technical Support** (`technical/`)
    - `hero.jpg` - CCTV systems, technical equipment, IT infrastructure
    - Size: 1200x800px minimum

11. **Other Categories** (`other/`)
    - `hero.jpg` - General industrial/manufacturing
    - Size: 1200x800px minimum

### Industry Images

**Location:** `public/images/industries/`

Create images for each industry sector (optional but recommended):
- `oil-gas.jpg`
- `energy.jpg`
- `nuclear.jpg`
- `renewable.jpg`
- `food.jpg`
- `pharma.jpg`
- `chemical.jpg`
- `manufacturing.jpg`

Size: 600x400px

### Favicon

**Location:** `public/favicon.ico`

- Standard 32x32px favicon
- Can be generated from logo using online tools
- Alternative: Create `favicon.png` (32x32px) and Next.js will handle conversion

## 📝 Image Guidelines

### Quality Standards
- **Resolution:** High-resolution (2x for retina displays)
- **Format:** JPG for photos, PNG for graphics with transparency, SVG for logos
- **Optimization:** Compress for web (80-85% quality for JPG)
- **File Size:** Keep under 500KB per image where possible

### Content Guidelines
- **Relevant:** Images should match the capability/section content
- **Professional:** High-quality, professional industrial imagery
- **Authentic:** Prefer actual photos over generic stock images
- **Consistent:** Similar lighting, style, and quality across images
- **Licensed:** Ensure commercial use rights for all images

### Naming Conventions
- Use lowercase
- Separate words with hyphens
- Descriptive names (e.g., `cnc-machining.jpg`, not `img001.jpg`)
- Consistent naming pattern

## 🎨 Placeholder Images (Temporary)

If you don't have images yet, you can use:

1. **Placeholder Services:**
   - https://placehold.co/ (e.g., `https://placehold.co/1200x800/09264B/FFFFFF?text=Engineering`)
   - https://via.placeholder.com/

2. **Free Stock Photos:**
   - Unsplash (https://unsplash.com/) - Industrial/manufacturing categories
   - Pexels (https://pexels.com/) - Industrial photography
   - Pixabay (https://pixabay.com/) - Free commercial use

3. **AI-Generated Images:**
   - Can use AI tools for industrial scenes
   - Ensure licensing allows commercial use

## 🔧 Using Images in Code

### In React Components:

```tsx
import Image from 'next/image';

// Logo
<Image
  src="/logo/dice-logo.png"
  alt="DiCE Consultancy"
  width={200}
  height={200}
/>

// Hero image
<Image
  src="/images/hero/hero-main.jpg"
  alt="Industrial Engineering"
  fill
  className="object-cover"
  priority
/>

// Capability image
<Image
  src="/images/engineering/hero.jpg"
  alt="Engineering & CAD Services"
  width={1200}
  height={800}
/>
```

### Important Notes:
- Always use Next.js `<Image>` component (not `<img>`)
- Provide `alt` text for accessibility
- Use `priority` prop for above-the-fold images
- Use `fill` for responsive full-width images

## ✅ Quick Start Checklist

### Minimum Required (To Get Started):
- [x] Add company logo to `public/logo/dice-logo.png` ✅ COMPLETE
- [ ] Add homepage hero image to `public/images/hero/hero-main.jpg`
- [ ] Add favicon to `public/favicon.ico` (optional)

### Recommended (For Complete Site):
- [ ] Add hero images for all 11 capability categories
- [ ] Add industry sector images
- [ ] Optimize all images for web
- [ ] Verify all images display correctly

### Optional (Enhanced Experience):
- [ ] Add multiple images per capability
- [ ] Create image galleries
- [ ] Add team photos (if applicable)
- [ ] Add client logos (if permitted)

## 📞 Need Help?

If you need help sourcing or creating images:
1. Review the image guidelines above
2. Check free stock photo websites
3. Consider hiring a photographer for authentic industrial shots
4. Use placeholder images temporarily during development

---

**Note:** Images are essential for the professional appearance of the website. Even placeholder images are better than broken image links during development.
