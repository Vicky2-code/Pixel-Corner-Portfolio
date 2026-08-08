import { Logo } from './Logo'
import { Button, scrollToSection } from './ui'

const LINKS = [
  { label: 'Services', id: 'services' },
  { label: 'Projects', id: 'projects' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
]

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink-line bg-ink/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Logo />
        <nav className="hidden items-center gap-6 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href="#/"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection(l.id)
              }}
              className="text-xs tracking-[0.15em] text-paper-dim transition-colors hover:text-neon"
            >
              {l.label}
            </a>
          ))}
          <Button href="#contact" className="!py-2">
            Hire Me
          </Button>
        </nav>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault()
            scrollToSection('contact')
          }}
          className="text-xs font-bold tracking-[0.15em] text-neon md:hidden"
        >
          HIRE ME
        </a>
      </div>
    </header>
  )
}
