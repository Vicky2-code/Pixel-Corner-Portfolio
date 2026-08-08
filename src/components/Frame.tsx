import type { ReactNode } from 'react'

type FrameProps = {
  children: ReactNode
  className?: string
  accent?: string
}

export function Frame({ children, className = '', accent }: FrameProps) {
  const color = accent ?? 'border-ink-line'
  return (
    <div
      className={`corner-frame relative border ${color} bg-ink-soft ${className}`}
    >
      {children}
    </div>
  )
}
