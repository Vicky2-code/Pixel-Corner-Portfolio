import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { SectionTitle, Button, Pill } from '../components/ui'
import { Frame } from '../components/Frame'
import {
  PROJECTS,
  SERVICES,
  TESTIMONIALS,
  STATS,
  TECH_STACK,
  CONTACT,
  type Project,
} from '../data/site'
import { useState } from 'react'
import profileImg from '../assets/profile.png'

function Hero() {
  return (
    <section className="pixel-grid relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-24 lg:grid-cols-[1.2fr_0.8fr] lg:py-32">
        <div className="reveal">
          <p className="mb-4 inline-flex items-center gap-2 border border-ink-line bg-ink-soft px-3 py-1 text-[11px] tracking-[0.3em] text-neon">
            <span className="h-1.5 w-1.5 animate-pulse bg-neon" />
            AVAILABLE FOR FREELANCE WORK
          </p>
          <h1 className="text-4xl font-bold leading-tight text-paper sm:text-5xl lg:text-6xl">
            HI, I'M <span className="text-neon text-glow">VIGNESH S.</span>
            <br />
            I BUILD WEBSITES.
          </h1>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-paper-dim sm:text-base">
            I'm the freelance web developer behind{' '}
            <span className="text-paper">The Pixel Corner</span>. From
            e-commerce stores to booking systems — I design and build
            professional websites for{' '}
            <span className="text-neon">every niche</span>, helping small
            businesses look big and sell more.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="#projects">View My Work</Button>
            <Button href="#contact" variant="outline">
              Get a Quote
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap gap-6">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-bold text-neon">{s.value}</p>
                <p className="text-[10px] tracking-[0.2em] text-paper-faint">
                  {s.label.toUpperCase()}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div
          className="reveal mx-auto w-full max-w-sm lg:max-w-none"
          style={{ animationDelay: '0.15s' }}
        >
          <Frame className="p-6">
            <div className="pixel-grid-dense -m-2 p-6">
              <div className="mb-4 flex items-center justify-between text-[11px] tracking-[0.25em] text-paper-faint">
                <span>// PROFILE</span>
                <span className="text-neon">● ONLINE</span>
              </div>
              <div className="relative mx-auto aspect-[4/5] w-full overflow-hidden border border-ink-line bg-ink">
                <img
                  src={profileImg}
                  alt="Vignesh S — freelance web developer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-4 space-y-1 text-xs">
                <p className="font-bold tracking-widest text-paper">
                  VIGNESH S
                </p>
                <p className="text-neon">
                  <span className="text-paper-faint">role: </span>freelance_web_dev
                </p>
                <p className="text-paper-dim">
                  <span className="text-paper-faint">$ </span>build('your_website')
                </p>
                <p className="caret text-paper-faint">status: available</p>
              </div>
            </div>
          </Frame>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-24">
      <SectionTitle
        eyebrow="services"
        title="What I Can Do For You"
        description="Every business is different. I build the right solution for your niche — no templates, no shortcuts."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Frame key={s.title} className="group p-6 transition-colors hover:border-neon">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xl text-neon">{s.icon}</span>
              <span className="text-[10px] tracking-[0.2em] text-paper-faint">
                0{i + 1}
              </span>
            </div>
            <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-paper">
              {s.title}
            </h3>
            <p className="text-xs leading-relaxed text-paper-dim">{s.desc}</p>
          </Frame>
        ))}
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <a href={`#/demo/${project.slug}`} className="group block">
      <Frame className="overflow-hidden transition-colors hover:border-neon">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 border border-neon bg-ink/80 px-2 py-0.5 text-[10px] tracking-[0.2em] text-neon">
            {project.niche.toUpperCase()}
          </span>
          <span className="absolute right-3 top-3 bg-neon px-2 py-0.5 text-[10px] font-bold tracking-widest text-ink">
            LIVE DEMO →
          </span>
        </div>
        <div className="p-5">
          <h3 className="text-base font-bold uppercase tracking-wide text-paper group-hover:text-neon">
            {project.title}
          </h3>
          <p className="mt-1 text-[11px] tracking-[0.2em] text-neon">
            {project.tagline.toUpperCase()}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-paper-dim">
            {project.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <Pill key={t}>{t}</Pill>
            ))}
          </div>
          <p className="mt-4 text-[11px] tracking-widest text-paper-faint">
            ▶ {project.result.toUpperCase()}
          </p>
        </div>
      </Frame>
    </a>
  )
}

function Projects() {
  return (
    <section id="projects" className="border-y border-ink-line bg-ink-soft py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle
          eyebrow="portfolio"
          title="Selected Work & Live Demos"
          description="Four case studies, each a complete, clickable demo built for a different business niche. Explore them like a real customer would."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
        <p className="mt-8 border border-ink-line bg-ink px-4 py-3 text-center text-[11px] tracking-[0.2em] text-paper-faint">
          EVERY DEMO ABOVE IS A REAL, WORKING WEBSITE — YOURS COULD BE NEXT.
        </p>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-24">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <SectionTitle
            eyebrow="about"
            title="About Vignesh S"
            description="The developer behind The Pixel Corner."
          />
          <div className="space-y-4 text-sm leading-relaxed text-paper-dim">
            <p>
              I'm <span className="text-paper">Vignesh S</span>, a freelance
              web developer from India. The Pixel Corner started with one
              simple idea:{' '}
              <span className="text-paper">
                small businesses deserve big-website quality.
              </span>{' '}
              I design and code every site from scratch — no bloated page
              builders, no cookie-cutter templates.
            </p>
            <p>
              I've built online stores, billing dashboards, restaurant sites,
              and salon booking systems. Whatever your niche, I turn your idea
              into a fast, beautiful, mobile-friendly website that brings in
              customers — and I'm here to support you long after launch.
            </p>
            <p className="text-neon">
              {'>>'} you dream it, i build it — pixel by pixel.
            </p>
          </div>
          <div className="mt-8">
            <p className="mb-3 text-xs font-bold tracking-[0.25em] text-neon">
              // TECH STACK
            </p>
            <div className="flex flex-wrap gap-2">
              {TECH_STACK.map((t) => (
                <Pill key={t}>{t}</Pill>
              ))}
            </div>
          </div>
        </div>
        <Frame className="p-8">
          <p className="mb-6 text-xs font-bold tracking-[0.25em] text-neon">
            // PROCESS — HOW WE WORK
          </p>
          <ol className="space-y-5">
            {[
              ['01', 'Discovery Call', 'We discuss your business, goals, and what you need the website to achieve.'],
              ['02', 'Design & Build', 'I craft the design and develop the site, keeping you updated at every step.'],
              ['03', 'Review & Launch', 'You test everything, we polish the details, then go live.'],
              ['04', 'Support', 'I stay available after launch for tweaks, updates, and anything you need.'],
            ].map(([n, t, d]) => (
              <li key={n} className="flex gap-4">
                <span className="font-bold text-neon">{n}</span>
                <div>
                  <p className="text-sm font-bold uppercase tracking-wide text-paper">
                    {t}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-paper-dim">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </Frame>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="border-y border-ink-line bg-ink-soft py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle
          eyebrow="testimonials"
          title="What Clients Say"
        />
        <div className="grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <Frame key={t.name} className="flex flex-col p-6">
              <p className="text-2xl leading-none text-neon">"</p>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-paper-dim">
                {t.quote}
              </p>
              <div className="mt-5 flex items-center gap-3 border-t border-ink-line pt-4">
                <div className="flex h-9 w-9 items-center justify-center border border-neon text-xs font-bold text-neon">
                  {t.initials}
                </div>
                <div>
                  <p className="text-xs font-bold text-paper">{t.name}</p>
                  <p className="text-[10px] tracking-[0.15em] text-paper-faint">
                    {t.role.toUpperCase()}
                  </p>
                </div>
              </div>
            </Frame>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-24">
      <SectionTitle
        eyebrow="contact"
        title="Let's Build Your Website"
        description="Tell me about your business and I'll get back to you within 24 hours with ideas and a quote."
      />
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Frame className="p-6">
          <p className="mb-5 text-xs font-bold tracking-[0.25em] text-neon">
            // DIRECT LINE
          </p>
          <div className="space-y-4 text-sm">
            <p className="text-paper-dim">
              <span className="text-neon">@</span> email —{' '}
              <a href={`mailto:${CONTACT.email}`} className="text-paper hover:text-neon">
                {CONTACT.email}
              </a>
            </p>
            <p className="text-paper-dim">
              <span className="text-neon">@</span> whatsapp —{' '}
              <a href={CONTACT.whatsappLink} target="_blank" rel="noreferrer" className="text-paper hover:text-neon">
                {CONTACT.whatsapp}
              </a>
            </p>
            <p className="text-paper-dim">
              <span className="text-neon">@</span> instagram —{' '}
              <a
                href="https://www.instagram.com/the.pixelcorner/"
                target="_blank"
                rel="noreferrer"
                className="text-paper hover:text-neon"
              >
                @the.pixelcorner
              </a>
            </p>
          </div>
          <div className="mt-8">
            <Button href={CONTACT.whatsappLink} className="w-full">
              Chat on WhatsApp
            </Button>
          </div>
          <div className="mt-6 pixel-grid-dense flex items-center justify-center gap-2 border border-ink-line p-4 text-[10px] tracking-[0.25em] text-paper-faint">
            <span className="h-1.5 w-1.5 animate-pulse bg-neon" />
            REPLIES WITHIN 24 HOURS
          </div>
        </Frame>
        <Frame className="p-6">
          {sent ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 py-16 text-center">
              <p className="text-4xl text-neon">✓</p>
              <p className="text-sm font-bold tracking-[0.2em] text-paper">
                MESSAGE SENT
              </p>
              <p className="max-w-sm text-xs leading-relaxed text-paper-dim">
                Thanks for reaching out. I'll get back to you within 24 hours
                with next steps.
              </p>
            </div>
          ) : (
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault()
                const fd = new FormData(e.currentTarget)
                const name = String(fd.get('name') ?? '')
                const email = String(fd.get('email') ?? '')
                const type = String(fd.get('type') ?? '')
                const budget = String(fd.get('budget') ?? '')
                const details = String(fd.get('details') ?? '')
                const message = `Hi The Pixel Corner! I'm ${name}.\n\nProject type: ${type}\nBudget: ${budget}\n\nDetails:\n${details}\n\nReach me at: ${email}`
                window.open(
                  `https://wa.me/918248556097?text=${encodeURIComponent(message)}`,
                  '_blank',
                )
                if (CONTACT.formspreeEndpoint) {
                  fetch(CONTACT.formspreeEndpoint, {
                    method: 'POST',
                    body: new FormData(e.currentTarget),
                    headers: { Accept: 'application/json' },
                  }).catch(() => undefined)
                }
                setSent(true)
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] tracking-[0.2em] text-paper-faint">
                    YOUR NAME
                  </label>
                  <input
                    required
                    name="name"
                    type="text"
                    className="w-full border border-ink-line bg-ink px-3 py-2.5 text-sm text-paper outline-none focus:border-neon"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] tracking-[0.2em] text-paper-faint">
                    YOUR EMAIL
                  </label>
                  <input
                    required
                    name="email"
                    type="email"
                    className="w-full border border-ink-line bg-ink px-3 py-2.5 text-sm text-paper outline-none focus:border-neon"
                    placeholder="john@business.com"
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] tracking-[0.2em] text-paper-faint">
                    PROJECT TYPE
                  </label>
                  <select
                    name="type"
                    className="w-full border border-ink-line bg-ink px-3 py-2.5 text-sm text-paper outline-none focus:border-neon"
                  >
                    <option>E-Commerce Website</option>
                    <option>Business Website</option>
                    <option>Landing Page</option>
                    <option>Billing / Dashboard</option>
                    <option>Booking System</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] tracking-[0.2em] text-paper-faint">
                    BUDGET
                  </label>
                  <select
                    name="budget"
                    className="w-full border border-ink-line bg-ink px-3 py-2.5 text-sm text-paper outline-none focus:border-neon"
                  >
                    <option>₹5,000 – ₹10,000</option>
                    <option>₹10,000 – ₹25,000</option>
                    <option>₹25,000 – ₹50,000</option>
                    <option>₹50,000+</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-[11px] tracking-[0.2em] text-paper-faint">
                  PROJECT DETAILS
                </label>
                <textarea
                  required
                  name="details"
                  rows={4}
                  className="w-full resize-none border border-ink-line bg-ink px-3 py-2.5 text-sm text-paper outline-none focus:border-neon"
                  placeholder="Tell me about your business and what you need..."
                />
              </div>
              <Button type="submit" className="w-full">
                Send Message →
              </Button>
              <p className="text-center text-[10px] tracking-[0.2em] text-paper-faint">
                YOUR MESSAGE OPENS IN WHATSAPP · EMAIL BACKUP VIA FORMSPREE
              </p>
            </form>
          )}
        </Frame>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <div className="bg-ink text-paper">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
