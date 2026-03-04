# Tribe King Properties — Next.js Website

A complete, SEO-optimized real estate website for Tribe King Properties built with Next.js (Pages Router).

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Generate sitemap (run after build)
npx next-sitemap
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

---

## 📁 Project Structure

```
tribe-king-properties/
├── public/
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── site.webmanifest
│   └── favicon.ico (add your favicon here)
├── src/
│   ├── pages/
│   │   ├── _app.js          # App wrapper with global layout
│   │   ├── _document.js     # Custom HTML document
│   │   ├── index.js         # Home page
│   │   ├── about.js         # About Us page
│   │   ├── get-cash-offer.js # Get Cash Offer (Services) page
│   │   ├── faq.js           # FAQ page
│   │   ├── contact.js       # Contact Us page
│   │   ├── privacy-policy.js
│   │   ├── terms-and-conditions.js
│   │   ├── 404.js           # Custom 404 page
│   │   └── api/
│   │       ├── contact.js   # Contact form API
│   │       └── cash-offer.js # Cash offer form API
│   ├── components/
│   │   ├── Layout.js        # Main layout wrapper
│   │   ├── Navbar.js        # Navigation bar
│   │   ├── Footer.js        # Footer
│   │   ├── Logo.js          # SVG Logo component
│   │   └── SEO.js           # SEO meta tags component
│   └── styles/
│       ├── globals.css      # Global styles + CSS variables
│       ├── Navbar.module.css
│       ├── Footer.module.css
│       ├── Home.module.css
│       ├── About.module.css
│       ├── GetCashOffer.module.css
│       ├── FAQ.module.css
│       ├── Contact.module.css
│       ├── Legal.module.css
│       └── 404.module.css
├── next.config.js
├── next-sitemap.config.js
└── package.json
```

---

## 🎯 SEO Features

- ✅ Unique `<title>` and `<meta description>` per page
- ✅ Open Graph tags (Facebook, LinkedIn sharing)
- ✅ Twitter Card meta tags
- ✅ Canonical URLs
- ✅ Geo meta tags (Brooklyn, NY)
- ✅ JSON-LD Schema.org structured data:
  - `RealEstateAgent` (organization)
  - `FAQPage` (FAQ page)
  - `Service` (Get Cash Offer page)
  - `AboutPage`
  - `ContactPage`
  - `BreadcrumbList` (navigation)
  - `Review` (testimonials)
- ✅ `robots.txt` with sitemap reference
- ✅ `sitemap.xml` with all pages
- ✅ `site.webmanifest` for PWA
- ✅ Security headers (X-Frame-Options, etc.)
- ✅ Breadcrumb navigation (semantic + schema)
- ✅ Semantic HTML5 (article, nav, aside, main, etc.)
- ✅ ARIA attributes for accessibility
- ✅ Skip-to-content link

---

## 🔧 Required Setup

### 1. Add Your Favicons
Place these files in `/public/`:
- `favicon.ico`
- `favicon-16x16.png`
- `favicon-32x32.png`
- `apple-touch-icon.png` (180x180)
- `icon-192x192.png`
- `icon-512x512.png`
- `og-image.jpg` (1200x630 for social sharing)

Use [realfavicongenerator.net](https://realfavicongenerator.net) to generate all sizes.

### 2. Connect Google Tag Manager
In `src/pages/_document.js`, uncomment the GTM script and replace `GTM-XXXXXXX` with your actual GTM container ID.

### 3. Connect Google Analytics (optional, alternative to GTM)
Add your GA4 measurement ID via GTM or directly using `next/script`.

### 4. Connect Google Search Console
After deploying, verify your site at [search.google.com/search-console](https://search.google.com/search-console) and submit your sitemap.

### 5. Set Up Contact Form Backend
In `src/pages/api/contact.js` and `src/pages/api/cash-offer.js`, integrate your preferred email service:
- **SendGrid**: `npm install @sendgrid/mail` → Add `SENDGRID_API_KEY` to `.env.local`
- **Nodemailer**: `npm install nodemailer`
- **Resend**: `npm install resend`

### 6. Set Up CRM Integration (optional)
Connect the cash offer form API to your CRM (REI Blackbook, Podio, Salesforce, etc.) for automated lead management.

### 7. Environment Variables
Create `.env.local`:
```
EMAIL_TO=contact@tribekingproperties.com
SENDGRID_API_KEY=your_sendgrid_api_key
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| `--gold` | `#C9A84C` |
| `--black` | `#0A0A0A` |
| `--dark` | `#111111` |
| `--font-display` | Playfair Display (serif) |
| `--font-body` | Jost (sans-serif) |

---

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy the .next folder
```

### Self-hosted
```bash
npm run build
npm start
```

---

## 📞 Business Info

- **Company:** Tribe King Properties
- **Address:** 947 Coney Island Ave, 2nd Floor, Brooklyn, NY 11230
- **Phone:** +1 (929) 308-9191
- **Email:** contact@tribekingproperties.com
- **Website:** www.tribekingproperties.com
