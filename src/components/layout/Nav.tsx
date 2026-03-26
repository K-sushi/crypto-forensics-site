import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { href: '#pain', label: '課題' },
  { href: '#results', label: '実績' },
  { href: '#research', label: 'リサーチ' },
  { href: '#contact', label: '相談' },
] as const

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav
      className={[
        'fixed top-0 w-full z-50 transition-all duration-300',
        scrolled
          ? 'bg-bg/[0.96] backdrop-blur-xl border-b border-border-line shadow-[0_1px_8px_rgba(0,0,0,0.3)]'
          : 'bg-bg/[0.88] backdrop-blur-md border-b border-transparent',
      ].join(' ')}
      aria-label="Main navigation"
    >
      <div className="max-w-content mx-auto px-6 h-14 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 text-white no-underline group">
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="w-5 h-5 transition-transform group-hover:rotate-12"
            aria-hidden="true"
          >
            <circle cx="10" cy="10" r="8" />
            <path d="M10 2v16M2 10h16M4.5 4.5l11 11M15.5 4.5l-11 11" />
          </svg>
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.08em]">
            Crypto Forensics
          </span>
        </a>

        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[11px] font-mono font-semibold uppercase tracking-[0.08em] text-text-muted hover:text-white transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-orange transition-all group-hover:w-full" />
            </a>
          ))}
          <a
            href="#contact"
            className="text-[10px] font-mono font-bold uppercase tracking-[0.08em] bg-orange text-white px-4 py-2 hover:bg-orange-hover transition-colors"
          >
            無料相談
          </a>
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          <span
            className={[
              'block w-5 h-px bg-white transition-all',
              menuOpen ? 'rotate-45 translate-y-[4px]' : '',
            ].join(' ')}
          />
          <span
            className={[
              'block w-5 h-px bg-white transition-all',
              menuOpen ? 'opacity-0' : '',
            ].join(' ')}
          />
          <span
            className={[
              'block w-5 h-px bg-white transition-all',
              menuOpen ? '-rotate-45 -translate-y-[4px]' : '',
            ].join(' ')}
          />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-panel backdrop-blur-xl border-t border-border-line px-6 py-6 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-[11px] font-mono font-semibold uppercase tracking-[0.08em] text-text-muted hover:text-white transition-colors py-2"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="text-[10px] font-mono font-bold uppercase tracking-[0.08em] bg-orange text-white px-4 py-3 text-center hover:bg-orange-hover transition-colors"
          >
            無料相談
          </a>
        </div>
      )}
    </nav>
  )
}
