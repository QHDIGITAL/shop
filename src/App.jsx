import { useRef, useState } from 'react'

import {
  ArrowRight,
  Award,
  CreditCard,
  Headphones,
  LockKeyhole,
  Menu,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Star,
  Truck,
  Undo2,
  UserRound,
} from 'lucide-react'

const navLinks = ['Cameras', 'Lenses', 'Accessories', 'Support']

const products = [
  {
    id: 1,
    name: 'Qinghe DC251 Digital Camera',
    description: 'Type-C, 64G TF Card, Dual Battery',
    price: 149.0,
    badge: 'IN STOCK',
    imageUrl: '/images/dc251.jpg',
    model: 'DC251',
    visualType: 'camera',
    accent: 'from-zinc-900 to-zinc-700',
    rating: 4.8,
    reviews: 128,
    colors: [
      { name: 'Black', className: 'bg-zinc-950' },
      { name: 'Purple', className: 'bg-violet-500' },
      { name: 'Green', className: 'bg-emerald-500' },
      { name: 'Blue', className: 'bg-sky-500' },
    ],
  },
  {
    id: 2,
    name: 'Qinghe DC228 Digital Camera',
    description: 'Type-C, 64G TF Card, Dual Battery',
    price: 129.0,
    badge: 'BEST SELLER',
    imageUrl: '/images/dc228.jpg',
    model: 'DC228',
    visualType: 'camera',
    accent: 'from-slate-800 to-slate-500',
    rating: 4.7,
    reviews: 96,
    colors: [
      { name: 'Black', className: 'bg-zinc-950' },
      { name: 'Blue', className: 'bg-blue-500' },
      { name: 'Purple', className: 'bg-purple-500' },
      { name: 'Pink', className: 'bg-pink-400' },
    ],
  },
  {
    id: 3,
    name: 'GR2/GR3/GR3X Front & Rear Lens Cap',
    description: 'Precision fit, dust-proof protection',
    price: 24.99,
    badge: null,
    imageUrl: '/images/lens-cap.jpg',
    model: 'GR CAP',
    visualType: 'lens-cap',
    accent: 'from-zinc-800 to-zinc-500',
    rating: 4.9,
    reviews: 215,
  },
  {
    id: 4,
    name: 'R17 Lens Pouch',
    description: 'Water-resistant, shock-absorbent',
    price: 35.0,
    badge: 'ESSENTIAL',
    imageUrl: '/images/pouch.jpg',
    model: 'R17',
    visualType: 'pouch',
    accent: 'from-neutral-800 to-stone-500',
    rating: 4.6,
    reviews: 84,
  },
  {
    id: 5,
    name: '52MM Wide Angle Converter',
    description: 'Multi-coated premium optics',
    price: 89.0,
    badge: 'PRO GEAR',
    imageUrl: '/images/converter.jpg',
    model: '52MM',
    visualType: 'converter',
    accent: 'from-zinc-900 to-sky-900',
    rating: 4.8,
    reviews: 156,
  },
]

const trustItems = [
  { icon: Truck, title: 'Free Global Shipping', text: 'Express delivery on all orders over $250.' },
  { icon: ShieldCheck, title: '2-Year International Warranty', text: 'Worldwide coverage for professional use.' },
  { icon: Undo2, title: '30-Day Returns', text: 'Risk-free evaluation in your workflow.' },
  { icon: LockKeyhole, title: 'Secure Checkout', text: 'Encrypted payment protection.' },
]

const paymentMethods = ['Visa', 'Mastercard', 'American Express', 'PayPal']

function App() {
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)

  const showToast = (message) => {
    setToast(message)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 3000)
  }

  const handleSafeLinkClick = (event) => {
    const link = event.target.closest('a')

    if (link) {
      event.preventDefault()
    }
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-white antialiased" onClick={handleSafeLinkClick}>
      <Navbar />
      <Hero />
      <ProductShowcase onAddToCart={() => showToast('Successfully added to your cart!')} />
      <TrustBanner />
      <EditorialSection />
      <Footer onSubscribe={() => showToast('Thank you for subscribing!')} />
      <Toast message={toast} />
    </main>
  )
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-2xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        <a href="#" className="text-xl font-black uppercase tracking-[0.28em] text-white">
          QINGHE
        </a>

        <div className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm font-medium text-zinc-400 transition hover:text-white"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 text-zinc-300">
          <button aria-label="Search" className="rounded-full p-2.5 transition hover:bg-white/10 hover:text-white">
            <Search size={20} strokeWidth={1.7} />
          </button>
          <button aria-label="User Profile" className="rounded-full p-2.5 transition hover:bg-white/10 hover:text-white">
            <UserRound size={20} strokeWidth={1.7} />
          </button>
          <button aria-label="Shopping Cart" className="rounded-full p-2.5 transition hover:bg-white/10 hover:text-white">
            <ShoppingCart size={20} strokeWidth={1.7} />
          </button>
          <button aria-label="Open Menu" className="rounded-full p-2.5 transition hover:bg-white/10 hover:text-white lg:hidden">
            <Menu size={21} strokeWidth={1.7} />
          </button>
        </div>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-zinc-950">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(113,113,122,0.22),transparent_35%),linear-gradient(135deg,rgba(9,9,11,0.5),rgba(9,9,11,1)_72%)]" />
      <div className="mx-auto grid min-h-[calc(100vh-81px)] max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <p className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.26em] text-zinc-300">
            <Award size={16} /> Pro Imaging Systems 2026
          </p>
          <h1 className="text-5xl font-semibold tracking-wide text-white sm:text-6xl lg:text-7xl xl:text-8xl">
            Capture the Unseen: Next-Gen Optics.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400 sm:text-xl">
            Professional-grade mirrorless systems for visionary creators.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-zinc-950 transition hover:bg-zinc-200"
            >
              Shop Camera Systems <ArrowRight size={17} />
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:border-white hover:bg-white/10"
            >
              View Specs
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-8 rounded-[3rem] bg-white/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-zinc-900 shadow-2xl shadow-black/60">
            <img
              src="/images/hero-bg.jpg"
              alt="Unbranded professional camera system on a cinematic dark background"
              className="h-[520px] w-full object-cover brightness-90 lg:h-[680px]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/50 to-transparent p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">Dynamic range</p>
              <div className="mt-3 flex items-end justify-between gap-6">
                <p className="text-3xl font-semibold tracking-wide">16 Stops</p>
                <p className="max-w-48 text-right text-sm text-zinc-300">Engineered for cinema-grade highlight recovery.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProductShowcase({ onAddToCart }) {
  return (
    <section id="cameras" className="bg-white px-6 py-20 text-zinc-950 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-zinc-500">Featured Systems</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-wide sm:text-5xl">Precision tools for every frame.</h2>
          </div>
          <a href="#" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-zinc-700 hover:text-zinc-950">
            Explore all products <ArrowRight size={16} />
          </a>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <article
              key={product.name}
              className={`group flex overflow-hidden rounded-[2rem] border border-zinc-200 bg-zinc-50 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                index === 0 ? 'flex-col lg:col-span-2 lg:grid lg:grid-cols-2' : 'flex-col'
              }`}
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-zinc-50 via-white to-zinc-200">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className={`h-full min-h-72 w-full object-contain p-8 transition duration-700 group-hover:scale-105 ${
                    index === 0 ? 'lg:min-h-[30rem]' : ''
                  }`}
                />
                {product.badge && (
                  <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-zinc-900 shadow-sm backdrop-blur">
                    {product.badge}
                  </span>
                )}
              </div>
              <div className={`flex flex-1 flex-col p-6 ${index === 0 ? 'justify-center lg:p-9' : ''}`}>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-zinc-500">Qinghe Certified Product</p>
                <h3 className={`${index === 0 ? 'mt-4 text-3xl sm:text-4xl' : 'mt-3 text-2xl'} font-semibold tracking-wide`}>
                  {product.name}
                </h3>
                <p className="mt-4 text-sm leading-6 text-zinc-600">{product.description}</p>
                {product.colors && (
                  <div className="mt-5">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">Colors Available</p>
                    <div className="mt-3 flex items-center gap-2">
                      {product.colors.map((color) => (
                        <span
                          key={color.name}
                          title={color.name}
                          aria-label={color.name}
                          className={`h-5 w-5 rounded-full border-2 border-white shadow ring-1 ring-zinc-300 ${color.className}`}
                        />
                      ))}
                    </div>
                  </div>
                )}
                <div className="mt-5 flex items-center gap-2">
                  <div className="flex text-zinc-950" aria-label={`${product.rating}-star rating`}>
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star key={starIndex} size={15} fill="currentColor" strokeWidth={1.4} />
                    ))}
                  </div>
                  <span className="text-sm text-zinc-500">
                    {product.rating} · {product.reviews} reviews
                  </span>
                </div>
                <div className="mt-auto flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-2xl font-bold">${product.price.toFixed(2)}</p>
                  <button
                    type="button"
                    onClick={onAddToCart}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-950 px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-zinc-800"
                  >
                    <ShoppingBag size={15} /> Add to Cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductVisual({ product, featured }) {
  const frameHeight = featured ? 'min-h-80 lg:min-h-[30rem]' : 'min-h-72'

  return (
    <div
      role="img"
      aria-label={`${product.name} brandless generated product visual`}
      className={`relative flex ${frameHeight} items-center justify-center overflow-hidden p-8`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,255,255,0.95),transparent_30%),linear-gradient(135deg,rgba(244,244,245,1),rgba(228,228,231,1))]" />
      <div className="absolute bottom-8 h-10 w-2/3 rounded-full bg-zinc-400/20 blur-xl" />

      {product.visualType === 'camera' && (
        <div className="relative w-full max-w-[22rem] transition duration-700 group-hover:scale-105">
          <div className={`relative mx-auto aspect-[1.38] rounded-[2rem] bg-gradient-to-br ${product.accent} p-4 shadow-2xl shadow-zinc-500/30 ring-1 ring-black/10`}>
            <div className="absolute left-8 top-5 h-4 w-16 rounded-full bg-white/18" />
            <div className="absolute right-7 top-5 h-5 w-12 rounded-full bg-black/35" />
            <div className="absolute left-8 top-10 text-[10px] font-black uppercase tracking-[0.28em] text-white/55">{product.model}</div>
            <div className="absolute left-1/2 top-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-zinc-950 shadow-inner ring-[14px] ring-zinc-700/80">
              <div className="h-20 w-20 rounded-full bg-gradient-to-br from-zinc-800 via-zinc-950 to-sky-950 ring-4 ring-zinc-500/50" />
              <div className="absolute left-12 top-10 h-7 w-7 rounded-full bg-white/25 blur-[1px]" />
            </div>
            <div className="absolute bottom-5 left-8 h-3 w-24 rounded-full bg-white/15" />
          </div>
        </div>
      )}

      {product.visualType === 'lens-cap' && (
        <div className="relative flex flex-col items-center transition duration-700 group-hover:scale-105">
          <div className={`flex h-44 w-44 items-center justify-center rounded-full bg-gradient-to-br ${product.accent} shadow-2xl shadow-zinc-500/30 ring-[14px] ring-zinc-300`}>
            <div className="flex h-28 w-28 items-center justify-center rounded-full border border-white/20 bg-black/25 text-center text-xs font-black uppercase tracking-[0.24em] text-white/70">
              {product.model}
            </div>
          </div>
          <div className="mt-5 h-8 w-36 rounded-full bg-zinc-900/85 shadow-lg" />
        </div>
      )}

      {product.visualType === 'pouch' && (
        <div className="relative transition duration-700 group-hover:scale-105">
          <div className={`relative h-56 w-48 rounded-[2.2rem] bg-gradient-to-br ${product.accent} shadow-2xl shadow-zinc-500/30 ring-1 ring-black/10`}>
            <div className="absolute inset-x-7 top-7 h-10 rounded-full border-4 border-zinc-300/70 border-b-transparent" />
            <div className="absolute inset-x-5 top-20 border-t border-white/20" />
            <div className="absolute left-1/2 top-28 h-12 w-8 -translate-x-1/2 rounded-full bg-black/25 ring-1 ring-white/20" />
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-sm font-black uppercase tracking-[0.35em] text-white/60">{product.model}</div>
          </div>
        </div>
      )}

      {product.visualType === 'converter' && (
        <div className="relative flex items-center justify-center transition duration-700 group-hover:scale-105">
          <div className={`relative h-48 w-48 rounded-full bg-gradient-to-br ${product.accent} shadow-2xl shadow-zinc-500/30 ring-[12px] ring-zinc-300`}>
            <div className="absolute inset-8 rounded-full bg-gradient-to-br from-sky-200 via-zinc-900 to-black ring-4 ring-zinc-700" />
            <div className="absolute inset-16 rounded-full bg-black" />
            <div className="absolute left-16 top-12 h-12 w-12 rounded-full bg-white/30 blur-[2px]" />
            <div className="absolute -right-6 top-1/2 h-28 w-12 -translate-y-1/2 rounded-r-3xl bg-zinc-800 shadow-xl" />
          </div>
          <div className="absolute -bottom-8 rounded-full bg-white/90 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-zinc-700 shadow-sm">{product.model}</div>
        </div>
      )}
    </div>
  )
}

function TrustBanner() {
  return (
    <section className="border-y border-white/10 bg-zinc-900 px-6 py-10 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {trustItems.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-zinc-950">
              <Icon size={22} strokeWidth={1.8} />
            </div>
            <div>
              <h3 className="font-semibold tracking-wide text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function EditorialSection() {
  return (
    <section id="specs" className="bg-zinc-950 px-6 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.03] lg:grid-cols-2">
        <div className="p-10 sm:p-14 lg:p-16">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-zinc-400">Studio-grade pipeline</p>
          <h2 className="mt-5 text-4xl font-semibold tracking-wide sm:text-5xl">Built for global crews and independent creators.</h2>
          <p className="mt-6 text-lg leading-8 text-zinc-400">
            Qinghe systems pair weather-sealed magnesium alloy bodies with calibrated color science, AI-assisted focus, and a modular accessory ecosystem ready for commercial production.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {['45MP Sensor', '8K/60 RAW', '12-bit Color'].map((spec) => (
              <div key={spec} className="rounded-3xl border border-white/10 p-5">
                <p className="text-2xl font-semibold tracking-wide">{spec}</p>
              </div>
            ))}
          </div>
        </div>
        <img
          src="/images/feature-cam.jpg"
          alt="Unbranded premium camera equipment for professional creators"
          className="h-full min-h-[420px] w-full object-cover"
        />
      </div>
    </section>
  )
}

function Toast({ message }) {
  if (!message) {
    return null
  }

  return (
    <div className="fixed right-6 top-24 z-[100] rounded-2xl border border-emerald-400/30 bg-emerald-500 px-5 py-4 text-sm font-semibold text-white shadow-2xl shadow-emerald-950/30">
      {message}
    </div>
  )
}

function Footer({ onSubscribe }) {
  const [email, setEmail] = useState('')

  const handleSubscribe = () => {
    setEmail('')
    onSubscribe()
  }

  return (
    <footer className="border-t border-white/10 bg-black px-6 py-14 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_0.8fr_0.8fr]">
          <div>
            <h2 className="text-2xl font-black uppercase tracking-[0.28em]">QINGHE</h2>
            <p className="mt-5 max-w-xl leading-7 text-zinc-400">
              Qinghe Technologies designs premium imaging systems, precision optics, and creator accessories for international photographers, filmmakers, and studio storytellers.
            </p>
            <form
              className="mt-8 flex max-w-md overflow-hidden rounded-full border border-white/15 bg-white/5 p-1"
              onSubmit={(event) => {
                event.preventDefault()
                handleSubscribe()
              }}
            >
              <label htmlFor="newsletter" className="sr-only">
                Newsletter email
              </label>
              <input
                id="newsletter"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email"
                className="min-w-0 flex-1 bg-transparent px-5 text-sm text-white outline-none placeholder:text-zinc-500"
              />
              <button
                type="button"
                onClick={handleSubscribe}
                className="rounded-full bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-zinc-950"
              >
                Sign Up
              </button>
            </form>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.24em] text-zinc-300">Legal</h3>
            <ul className="mt-5 space-y-3 text-zinc-400">
              {['Privacy Policy', 'Terms of Service', 'Refund Policy', 'Shipping Policy'].map((link) => (
                <li key={link}>
                  <a href="#" className="transition hover:text-white">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.24em] text-zinc-300">Support</h3>
            <ul className="mt-5 space-y-3 text-zinc-400">
              {['Contact Us', 'FAQ', 'Track Order'].map((link) => (
                <li key={link}>
                  <a href="#" className="transition hover:text-white">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex items-center gap-3 text-zinc-400">
              <Headphones size={19} />
              <span className="text-sm">support@qinghe-tech.example</span>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-8 border-t border-white/10 pt-8 lg:flex-row lg:items-center">
          <p className="text-sm text-zinc-500">© 2026 Qinghe Technologies. All rights reserved.</p>
          <div className="flex flex-wrap gap-3">
            {paymentMethods.map((method) => (
              <div
                key={method}
                className="flex h-10 items-center gap-2 rounded-lg border border-white/15 bg-white px-3 text-[10px] font-black uppercase tracking-wide text-zinc-950"
                aria-label={method}
              >
                <CreditCard size={16} strokeWidth={2.1} />
                {method}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default App
