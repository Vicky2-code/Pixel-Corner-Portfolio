import { useState } from 'react'
import { DemoShell } from '../../components/DemoShell'
import {
  CLIENTS,
  INVOICES,
  MONTHLY_REVENUE,
  money,
  type Invoice,
} from '../../data/billing'

type Tab = 'dashboard' | 'clients' | 'invoices' | 'create'

const STATUS_STYLE: Record<Invoice['status'], string> = {
  Paid: 'border-neon text-neon',
  Pending: 'border-amber-400/60 text-amber-300',
  Overdue: 'border-red-400/60 text-red-300',
}

export default function BillingDemo() {
  const [tab, setTab] = useState<Tab>('dashboard')
  const [invoices, setInvoices] = useState<Invoice[]>(INVOICES)
  const [toast, setToast] = useState<string | null>(null)

  const totalOutstanding = invoices
    .filter((i) => i.status !== 'Paid')
    .reduce((n, i) => n + i.amount, 0)
  const collected = invoices
    .filter((i) => i.status === 'Paid')
    .reduce((n, i) => n + i.amount, 0)
  const maxRev = Math.max(...MONTHLY_REVENUE.map((m) => m.amount))

  function showToast(msg: string) {
    setToast(msg)
    window.setTimeout(() => setToast(null), 2500)
  }

  function createInvoice(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const amount = Number(fd.get('amount'))
    if (!amount) return
    const client = String(fd.get('client') ?? 'New Client')
    const newInvoice: Invoice = {
      id: 'INV-' + (1043 + invoices.length),
      client,
      amount,
      status: 'Pending',
      date: new Date().toISOString().slice(0, 10),
      due: new Date(Date.now() + 15 * 86400000).toISOString().slice(0, 10),
    }
    setInvoices([newInvoice, ...invoices])
    setTab('invoices')
    showToast(`Invoice ${newInvoice.id} created for ${client}`)
  }

  const nav = [
    { id: 'dashboard' as Tab, label: 'Dashboard' },
    { id: 'clients' as Tab, label: 'Clients' },
    { id: 'invoices' as Tab, label: 'Invoices' },
    { id: 'create' as Tab, label: '+ New Invoice' },
  ]

  return (
    <DemoShell brand="Ledgerly" niche="Billing & Invoicing">
      <div className="mx-auto flex max-w-6xl gap-6 px-4 py-8">
        {/* Sidebar */}
        <aside className="hidden w-48 shrink-0 lg:block">
          <div className="border border-ink-line bg-ink-soft p-4">
            <p className="mb-4 text-[10px] tracking-[0.25em] text-paper-faint">
              LEDGERLY ADMIN
            </p>
            <nav className="space-y-1">
              {nav.map((n) => (
                <button
                  key={n.id}
                  onClick={() => setTab(n.id)}
                  className={`block w-full px-3 py-2 text-left text-xs tracking-widest transition-colors ${
                    tab === n.id
                      ? 'bg-neon text-ink'
                      : 'text-paper-dim hover:bg-ink hover:text-neon'
                  }`}
                >
                  {n.label}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main panel */}
        <main className="min-w-0 flex-1">
          {/* Mobile tabs */}
          <div className="mb-5 flex flex-wrap gap-2 lg:hidden">
            {nav.map((n) => (
              <button
                key={n.id}
                onClick={() => setTab(n.id)}
                className={`border px-3 py-1.5 text-[11px] tracking-widest ${
                  tab === n.id
                    ? 'border-neon bg-neon text-ink'
                    : 'border-ink-line text-paper-dim'
                }`}
              >
                {n.label}
              </button>
            ))}
          </div>

          {tab === 'dashboard' && (
            <div className="space-y-6">
              <h2 className="text-lg font-bold uppercase tracking-widest text-paper">
                Dashboard
              </h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { label: 'Revenue (Jul)', value: money(142000), delta: '+17%' },
                  { label: 'Collected', value: money(collected), delta: 'paid' },
                  { label: 'Outstanding', value: money(totalOutstanding), delta: 'due' },
                ].map((s) => (
                  <div key={s.label} className="border border-ink-line bg-ink-soft p-4">
                    <p className="text-[10px] tracking-[0.2em] text-paper-faint">
                      {s.label.toUpperCase()}
                    </p>
                    <p className="mt-2 text-xl font-bold text-paper">{s.value}</p>
                    <p className="mt-1 text-[11px] text-neon">{s.delta}</p>
                  </div>
                ))}
              </div>
              <div className="border border-ink-line bg-ink-soft p-5">
                <p className="mb-5 text-[11px] font-bold tracking-[0.25em] text-neon">
                  MONTHLY REVENUE
                </p>
                <div className="flex h-40 items-end gap-3">
                  {MONTHLY_REVENUE.map((m) => (
                    <div key={m.month} className="flex flex-1 flex-col items-center gap-2">
                      <span className="text-[10px] text-paper-faint">
                        {money(m.amount).replace('₹', '')}
                      </span>
                      <div
                        className="w-full bg-neon/80 hover:bg-neon"
                        style={{ height: `${(m.amount / maxRev) * 100}%` }}
                      />
                      <span className="text-[10px] tracking-widest text-paper-faint">
                        {m.month}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border border-ink-line bg-ink-soft p-5">
                <p className="mb-4 text-[11px] font-bold tracking-[0.25em] text-neon">
                  RECENT INVOICES
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-ink-line text-[10px] tracking-widest text-paper-faint">
                        <th className="pb-2">INVOICE</th>
                        <th className="pb-2">CLIENT</th>
                        <th className="pb-2">AMOUNT</th>
                        <th className="pb-2">STATUS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {invoices.slice(0, 5).map((inv) => (
                        <tr key={inv.id} className="border-b border-ink-line/50">
                          <td className="py-2.5 text-paper">{inv.id}</td>
                          <td className="py-2.5 text-paper-dim">{inv.client}</td>
                          <td className="py-2.5 text-paper">{money(inv.amount)}</td>
                          <td className="py-2.5">
                            <span className={`border px-2 py-0.5 text-[10px] ${STATUS_STYLE[inv.status]}`}>
                              {inv.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {tab === 'clients' && (
            <div>
              <h2 className="mb-5 text-lg font-bold uppercase tracking-widest text-paper">
                Clients ({CLIENTS.length})
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {CLIENTS.map((c) => (
                  <div key={c.id} className="border border-ink-line bg-ink-soft p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center border border-neon text-xs font-bold text-neon">
                          {c.name.split(' ').map((w) => w[0]).join('')}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-paper">{c.name}</p>
                          <p className="text-[11px] text-paper-faint">{c.company}</p>
                        </div>
                      </div>
                      <span className={`border px-2 py-0.5 text-[10px] ${c.status === 'Active' ? 'border-neon text-neon' : 'border-ink-line text-paper-faint'}`}>
                        {c.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="mt-3 text-[11px] text-paper-faint">{c.email}</p>
                    <p className="mt-1 text-sm text-neon">Total billed: {money(c.total)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'invoices' && (
            <div>
              <h2 className="mb-5 text-lg font-bold uppercase tracking-widest text-paper">
                Invoices ({invoices.length})
              </h2>
              <div className="border border-ink-line bg-ink-soft">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-ink-line text-[10px] tracking-widest text-paper-faint">
                        <th className="p-3">INVOICE</th>
                        <th className="p-3">CLIENT</th>
                        <th className="p-3">DATE</th>
                        <th className="p-3">DUE</th>
                        <th className="p-3">AMOUNT</th>
                        <th className="p-3">STATUS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {invoices.map((inv) => (
                        <tr key={inv.id} className="border-b border-ink-line/50 hover:bg-ink">
                          <td className="p-3 font-bold text-neon">{inv.id}</td>
                          <td className="p-3 text-paper">{inv.client}</td>
                          <td className="p-3 text-paper-dim">{inv.date}</td>
                          <td className="p-3 text-paper-dim">{inv.due}</td>
                          <td className="p-3 text-paper">{money(inv.amount)}</td>
                          <td className="p-3">
                            <span className={`border px-2 py-0.5 text-[10px] ${STATUS_STYLE[inv.status]}`}>
                              {inv.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {tab === 'create' && (
            <div className="max-w-xl">
              <h2 className="mb-5 text-lg font-bold uppercase tracking-widest text-paper">
                Create Invoice
              </h2>
              <form onSubmit={createInvoice} className="space-y-4 border border-ink-line bg-ink-soft p-5">
                <div>
                  <label className="mb-1 block text-[11px] tracking-[0.2em] text-paper-faint">
                    CLIENT
                  </label>
                  <select name="client" className="w-full border border-ink-line bg-ink px-3 py-2.5 text-sm outline-none focus:border-neon">
                    {CLIENTS.map((c) => (
                      <option key={c.id} value={c.company}>{c.company}</option>
                    ))}
                    <option value="Walk-in Customer">Walk-in Customer</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] tracking-[0.2em] text-paper-faint">
                    DESCRIPTION
                  </label>
                  <input name="desc" required placeholder="e.g. Website maintenance — July" className="w-full border border-ink-line bg-ink px-3 py-2.5 text-sm outline-none focus:border-neon" />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] tracking-[0.2em] text-paper-faint">
                    AMOUNT (₹)
                  </label>
                  <input name="amount" required type="number" min={1} placeholder="0" className="w-full border border-ink-line bg-ink px-3 py-2.5 text-sm outline-none focus:border-neon" />
                </div>
                <button type="submit" className="w-full bg-neon py-3 text-xs font-bold tracking-[0.2em] text-ink hover:bg-paper">
                  CREATE INVOICE →
                </button>
              </form>
            </div>
          )}
        </main>
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 border border-neon bg-ink px-5 py-3 text-xs tracking-widest text-neon">
          ✓ {toast}
        </div>
      )}
    </DemoShell>
  )
}
