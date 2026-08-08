type LogoProps = {
  size?: number
}

const PIXEL_GRID: number[] = [0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0]

export function LogoMark({ size = 22 }: LogoProps) {
  return (
    <div
      className="grid grid-cols-4 gap-[2px]"
      style={{ width: size, height: size }}
      aria-hidden
    >
      {PIXEL_GRID.map((v, i) => (
        <span
          key={i}
          className={v ? 'bg-neon' : 'bg-ink-line'}
          style={{ borderRadius: 1 }}
        />
      ))}
    </div>
  )
}

export function Logo() {
  return (
    <a href="#/" className="group flex items-center gap-3">
      <LogoMark />
      <div className="leading-none">
        <span className="block text-sm font-bold tracking-[0.2em] text-paper">
          THE PIXEL CORNER
        </span>
        <span className="block text-[10px] tracking-[0.3em] text-neon">
          FREELANCE WEB DEV
        </span>
      </div>
    </a>
  )
}
