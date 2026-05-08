'use client'
import { useState, useRef, useEffect } from 'react'

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => {
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    }, 1500)
  }

  return (
    <section id="contact" className="py-32 px-6 bg-charcoal relative overflow-hidden" ref={ref}>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-20">
          {/* Left */}
          <div className="reveal">
            <p className="section-label mb-6">Get In Touch</p>
            <h2
              className="font-display text-5xl md:text-6xl text-cream leading-tight mb-8"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
            >
              Let's Build Something{' '}
              <span className="gold-text italic">Together</span>
            </h2>
            <p className="text-cream/50 leading-relaxed mb-12 font-light">
              Whether you're starting from scratch or looking to elevate an
              existing brand, we'd love to hear from you. Let's create something
              extraordinary.
            </p>

            <div className="space-y-6">
              <div>
                <p className="text-[9px] tracking-[0.35em] uppercase text-gold mb-2">Email</p>
                <a
                  href="mailto:hello@luminastudio.in"
                  className="text-cream hover:text-gold transition-colors"
                >
                  hello@luminastudio.in
                </a>
              </div>
              <div>
                <p className="text-[9px] tracking-[0.35em] uppercase text-gold mb-2">Phone</p>
                <a href="tel:+919876543210" className="text-cream hover:text-gold transition-colors">
                  +91 98765 43210
                </a>
              </div>
              <div>
                <p className="text-[9px] tracking-[0.35em] uppercase text-gold mb-2">Studio</p>
                <p className="text-cream/70">Jaipur, Rajasthan, India</p>
              </div>
            </div>

            <div className="flex gap-4 mt-12">
              {['Instagram', 'Behance', 'LinkedIn', 'Twitter'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-[9px] tracking-[0.2em] uppercase text-cream/40 hover:text-gold transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Right - Form */}
          <div className="reveal" style={{ transitionDelay: '0.2s' }}>
            {status === 'sent' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <div className="w-16 h-16 border border-gold rounded-full flex items-center justify-center mb-6 text-gold text-2xl">
                  ✓
                </div>
                <h3 className="text-cream text-2xl mb-3" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                  Message Received
                </h3>
                <p className="text-cream/50 text-sm">
                  We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {[
                  { name: 'name', label: 'Your Name', type: 'text', placeholder: 'Rahul Sharma' },
                  { name: 'email', label: 'Email Address', type: 'email', placeholder: 'rahul@example.com' },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="text-[9px] tracking-[0.35em] uppercase text-gold/70 block mb-2">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      name={field.name}
                      value={form[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required
                      className="w-full bg-transparent border-b border-cream/20 focus:border-gold py-3 text-cream placeholder:text-cream/20 outline-none transition-colors text-sm"
                    />
                  </div>
                ))}

                <div>
                  <label className="text-[9px] tracking-[0.35em] uppercase text-gold/70 block mb-2">
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    required
                    rows={5}
                    className="w-full bg-transparent border-b border-cream/20 focus:border-gold py-3 text-cream placeholder:text-cream/20 outline-none transition-colors resize-none text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-gold w-full text-center mt-4 disabled:opacity-50"
                >
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
