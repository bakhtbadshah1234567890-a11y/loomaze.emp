import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Search, Heart, ShoppingBag, User, Menu, Check } from 'lucide-react'
import { BRANDS } from '../data/brands'

export default function StorefrontPage() {
  const { slug } = useParams()
  const brand = BRANDS.find((b) => b.slug === slug) || BRANDS[0]
  const [selectedCat, setSelectedCat] = useState('All')
  const [bagCount, setBagCount] = useState(0)
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const products =
    selectedCat === 'All'
      ? brand.products
      : brand.products.filter((p) => p.category === selectedCat)

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Announcement Bar */}
      <div className="bg-slate-900 px-4 py-2 text-center text-xs font-medium text-white">
        {brand.announcement}
      </div>

      {/* Storefront Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Menu className="h-5 w-5 text-slate-700 md:hidden" />
            <Link to={`/brand/${brand.slug}`} className="text-xl font-extrabold tracking-tight text-slate-900">
              {brand.name}
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button type="button" onClick={() => setSelectedCat('All')} className="hover:text-slate-900">
              Shop All
            </button>
            {brand.categories.slice(0, 4).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`hover:text-slate-900 ${selectedCat === cat ? 'text-[#EA580C] font-semibold' : ''}`}
              >
                {cat}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4 text-slate-700">
            <Search className="h-5 w-5 cursor-pointer hover:text-slate-900" />
            <User className="h-5 w-5 cursor-pointer hover:text-slate-900" />
            <Heart className="h-5 w-5 cursor-pointer hover:text-slate-900" />
            <button
              type="button"
              onClick={() => setBagCount((c) => c + 1)}
              className="relative inline-flex items-center"
              aria-label="Shopping bag"
            >
              <ShoppingBag className="h-5 w-5" />
              {bagCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#EA580C] text-[10px] font-bold text-white">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Storefront Hero */}
      <section className="relative bg-[#FAF7F2]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-16">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
              {brand.theme} Theme Storefront
            </span>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              {brand.name}
            </h1>
            <p className="mt-4 max-w-lg text-base text-slate-600">{brand.tagline}</p>

            {/* Fragrance Notes for Maison Ambra */}
            {brand.notes && (
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-white p-3 border border-slate-200">
                  <p className="text-[11px] font-bold uppercase text-amber-800">Top notes</p>
                  <p className="mt-1 text-xs text-slate-600">{brand.notes.top}</p>
                </div>
                <div className="rounded-xl bg-white p-3 border border-slate-200">
                  <p className="text-[11px] font-bold uppercase text-amber-800">Heart notes</p>
                  <p className="mt-1 text-xs text-slate-600">{brand.notes.heart}</p>
                </div>
                <div className="rounded-xl bg-white p-3 border border-slate-200">
                  <p className="text-[11px] font-bold uppercase text-amber-800">Base notes</p>
                  <p className="mt-1 text-xs text-slate-600">{brand.notes.base}</p>
                </div>
              </div>
            )}
          </div>

          <div className="h-80 overflow-hidden rounded-2xl bg-slate-200 shadow-md lg:h-96">
            <img src={brand.heroImage} alt={brand.name} className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Category Pills + Product Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-slate-900">Featured Products</h2>
          <div className="flex flex-wrap gap-2">
            {['All', ...brand.categories].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCat === cat
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <Link
              key={product.slug}
              to={`/brand/${brand.slug}/product/${product.slug}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-md"
            >
              <div className="h-64 overflow-hidden bg-slate-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <p className="text-xs font-medium text-slate-500">{product.category}</p>
                <h3 className="mt-1 text-sm font-bold text-slate-900 line-clamp-1">{product.name}</h3>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-sm font-extrabold text-slate-900">
                    Rs {product.price.toLocaleString()}
                  </span>
                  {product.compareAt && (
                    <span className="text-xs text-slate-400 line-through">
                      Rs {product.compareAt.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="border-t border-slate-200 bg-slate-50 py-12">
        <div className="mx-auto max-w-xl px-4 text-center">
          <h3 className="text-lg font-bold text-slate-900">Subscribe for new drops &amp; restocks</h3>
          {subscribed ? (
            <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
              <Check className="h-4 w-4" /> Subscribed! Thanks for joining {brand.name}.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (newsletterEmail) setSubscribed(true)
              }}
              className="mt-4 flex gap-2"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Storefront Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 text-xs text-slate-500">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p>
            {brand.name} • Cash on Delivery available •{' '}
            <Link to="/" className="font-semibold text-[#EA580C]">
              Powered by Loomaze
            </Link>
          </p>
          <div className="flex gap-5">
            <span>Shipping Policy</span>
            <span>Returns</span>
            <span>FAQs</span>
            <span>Size Guide</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
