'use client'
import { useEffect, useRef } from 'react'

const services = [
  {
    number: '01',
    title: 'Brand Identity',
    desc: 'Logo design, visual systems, typography, color palettes — we build brands that resonate and endure across every touchpoint.',
    tags: ['Logo Design', 'Brand Guidelines', 'Visual Identity'],
  },
  {
    number: '02',
    title: 'Web Design & Dev',
    desc: 'Beautiful, performant websites built with Next.js and Tailwind CSS. SSR-powered, SEO-ready, and pixel-perfect.',
    tags: ['Next.js', 'Tailwind CSS', 'SEO Optimized'],
  },
  {
    number: '03',
    title: 'UI/UX Design',
    desc: 'User-centered interfaces that balance aesthetics with usability. From wireframes to polished prototypes.',
    tags: ['User Research', 'Wireframing', 'Prototyping'],
  },
  {
    number: '04',
    title: 'Digital Marketing',
    desc: 'Strategy-driven campaigns that attract, engage, and convert. SEO, content, social — full-spectrum digital growth.',
    tags: ['SEO', 'Content Strategy', 'Social Media'],
  },
  {
    number: '05',
    title: 'Motion & Video',
    desc: 'Animations, explainer videos, and motion graphics that bring your brand to life and captivate your audience.',
    tags: ['After Effects', 'Motion Graphics', 'Video Editing'],
  },
  {
    number: '06',
    title: 'Photography',
    desc: 'Product, architectural, and lifestyle photography that communicates your brand story with stunning visual precision.',
    tags: ['Product Shoots', 'Lifestyle', 'Post-Production'],
  },
]

export default function ServicesSection() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="services"
      className="py-32 px-6 bg-charcoal relative overflow-hidden"
      ref={ref}
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="reveal text-center mb-20">
          <p className="section-label mb-6">What We Do</p>
          <h2
            className="font-display text-5xl md:text-7xl text-cream leading-tight"
            style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }}
          >
            Services Built for{' '}
            <span className="gold-text italic">Impact</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-gold/10">
          {services.map((service, i) => (
            <div
              key={i}
              className="reveal bg-charcoal p-8 group hover:bg-gold/5 transition-colors duration-500 cursor-default"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <span className="text-gold/30 font-display text-4xl font-light block mb-4"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                {service.number}
              </span>
              <h3
                className="text-cream text-xl mb-4 group-hover:text-gold transition-colors duration-300"
                style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: '1.4rem' }}
              >
                {service.title}
              </h3>
              <p className="text-cream/50 text-sm leading-relaxed mb-6 font-light">
                {service.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag, j) => (
                  <span
                    key={j}
                    className="text-[9px] tracking-[0.2em] uppercase text-gold/60 border border-gold/20 px-2.5 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
