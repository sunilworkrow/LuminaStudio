export default function Footer() {
  return (
    <footer className="py-10 px-6 bg-charcoal border-t border-gold/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p
          className="text-cream/30 text-xs tracking-widest"
        >
          © {new Date().getFullYear()} Lumina Studio. All rights reserved.
        </p>
        <div
          className="font-display text-xl text-cream/20"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          LUMINA
        </div>
        <p className="text-cream/20 text-xs">
          Crafted with care in Jaipur, India
        </p>
      </div>
    </footer>
  )
}
