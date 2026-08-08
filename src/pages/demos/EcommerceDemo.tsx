import { useState } from 'react'
import { DemoShell } from '../../components/DemoShell'
import { PRODUCTS, CATEGORIES, formatINR, type Product } from '../../data/products'

type CartLine = {
  product: Product
  size: string
  qty: number
}

type View = 'shop' | 'product' | 'cart' | 'checkout' | 'done'

export default function EcommerceDemo() {
  const [view, setView] = useState<View>('shop')
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState<Product | null>(null)
  const [size, setSize] = useState('')
  const [cart, setCart] = useState<CartLine[]>([])
  const [orderNo, setOrderNo] = useState('')

  const filtered =
    category === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === category)

  const cartCount = cart.reduce((n, l) => n + l.qty, 0)
  const subtotal = cart.reduce((n, l) => n + l.qty * l.product.price, 0)
  const shipping = subtotal === 0 || subtotal >= 1999 ? 0 : 99
  const total = subtotal + shipping

  function addToCart() {
    if (!selected || !size) return
    const existing = cart.find(
      (l) => l.product.id === selected.id && l.size === size,
    )
    if (existing) {
      setCart(
        cart.map((l) =>
          l === existing ? { ...l, qty: l.qty + 1 } : l,
        ),
      )
    } else {
      setCart([...cart, { product: selected, size, qty: 1 }])
    }
    setView('cart')
  }

  function updateQty(index: number, delta: number) {
    setCart(
      cart
        .map((l, i) => (i === index ? { ...l, qty: l.qty + delta } : l))
        .filter((l) => l.qty > 0),
    )
  }

  function placeOrder() {
    setOrderNo('TC-' + Math.floor(100000 + Math.random() * 900000))
    setCart([])
    setView('done')
  }

  const qtyOf = cart.filter((l) => l.product.id === selected?.id).length

  return (
    <DemoShell brand="Thread & Co." niche="E-Commerce">
      {/* Header */}
      <header className="border-b border-ink-line">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <a href="/" className="flex items-center gap-2">
            <span className="bg-neon px-2 py-1 text-sm font-black text-ink">
              T&C
            </span>
            <span className="text-sm font-bold tracking-widest text-paper">
              THREAD & CO.
            </span>
          </a>
          <nav className="hidden items-center gap-5 text-xs tracking-widest text-paper-dim md:flex">
            <button className="hover:text-neon" onClick={() => { setView('shop'); setCategory('All') }}>Shop</button>
            <button className="hover:text-neon">About</button>
            <button className="hover:text-neon">Contact</button>
          </nav>
          <button
            onClick={() => setView('cart')}
            className="relative border border-ink-line px-3 py-1.5 text-xs tracking-widest text-paper hover:border-neon"
          >
            CART ({cartCount})
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10">
        {view === 'shop' && (
          <>
            <div className="relative mb-10 overflow-hidden border border-ink-line">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80&auto=format&fit=crop"
                alt="New arrivals"
                className="h-64 w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/90 to-ink/30" />
              <div className="absolute inset-0 flex flex-col justify-center p-8">
                <p className="text-[11px] tracking-[0.3em] text-neon">
                  NEW SEASON · 20% OFF SITEWIDE
                </p>
                <h2 className="mt-2 text-3xl font-bold text-paper">
                  Fresh styles,<br />zero compromise.
                </h2>
                <p className="mt-2 text-xs text-paper-dim">
                  Free shipping on orders above ₹1,999
                </p>
              </div>
            </div>

            <div className="mb-6 flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`border px-3 py-1.5 text-[11px] tracking-widest transition-colors ${
                    category === c
                      ? 'border-neon bg-neon text-ink'
                      : 'border-ink-line text-paper-dim hover:border-neon hover:text-neon'
                  }`}
                >
                  {c.toUpperCase()}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
              {filtered.map((p) => (
                <button
                  key={p.id}
                  onClick={() => { setSelected(p); setSize(''); setView('product') }}
                  className="group border border-ink-line bg-ink-soft text-left transition-colors hover:border-neon"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {p.oldPrice && (
                      <span className="absolute left-2 top-2 bg-neon px-1.5 py-0.5 text-[10px] font-bold text-ink">
                        {Math.round((1 - p.price / p.oldPrice) * 100)}% OFF
                      </span>
                    )}
                  </div>
                  <div className="p-3">
                    <p className="text-[10px] tracking-[0.2em] text-paper-faint">
                      {p.category.toUpperCase()}
                    </p>
                    <p className="mt-1 text-sm font-bold text-paper">{p.name}</p>
                    <p className="mt-1 text-xs text-neon">
                      {formatINR(p.price)}{' '}
                      {p.oldPrice && (
                        <span className="text-paper-faint line-through">
                          {formatINR(p.oldPrice)}
                        </span>
                      )}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        {view === 'product' && selected && (
          <div className="grid gap-8 md:grid-cols-2">
            <div className="overflow-hidden border border-ink-line">
              <img
                src={selected.image}
                alt={selected.name}
                className="aspect-square w-full object-cover"
              />
            </div>
            <div>
              <p className="text-[11px] tracking-[0.3em] text-neon">
                {selected.category.toUpperCase()}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-paper">{selected.name}</h2>
              <p className="mt-3 text-xl text-neon">
                {formatINR(selected.price)}{' '}
                {selected.oldPrice && (
                  <span className="text-sm text-paper-faint line-through">
                    {formatINR(selected.oldPrice)}
                  </span>
                )}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-paper-dim">
                {selected.description}
              </p>
              <p className="mt-6 mb-2 text-[11px] tracking-[0.2em] text-paper-faint">
                SELECT SIZE
              </p>
              <div className="flex flex-wrap gap-2">
                {selected.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`border px-3 py-1.5 text-xs transition-colors ${
                      size === s
                        ? 'border-neon bg-neon text-ink'
                        : 'border-ink-line text-paper-dim hover:border-neon'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-[11px] text-paper-faint">
                {size ? `✓ size ${size} selected` : '— pick a size to add to cart'}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={addToCart}
                  disabled={!size}
                  className="bg-neon px-6 py-3 text-xs font-bold tracking-[0.15em] text-ink disabled:cursor-not-allowed disabled:opacity-40"
                >
                  ADD TO CART ({qtyOf} in cart)
                </button>
                <button
                  onClick={() => setView('shop')}
                  className="border border-ink-line px-6 py-3 text-xs tracking-[0.15em] text-paper-dim hover:border-neon hover:text-neon"
                >
                  ← BACK
                </button>
              </div>
            </div>
          </div>
        )}

        {view === 'cart' && (
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-xl font-bold uppercase tracking-widest text-paper">
              Your Cart ({cartCount})
            </h2>
            {cart.length === 0 ? (
              <div className="border border-ink-line p-12 text-center">
                <p className="text-sm text-paper-dim">Your cart is empty.</p>
                <button
                  onClick={() => setView('shop')}
                  className="mt-4 border border-neon px-5 py-2 text-xs tracking-widest text-neon hover:bg-neon hover:text-ink"
                >
                  START SHOPPING
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-4">
                  {cart.map((l, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-4 border border-ink-line bg-ink-soft p-3"
                    >
                      <img
                        src={l.product.image}
                        alt={l.product.name}
                        className="h-16 w-16 object-cover"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-bold text-paper">{l.product.name}</p>
                        <p className="text-[11px] text-paper-faint">
                          Size: {l.size} · {formatINR(l.product.price)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQty(i, -1)}
                          className="border border-ink-line px-2 py-1 text-xs text-paper-dim hover:border-neon hover:text-neon"
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-sm text-paper">{l.qty}</span>
                        <button
                          onClick={() => updateQty(i, 1)}
                          className="border border-ink-line px-2 py-1 text-xs text-paper-dim hover:border-neon hover:text-neon"
                        >
                          +
                        </button>
                      </div>
                      <p className="w-20 text-right text-sm text-neon">
                        {formatINR(l.qty * l.product.price)}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 border border-ink-line bg-ink-soft p-5">
                  <div className="flex justify-between text-sm text-paper-dim">
                    <span>Subtotal</span>
                    <span className="text-paper">{formatINR(subtotal)}</span>
                  </div>
                  <div className="mt-2 flex justify-between text-sm text-paper-dim">
                    <span>Shipping</span>
                    <span className="text-paper">
                      {shipping === 0 ? 'FREE' : formatINR(shipping)}
                    </span>
                  </div>
                  <div className="mt-4 flex justify-between border-t border-ink-line pt-4 text-base font-bold text-paper">
                    <span>TOTAL</span>
                    <span className="text-neon">{formatINR(total)}</span>
                  </div>
                  <button
                    onClick={() => setView('checkout')}
                    className="mt-5 w-full bg-neon py-3 text-xs font-bold tracking-[0.2em] text-ink hover:bg-paper"
                  >
                    PROCEED TO CHECKOUT →
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {view === 'checkout' && (
          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="mb-6 text-xl font-bold uppercase tracking-widest text-paper">
                Checkout
              </h2>
              <form
                className="space-y-4"
                onSubmit={(e) => { e.preventDefault(); placeOrder() }}
              >
                <input required placeholder="Full Name" className="w-full border border-ink-line bg-ink px-3 py-2.5 text-sm outline-none focus:border-neon" />
                <input required type="email" placeholder="Email Address" className="w-full border border-ink-line bg-ink px-3 py-2.5 text-sm outline-none focus:border-neon" />
                <input required type="tel" placeholder="Phone Number" className="w-full border border-ink-line bg-ink px-3 py-2.5 text-sm outline-none focus:border-neon" />
                <textarea required rows={3} placeholder="Delivery Address" className="w-full resize-none border border-ink-line bg-ink px-3 py-2.5 text-sm outline-none focus:border-neon" />
                <input required type="text" placeholder="Payment: Card Number (demo)" className="w-full border border-ink-line bg-ink px-3 py-2.5 text-sm outline-none focus:border-neon" />
                <button type="submit" className="w-full bg-neon py-3 text-xs font-bold tracking-[0.2em] text-ink hover:bg-paper">
                  PLACE ORDER · {formatINR(total)}
                </button>
              </form>
            </div>
            <div className="h-fit border border-ink-line bg-ink-soft p-5">
              <p className="mb-4 text-[11px] font-bold tracking-[0.25em] text-neon">
                ORDER SUMMARY
              </p>
              <div className="space-y-3">
                {cart.map((l, i) => (
                  <div key={i} className="flex justify-between text-xs text-paper-dim">
                    <span>
                      {l.product.name} × {l.qty}
                    </span>
                    <span className="text-paper">{formatINR(l.qty * l.product.price)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-between border-t border-ink-line pt-3 text-sm font-bold text-paper">
                <span>TOTAL</span>
                <span className="text-neon">{formatINR(total)}</span>
              </div>
            </div>
          </div>
        )}

        {view === 'done' && (
          <div className="mx-auto max-w-xl border border-neon/40 bg-ink-soft p-12 text-center">
            <p className="text-5xl text-neon">✓</p>
            <h2 className="mt-4 text-xl font-bold text-paper">ORDER PLACED!</h2>
            <p className="mt-2 text-xs tracking-[0.2em] text-paper-faint">
              ORDER ID: {orderNo}
            </p>
            <p className="mt-4 text-sm text-paper-dim">
              This is a concept demo — no real order was made. Thanks for
              exploring the Thread & Co. store!
            </p>
            <button
              onClick={() => { setView('shop'); setCategory('All') }}
              className="mt-6 border border-neon px-6 py-2.5 text-xs tracking-widest text-neon hover:bg-neon hover:text-ink"
            >
              CONTINUE SHOPPING
            </button>
          </div>
        )}
      </main>
    </DemoShell>
  )
}
