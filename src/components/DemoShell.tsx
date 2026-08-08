import type { ReactNode } from 'react'
import { LogoMark } from './Logo'

type DemoShellProps = {
  brand: string
  niche: string
  children: ReactNode
}

export function DemoShell({ brand, niche, children }: DemoShellProps) {
  return (
    <div className="min-h-screen bg-ink text-paper">
      <div className="sticky top-0 z-50 border-b border-neon/30 bg-ink/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <a href="#/" className="flex items-center gap-2 text-xs tracking-[0.15em] text-paper-dim transition-colors hover:text-neon">
            <span className="text-neon">←</span> BACK TO PORTFOLIO
          </a>
          <div className="flex items-center gap-2">
            <LogoMark size={16} />
            <span className="text-xs font-bold tracking-[0.15em] text-neon">
              {niche.toUpperCase()} DEMO
            </span>
          </div>
          <span className="hidden text-[10px] tracking-[0.2em] text-paper-faint sm:block">
            {brand.toUpperCase()}
          </span>
        </div>
      </div>
      {children}
      <footer className="border-t border-ink-line bg-ink-soft py-8 text-center">
        <p className="text-[11px] tracking-[0.2em] text-paper-faint">
          CONCEPT DEMO · BUILT BY THE PIXEL CORNER —{' '}
          <a href="#/" className="text-neon hover:text-paper">
            VIEW THE FULL PORTFOLIO
          </a>
        </p>
      </footer>
    </div>
  )
}
