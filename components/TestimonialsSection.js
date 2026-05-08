'use client'
import { useState, useEffect, useCallback, useRef } from 'react'

const testimonials = [
  {
    quote:
      "Lumina transformed our brand from forgettable to iconic. The attention to detail in every design element was extraordinary. Our customer engagement doubled within three months.",
    author: 'Priya Sharma',
    role: 'CEO, Aura Wellness',
    initials: 'PS',
  },
  {
    quote:
      "Working with Lumina was the best investment we made this year. They didn't just build us a website — they built us a digital headquarters that converts visitors into clients.",
    author: 'Rahul Mehta',
    role: 'Founder, Veda Architecture',
    initials: 'RM',
  },
  {
    quote:
      "The team's ability to understand our vision and translate it into stunning visuals was remarkable. Every revision was handled with grace and every deadline was met.",
    author: 'Anjali Kapoor',
    role: 'Marketing Director, Bloom Finance',
    initials: 'AK',
  },
  {
    quote:
      "Our restaurant's social media reach grew 3x after Lumina's campaign. Their creative direction gave us a visual language that finally matched the soul of our food.",
    author: 'Vikram Singh',
    role: 'Owner, Rasa Restaurant',
    initials: 'VS',
  },
]

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0)
  const sectionRef = useRef(null)

  const next = useCallback(
    () => setCurrent((c) => (c + 1) % testimonials.length),
    []
  )

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="testimonials"
      className="py-32 px-6 bg-cream relative"
      ref={sectionRef}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="max-w-4xl mx-auto text-center">
        <div className="reveal">
          <p className="section-label mb-6">Testimonials</p>
          <h2
            className="font-display text-5xl md:text-6xl text-charcoal mb-16"
            style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
          >
            What Clients <span className="gold-text italic">Say</span>
          </h2>
        </div>

        <div className="reveal relative min-h-[280px]">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 ${
                i === current
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-4 pointer-events-none'
              }`}
            >
              {/* Quote mark */}
              <div
                className="text-8xl text-gold/20 leading-none mb-6 select-none"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                "
              </div>
              <blockquote className="text-xl md:text-2xl text-charcoal leading-relaxed mb-8 font-light italic"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                {t.quote}
              </blockquote>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-charcoal flex items-center justify-center text-cream text-xs font-medium">
                  {t.initials}
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-charcoal">{t.author}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dots nav */}
        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                i === current ? 'bg-gold scale-150' : 'bg-charcoal/20'
              }`}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
