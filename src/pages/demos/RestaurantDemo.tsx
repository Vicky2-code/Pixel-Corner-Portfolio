import { useState } from 'react'
import { DemoShell } from '../../components/DemoShell'
import { MENU, MENU_CATEGORIES, GALLERY } from '../../data/menu'

type Tab = 'menu' | 'gallery' | 'visit'

export default function RestaurantDemo() {
  const [tab, setTab] = useState<Tab>('menu')
  const [cat, setCat] = useState('all')
  const [booked, setBooked] = useState(false)

  const items =
    cat === 'all' ? MENU : MENU.filter((m) => m.category === cat)

  return (
    <DemoShell brand="Spice Junction" niche="Restaurant & Cafe">
      {/* Brand header */}
      <header className="relative overflow-hidden border-b border-ink-line">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&q=80&auto=format&fit=crop"
          alt="Spice Junction"
          className="h-56 w-full object-cover sm:h-72"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-4 pb-6">
          <p className="mb-2 inline-block bg-neon px-2 py-0.5 text-[10px] font-bold tracking-widest text-ink">
            AUTHENTIC INDIAN CUISINE
          </p>
          <h1 className="text-3xl font-black tracking-tight text-paper sm:text-4xl">
            SPICE JUNCTION
          </h1>
          <p className="mt-1 text-xs tracking-[0.2em] text-paper-dim">
            OPEN DAILY · 11:00 AM – 11:00 PM
          </p>
        </div>
      </header>

      {/* Tabs */}
      <nav className="sticky top-14 z-40 border-b border-ink-line bg-ink/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl gap-1 px-4">
          {(
            [
              ['menu', 'MENU'],
              ['gallery', 'GALLERY'],
              ['visit', 'FIND US'],
            ] as [Tab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`px-4 py-3 text-[11px] tracking-widest transition-colors ${
                tab === id
                  ? 'border-b-2 border-neon text-neon'
                  : 'text-paper-dim hover:text-paper'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-4 py-10">
        {tab === 'menu' && (
          <>
            <div className="mb-6 flex flex-wrap gap-2">
              {MENU_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCat(c.id)}
                  className={`border px-3 py-1.5 text-[11px] tracking-widest transition-colors ${
                    cat === c.id
                      ? 'border-neon bg-neon text-ink'
                      : 'border-ink-line text-paper-dim hover:border-neon hover:text-neon'
                  }`}
                >
                  {c.label.toUpperCase()}
                </button>
              ))}
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((m) => (
                <div key={m.id} className="flex flex-col border border-ink-line bg-ink-soft p-0">
                  {m.image && (
                    <img
                      src={m.image}
                      alt={m.name}
                      loading="lazy"
                      className="h-36 w-full object-cover"
                    />
                  )}
                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-sm font-bold text-paper">{m.name}</h3>
                      <span className="shrink-0 text-sm font-bold text-neon">
                        ₹{m.price}
                      </span>
                    </div>
                    <p className="mt-1 flex-1 text-xs leading-relaxed text-paper-dim">
                      {m.desc}
                    </p>
                    <div className="mt-3 flex gap-2">
                      <span className={`border px-1.5 py-0.5 text-[9px] tracking-widest ${m.veg ? 'border-neon text-neon' : 'border-red-400/60 text-red-300'}`}>
                        {m.veg ? 'VEG' : 'NON-VEG'}
                      </span>
                      {m.spicy && (
                        <span className="border border-amber-400/60 px-1.5 py-0.5 text-[9px] tracking-widest text-amber-300">
                          SPICY 🔥
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === 'gallery' && (
          <>
            <h2 className="mb-6 text-lg font-bold uppercase tracking-widest text-paper">
              Gallery
            </h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {GALLERY.map((g, i) => (
                <div key={i} className="group relative aspect-square overflow-hidden border border-ink-line">
                  <img
                    src={g}
                    alt={`Gallery ${i + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </>
        )}

        {tab === 'visit' && (
          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h2 className="mb-5 text-lg font-bold uppercase tracking-widest text-paper">
                Visit Us
              </h2>
              <div className="space-y-4 border border-ink-line bg-ink-soft p-5 text-sm">
                <p className="text-paper-dim">
                  <span className="text-neon">@</span>&nbsp; 14 Market Road, MG
                  Road, Mumbai
                </p>
                <p className="text-paper-dim">
                  <span className="text-neon">@</span>&nbsp; +91 98765 43210
                </p>
                <p className="text-paper-dim">
                  <span className="text-neon">@</span>&nbsp; hello@spicejunction.in
                </p>
                <p className="text-paper-dim">
                  <span className="text-neon">@</span>&nbsp; Mon – Sun · 11:00
                  AM – 11:00 PM
                </p>
              </div>
              <div className="mt-5 border border-ink-line bg-ink-soft p-5">
                <p className="mb-4 text-[11px] font-bold tracking-[0.25em] text-neon">
                  RESERVE A TABLE
                </p>
                {booked ? (
                  <p className="text-sm text-neon">✓ Table reserved! See you soon.</p>
                ) : (
                  <form
                    className="space-y-3"
                    onSubmit={(e) => { e.preventDefault(); setBooked(true) }}
                  >
                    <input required placeholder="Name" className="w-full border border-ink-line bg-ink px-3 py-2 text-sm outline-none focus:border-neon" />
                    <input required type="tel" placeholder="Phone" className="w-full border border-ink-line bg-ink px-3 py-2 text-sm outline-none focus:border-neon" />
                    <input required type="date" className="w-full border border-ink-line bg-ink px-3 py-2 text-sm outline-none focus:border-neon" />
                    <select className="w-full border border-ink-line bg-ink px-3 py-2 text-sm outline-none focus:border-neon">
                      <option>2 people</option>
                      <option>4 people</option>
                      <option>6 people</option>
                      <option>8+ people</option>
                    </select>
                    <button type="submit" className="w-full bg-neon py-2.5 text-xs font-bold tracking-[0.2em] text-ink hover:bg-paper">
                      BOOK NOW
                    </button>
                  </form>
                )}
              </div>
            </div>
            <div>
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center border border-ink-line bg-ink-soft text-center">
                <div className="pixel-grid-dense flex h-full w-full flex-col items-center justify-center p-8">
                  <p className="text-6xl font-black text-neon">📍</p>
                  <p className="mt-4 text-[11px] tracking-[0.3em] text-neon">
                    EMBEDDED GOOGLE MAP
                  </p>
                  <p className="mt-2 max-w-xs text-xs text-paper-dim">
                    A live interactive map of the restaurant location renders
                    here on the real website.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </DemoShell>
  )
}