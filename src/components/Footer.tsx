import { Logo } from './Logo'
import { scrollToSection } from './ui'

const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/the.pixelcorner/' },
  { label: 'GitHub', href: 'https://github.com/Vicky2-code' },
  { label: 'Email', href: 'mailto:svigneshvicky229@gmail.com' },
]

export function Footer() {
  return (
    <footer className="border-t border-ink-line bg-ink-soft">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 text-xs leading-relaxed text-paper-dim">
            Freelance web development for every niche — clean, fast, and built
            to sell.
          </p>
        </div>
        <div>
          <p className="mb-3 text-xs font-bold tracking-[0.25em] text-neon">
            // NAVIGATE
          </p>
          <ul className="space-y-2 text-xs text-paper-dim">
            <li><a href="#/" onClick={(e) => { e.preventDefault(); scrollToSection('services') }} className="hover:text-neon">Services</a></li>
            <li><a href="#/" onClick={(e) => { e.preventDefault(); scrollToSection('projects') }} className="hover:text-neon">Projects</a></li>
            <li><a href="#/" onClick={(e) => { e.preventDefault(); scrollToSection('about') }} className="hover:text-neon">About</a></li>
            <li><a href="#/" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }} className="hover:text-neon">Contact</a></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs font-bold tracking-[0.25em] text-neon">
            // CONNECT
          </p>
          <ul className="space-y-2 text-xs text-paper-dim">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="hover:text-neon">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-line px-4 py-4 text-center">
        <p className="text-[11px] tracking-[0.2em] text-paper-faint">
          © {new Date().getFullYear()} THE PIXEL CORNER — ALL RIGHTS RESERVED
        </p>
      </div>
    </footer>
  )
}
