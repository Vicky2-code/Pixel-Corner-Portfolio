import { useState } from 'react'
import { DemoShell } from '../../components/DemoShell'
import {
  SALON_SERVICES,
  BRIDAL_GALLERY,
  SALON_AMBIENCE,
} from '../../data/salon'

type Tab = 'services' | 'bridal' | 'book'

export default function SalonDemo() {
  const [tab, setTab] = useState<Tab>('services')
  const [booked, setBooked] = useState(false)

  return (
    <DemoShell brand="Glow & Vows" niche="Salon & Bridal">
      {/* Hero */}
      <header className="relative overflow-hidden border-b border-ink-line">
        <div className="pixel-grid-dense absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 text-center">
          <p className="mb-3 inline-block border border-neon px-3 py-1 text-[11px] tracking-[0.3em] text-neon">
            SALON · BRIDAL · SPA
          </p>
          <h1 className="text-4xl font-black tracking-tight text-paper sm:text-5xl">
            GLOW <span className="text-neon text-glow">&</span> VOWS
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-paper-dim">
            Beauty services for everyday glow, and show-stopping looks for your
            biggest day. Book trusted artists in seconds.
          </p>
        </div>
      </header>

      {/* Tabs */}
      <nav className="sticky top-14 z-40 border-b border-ink-line bg-ink/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl gap-1 px-4">
          {(
            [
              ['services', 'SERVICES'],
              ['bridal', 'BRIDAL PORTFOLIO'],
              ['book', 'BOOK APPOINTMENT'],
            ] as [Tab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`px-4 py-3 text-[11px] font-bold tracking-widest transition-colors ${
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
        {tab === 'services' && (
          <>
            <h2 className="mb-6 text-lg font-bold uppercase tracking-widest text-paper">
              Our Services
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SALON_SERVICES.map((s) => (
                <div key={s.id} className="border border-ink-line bg-ink-soft p-5">
                  <div className="flex items-center justify-between">
                    <span className="border border-neon px-1.5 text-[9px] font-bold tracking-widest text-neon">
                      {s.category.toUpperCase()}
                    </span>
                    <span className="text-xl font-bold text-neon">{s.price}</span>
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-paper">{s.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-paper-dim">{s.desc}</p>
                  <p className="mt-3 text-[10px] tracking-[0.2em] text-paper-faint">
                    ⏱ {s.duration.toUpperCase()}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {SALON_AMBIENCE.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt="Salon ambiance"
                  loading="lazy"
                  className="h-44 w-full border border-ink-line object-cover"
                />
              ))}
            </div>
          </>
        )}

        {tab === 'bridal' && (
          <>
            <h2 className="mb-3 text-lg font-bold uppercase tracking-widest text-paper">
              Bridal Portfolio
            </h2>
            <p className="mb-6 text-xs text-paper-dim">
              Real work by our senior artists — every bride is unique, every
              look unforgettable.
            </p>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {BRIDAL_GALLERY.map((g, i) => (
                <div key={i} className="group relative aspect-[3/4] overflow-hidden border border-ink-line">
                  <img
                    src={g}
                    alt={`Bridal look ${i + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                    <p className="text-[10px] font-bold tracking-widest text-neon">
                      BRIDAL LOOK 0{i + 1}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === 'book' && (
          <div className="mx-auto max-w-xl">
            {booked ? (
              <div className="border border-neon/40 bg-ink-soft p-12 text-center">
                <p className="text-5xl text-neon">✓</p>
                <h2 className="mt-4 text-xl font-bold text-paper">APPOINTMENT REQUESTED</h2>
                <p className="mt-3 text-sm text-paper-dim">
                  Our team will confirm your slot on WhatsApp/phone within 30
                  minutes. This is a concept demo.
                </p>
                <button
                  onClick={() => setBooked(false)}
                  className="mt-6 border border-neon px-5 py-2.5 text-xs tracking-widest text-neon hover:bg-neon hover:text-ink"
                >
                  BOOK ANOTHER
                </button>
              </div>
            ) : (
              <>
                <h2 className="mb-6 text-lg font-bold uppercase tracking-widest text-paper">
                  Book an Appointment
                </h2>
                <form
                  className="space-y-4 border border-ink-line bg-ink-soft p-5"
                  onSubmit={(e) => { e.preventDefault(); setBooked(true) }}
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input required placeholder="Full Name" className="w-full border border-ink-line bg-ink px-3 py-2.5 text-sm outline-none focus:border-neon" />
                    <input required type="tel" placeholder="Phone Number" className="w-full border border-ink-line bg-ink px-3 py-2.5 text-sm outline-none focus:border-neon" />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] tracking-[0.2em] text-paper-faint">
                      SELECT SERVICE
                    </label>
                    <select className="w-full border border-ink-line bg-ink px-3 py-2.5 text-sm outline-none focus:border-neon">
                      {SALON_SERVICES.map((s) => (
                        <option key={s.id}>{s.name} — {s.price}</option>
                      ))}
                    </select>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input required type="date" className="w-full border border-ink-line bg-ink px-3 py-2.5 text-sm outline-none focus:border-neon" />
                    <select className="w-full border border-ink-line bg-ink px-3 py-2.5 text-sm outline-none focus:border-neon">
                      <option>10:00 AM</option>
                      <option>12:00 PM</option>
                      <option>2:00 PM</option>
                      <option>4:00 PM</option>
                      <option>6:00 PM</option>
                    </select>
                  </div>
                  <textarea rows={2} placeholder="Any special requests?" className="w-full resize-none border border-ink-line bg-ink px-3 py-2.5 text-sm outline-none focus:border-neon" />
                  <button type="submit" className="w-full bg-neon py-3 text-xs font-bold tracking-[0.2em] text-ink hover:bg-paper">
                    REQUEST APPOINTMENT →
                  </button>
                </form>
              </>
            )}
          </div>
        )}
      </main>
    </DemoShell>
  )
}