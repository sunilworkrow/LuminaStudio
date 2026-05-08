# Lumina Studio — Next.js One Page Website

A premium, production-ready one-page website built with **Next.js 14** and **Tailwind CSS**.

## ✨ Features

- **SSR (Server-Side Rendering)** — Page rendered on server for fast loads & SEO
- **SEO Optimized** — Metadata API, JSON-LD structured data, sitemap, robots.txt, Open Graph, Twitter Cards
- **Carousel Sliders** — Portfolio carousel (with drag/swipe) + auto-rotating testimonials slider
- **Scroll Animations** — IntersectionObserver-based reveal animations
- **Responsive** — Fully mobile-first, works on all screen sizes
- **Contact Form** — Client-side form with validation and submission state
- **Custom Design** — Luxury editorial aesthetic with Cormorant Garamond + DM Sans

## 📁 File Structure

```
├── app/
│   ├── layout.js        # Root layout with SEO metadata + JSON-LD
│   ├── page.js          # Main SSR page (Server Component)
│   ├── globals.css      # Global styles + Tailwind imports
│   ├── sitemap.js       # Auto-generated sitemap for SEO
│   └── robots.js        # Robots.txt rules
├── components/
│   ├── Navbar.js        # Sticky navbar with mobile menu
│   ├── HeroSection.js   # Hero with geometric background
│   ├── AboutSection.js  # About + stats
│   ├── ServicesSection.js # 6-service grid on dark background
│   ├── WorkSection.js   # Portfolio carousel with drag/swipe
│   ├── TestimonialsSection.js # Auto-rotating testimonials slider
│   ├── ContactSection.js # Contact form + details
│   └── Footer.js        # Minimal footer
├── tailwind.config.js
├── next.config.js
└── package.json
```

## 🚀 Setup

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
http://localhost:3000

# 4. Build for production
npm run build
npm start
```

## 🎨 Customization

### Change Brand Name
- Update `siteName` in `app/layout.js` metadata
- Update `siteName` in `app/page.js` getSiteData function
- Update logo text in `components/Navbar.js`

### Change Colors
Edit `tailwind.config.js`:
```js
colors: {
  cream: '#F5F0E8',      // Background color
  charcoal: '#1A1A2E',   // Dark sections
  gold: '#C9A84C',       // Accent color
  muted: '#6B6B7B',      // Body text
}
```

### Update Projects
Edit the `projects` array in `components/WorkSection.js`

### Update Services
Edit the `services` array in `components/ServicesSection.js`

### Update Testimonials
Edit the `testimonials` array in `components/TestimonialsSection.js`

## 🔍 SEO Checklist

- [x] `<title>` and `<meta description>` via Next.js Metadata API
- [x] Open Graph tags (Facebook, WhatsApp preview)
- [x] Twitter Card tags
- [x] JSON-LD Structured Data (Organization schema)
- [x] Sitemap.xml (auto-generated)
- [x] Robots.txt
- [x] Canonical URL
- [x] Semantic HTML (main, section, nav, footer)
- [x] Alt text ready for images
- [ ] Add Google Search Console verification token in layout.js
- [ ] Replace `yourdomain.com` with actual domain
- [ ] Add real OG image at /public/og-image.jpg

## 📦 Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS 3**
- **Google Fonts** (Cormorant Garamond + DM Sans)
- Pure CSS/JS carousel (no external slider library needed)
