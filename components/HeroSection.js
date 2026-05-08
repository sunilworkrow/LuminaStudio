'use client'
import { useEffect, useRef } from 'react'

export default function HeroSection() {
  const heroRef = useRef(null)

  useEffect(() => {
    const el = heroRef.current
    if (el) {
      setTimeout(() => el.classList.add('visible'), 100)
    }
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background geometric art */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large circle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-gold/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-gold/5" />
        {/* Gold accent blob */}
        <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-gold/5 blur-3xl" />
        <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full bg-gold/5 blur-3xl" />
        {/* Diagonal lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-5"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="grid"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="#C9A84C"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div
        ref={heroRef}
        className="reveal max-w-5xl mx-auto px-6 text-center relative z-10"
      >
        <p className="section-label mb-6 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          Welcome to Lumina Studio
        </p>

        <h1
          className="font-display text-6xl md:text-8xl lg:text-9xl leading-none text-charcoal mb-8"
          style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }}
        >
          We Craft{' '}
          <em className="gold-text not-italic font-semibold">Digital</em>
          <br />
          Experiences
        </h1>

        <p className="text-muted max-w-xl mx-auto text-base md:text-lg leading-relaxed mb-12 font-body font-light">
          A premium creative studio shaping brands and digital worlds through
          intentional design, strategic thinking, and meticulous craft.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#work" className="btn-gold">
            View Our Work
          </a>
          <a
            href="#about"
            className="text-xs tracking-[0.3em] uppercase text-muted hover:text-charcoal transition-colors border-b border-transparent hover:border-charcoal pb-0.5"
          >
            Learn More
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-[9px] tracking-[0.3em] uppercase text-muted">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-gold to-transparent" />
        </div>
      </div>
    </section>
  )
}
