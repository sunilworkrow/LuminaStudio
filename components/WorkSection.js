'use client'
import { useState, useRef, useEffect, useCallback } from 'react'

const projects = [
  {
    id: 1,
    category: 'Brand Identity',
    title: 'Aura Wellness',
    desc: 'Complete brand identity for a luxury wellness brand — logo, palette, packaging, and digital presence.',
    color: '#2D4739',
    accent: '#7FB069',
    year: '2024',
  },
  {
    id: 2,
    category: 'Web Design',
    title: 'Veda Architecture',
    desc: 'Minimal, immersive portfolio website for a Jaipur-based architecture firm. Next.js + Framer Motion.',
    color: '#2C2C3E',
    accent: '#C9A84C',
    year: '2024',
  },
  {
    id: 3,
    category: 'UI/UX Design',
    title: 'Bloom Finance App',
    desc: 'Mobile-first fintech dashboard redesign with emphasis on clarity, trust, and intuitive navigation.',
    color: '#1A2A3A',
    accent: '#5B9BD5',
    year: '2023',
  },
  {
    id: 4,
    category: 'Digital Campaign',
    title: 'Rasa Restaurant',
    desc: 'Full brand refresh and social campaign for a heritage restaurant chain. 3x engagement increase.',
    color: '#3D1A1A',
    accent: '#E07A5F',
    year: '2023',
  },
  {
    id: 5,
    category: 'Motion Design',
    title: 'TechSphere Launch',
    desc: 'Product launch video and animated brand assets for a SaaS startup entering the Indian market.',
    color: '#1A1A2E',
    accent: '#9B72CF',
    year: '2023',
  },
]

export default function WorkSection() {
  const [current, setCurrent] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const trackRef = useRef(null)
  const containerRef = useRef(null)
  const autoplayRef = useRef(null)

  const goTo = useCallback((index) => {
    setCurrent(((index % projects.length) + projects.length) % projects.length)
  }, [])

  const next = useCallback(() => goTo(current + 1), [current, goTo])
  const prev = useCallback(() => goTo(current - 1), [current, goTo])

  // Autoplay
  useEffect(() => {
    autoplayRef.current = setInterval(next, 5000)
    return () => clearInterval(autoplayRef.current)
  }, [next])

  const resetAutoplay = () => {
    clearInterval(autoplayRef.current)
    autoplayRef.current = setInterval(next, 5000)
  }

  // Touch / Drag support
  const handleDragStart = (e) => {
    setIsDragging(true)
    setStartX(e.type === 'mousedown' ? e.clientX : e.touches[0].clientX)
  }

  const handleDragEnd = (e) => {
    if (!isDragging) return
    const endX = e.type === 'mouseup' ? e.clientX : e.changedTouches[0].clientX
    const diff = startX - endX
    if (Math.abs(diff) > 50) {
      diff > 0 ? next() : prev()
      resetAutoplay()
    }
    setIsDragging(false)
  }

  const sectionRef = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="work" className="py-32 px-6 overflow-hidden" ref={sectionRef}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <p className="section-label mb-4">Our Work</p>
            <h2
              className="font-display text-5xl md:text-6xl text-charcoal leading-tight"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
            >
              Selected{' '}
              <span className="gold-text italic">Projects</span>
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => { prev(); resetAutoplay() }}
              className="w-12 h-12 border border-charcoal/20 hover:border-gold hover:text-gold transition-all duration-300 flex items-center justify-center text-charcoal"
              aria-label="Previous project"
            >
              ←
            </button>
            <span className="text-xs tracking-widest text-muted">
              {String(current + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
            <button
              onClick={() => { next(); resetAutoplay() }}
              className="w-12 h-12 border border-charcoal/20 hover:border-gold hover:text-gold transition-all duration-300 flex items-center justify-center text-charcoal"
              aria-label="Next project"
            >
              →
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div
          ref={containerRef}
          className="carousel-container cursor-grab active:cursor-grabbing select-none"
          onMouseDown={handleDragStart}
          onMouseUp={handleDragEnd}
          onMouseLeave={() => setIsDragging(false)}
          onTouchStart={handleDragStart}
          onTouchEnd={handleDragEnd}
        >
          <div
            ref={trackRef}
            className="carousel-track"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {projects.map((project, i) => (
              <div
                key={project.id}
                className="min-w-full"
              >
                <div className="grid md:grid-cols-5 gap-0 min-h-[500px]">
                  {/* Visual Panel */}
                  <div
                    className="md:col-span-3 relative overflow-hidden"
                    style={{ backgroundColor: project.color, minHeight: '350px' }}
                  >
                    {/* Abstract art in card */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div
                        className="w-48 h-48 rounded-full opacity-20"
                        style={{ backgroundColor: project.accent }}
                      />
                      <div
                        className="absolute w-64 h-64 rounded-full opacity-10"
                        style={{
                          backgroundColor: project.accent,
                          transform: 'translate(30%, 30%)',
                        }}
                      />
                    </div>
                    <div className="absolute top-8 left-8">
                      <span
                        className="text-[9px] tracking-[0.35em] uppercase px-3 py-1.5"
                        style={{ color: project.accent, border: `1px solid ${project.accent}40` }}
                      >
                        {project.category}
                      </span>
                    </div>
                    <div className="absolute bottom-8 left-8 right-8">
                      <p
                        className="text-6xl font-light opacity-10"
                        style={{
                          fontFamily: 'Cormorant Garamond, serif',
                          color: project.accent,
                        }}
                      >
                        {project.title}
                      </p>
                    </div>
                  </div>

                  {/* Info Panel */}
                  <div className="md:col-span-2 bg-charcoal p-10 flex flex-col justify-between">
                    <div>
                      <p className="text-gold/50 text-xs tracking-widest mb-6">{project.year}</p>
                      <h3
                        className="text-cream text-4xl mb-6 leading-tight"
                        style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
                      >
                        {project.title}
                      </h3>
                      <p className="text-cream/50 text-sm leading-relaxed font-light">
                        {project.desc}
                      </p>
                    </div>
                    <button
                      className="self-start text-xs tracking-[0.3em] uppercase text-gold border-b border-gold/30 hover:border-gold pb-0.5 transition-colors mt-8"
                    >
                      View Case Study →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => { goTo(i); resetAutoplay() }}
              className="transition-all duration-300"
              aria-label={`Go to project ${i + 1}`}
            >
              <div
                className={`h-px transition-all duration-300 ${
                  i === current ? 'w-8 bg-gold' : 'w-3 bg-charcoal/20'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
