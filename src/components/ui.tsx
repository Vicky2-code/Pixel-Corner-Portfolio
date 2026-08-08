import type { ReactNode } from 'react'

export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

type SectionTitleProps = {
  eyebrow: string
  title: string
  description?: string
  className?: string
}

export function SectionTitle({
  eyebrow,
  title,
  description,
  className = '',
}: SectionTitleProps) {
  return (
    <div className={`mb-12 ${className}`}>
      <p className="mb-2 text-xs tracking-[0.35em] text-neon">// {eyebrow}</p>
      <h2 className="text-2xl font-bold uppercase tracking-wide text-paper sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-paper-dim">
          {description}
        </p>
      )}
    </div>
  )
}

type PillProps = {
  children: ReactNode
  className?: string
}

export function Pill({ children, className = '' }: PillProps) {
  return (
    <span
      className={`inline-block border border-ink-line bg-ink-soft px-2 py-0.5 text-[11px] tracking-wider text-paper-dim ${className}`}
    >
      {children}
    </span>
  )
}

type ButtonProps = {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'outline' | 'ghost'
  className?: string
  type?: 'button' | 'submit'
}

export function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
}: ButtonProps) {
  const styles = {
    primary:
      'bg-neon text-ink hover:bg-paper border border-neon hover:border-paper',
    outline:
      'border border-neon text-neon hover:bg-neon hover:text-ink',
    ghost: 'border border-ink-line text-paper hover:border-neon hover:text-neon',
  }[variant]

  const base = `inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold tracking-[0.15em] uppercase transition-colors ${styles} ${className}`

  if (href) {
    const isSection = /^#(?!\/)/.test(href)
    if (isSection) {
      return (
        <a
          href={href}
          onClick={(e) => {
            e.preventDefault()
            scrollToSection(href.slice(1))
          }}
          className={base}
        >
          {children}
        </a>
      )
    }
    return (
      <a href={href} className={base}>
        {children}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} className={base}>
      {children}
    </button>
  )
}
