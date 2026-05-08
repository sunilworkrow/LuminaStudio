'use client'
import { useEffect, useRef } from 'react'

const stats = [
  { value: '150+', label: 'Projects Delivered' },
  { value: '8+', label: 'Years of Craft' },
  { value: '40+', label: 'Happy Clients' },
  { value: '12', label: 'Awards Won' },
]

export default function AboutSection() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.15 }
    )
    const els = ref.current?.querySelectorAll('.reveal')
    els?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="py-32 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          {/* Left - Image collage */}
          <div className="reveal relative h-[500px]">
            <div className="absolute top-0 left-0 w-[65%] h-[75%] bg-charcoal rounded-sm overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-charcoal via-charcoal/90 to-gold/20 flex items-center justify-center">
                <span
                  className="text-7xl opacity-20 text-cream"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  L
                </span>
              </div>
            </div>
            <div className="absolute bottom-0 right-0 w-[55%] h-[60%] bg-gold/10 border border-gold/30 rounded-sm flex items-end p-6">
              <p
                className="text-5xl font-300 text-charcoal leading-none"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                "Design is <em>intelligence</em> made visible."
              </p>
            </div>
            {/* Floating accent */}
            <div className="absolute top-[45%] right-[20%] w-12 h-12 border-2 border-gold rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-gold rounded-full" />
            </div>
          </div>

          {/* Right - Content */}
          <div className="reveal" style={{ transitionDelay: '0.2s' }}>
            <p className="section-label mb-6">About Us</p>
            <h2
              className="font-display text-5xl md:text-6xl leading-tight text-charcoal mb-6"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
            >
              A Studio Built on{' '}
              <span className="gold-text">Obsessive</span> Detail
            </h2>
            <div className="divider mb-8" style={{ margin: '0 0 2rem 0' }} />
            <p className="text-muted leading-relaxed mb-6 font-light">
              Founded in Jaipur, we are a collective of designers, strategists,
              and storytellers who believe that great design isn't just seen —
              it's felt. Every pixel, every word, every interaction is crafted
              with intention.
            </p>
            <p className="text-muted leading-relaxed mb-10 font-light">
              We partner with ambitious brands who refuse to be ordinary. From
              startups to established enterprises, we transform visions into
              unforgettable digital experiences.
            </p>
            <a href="#services" className="btn-gold">
              Our Services
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="reveal grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 pt-16 border-t border-gold/20">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <p
                className="font-display text-5xl text-charcoal mb-2 gold-text"
                style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 600 }}
              >
                {stat.value}
              </p>
              <p className="text-xs tracking-[0.2em] uppercase text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
