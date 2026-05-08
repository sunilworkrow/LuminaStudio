// This is a Server Component (SSR) - no 'use client' directive
// Data fetching happens on the server for SEO benefits

import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import ServicesSection from '@/components/ServicesSection'
import WorkSection from '@/components/WorkSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

// SSR Data fetching (example - replace with your actual data source)
async function getSiteData() {
  // In a real app, fetch from CMS, database, or API
  // This runs on the server at request time
  return {
    siteName: 'Lumina Studio',
    tagline: 'Premium Creative Design Agency',
    location: 'Jaipur, Rajasthan, India',
    foundedYear: 2016,
  }
}

// Page-level metadata (SEO) - generated server-side
export async function generateMetadata() {
  const data = await getSiteData()
  return {
    title: `${data.siteName} — ${data.tagline}`,
    description: `${data.siteName} is a ${data.tagline.toLowerCase()} based in ${data.location}. We craft digital experiences that captivate and convert.`,
  }
}

export default async function HomePage() {
  // SSR: This runs on the server before sending HTML to client
  const siteData = await getSiteData()

  return (
    <main>
      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <HeroSection />

      {/* About */}
      <AboutSection />

      {/* Services */}
      <ServicesSection />

      {/* Work - with Carousel */}
      <WorkSection />

      {/* Testimonials - with Auto-rotating Slider */}
      <TestimonialsSection />

      {/* Contact */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </main>
  )
}
