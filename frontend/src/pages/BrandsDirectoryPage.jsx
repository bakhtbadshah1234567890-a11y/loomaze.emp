import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Store, ArrowRight } from 'lucide-react'
import { BRANDS } from '../data/brands'

export default function BrandsDirectoryPage() {
  const [query, setQuery] = useState('')

  const filtered = BRANDS.filter(
    (b) =>
      b.name.toLowerCase().includes(query.toLowerCase()) ||
      b.category.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
            Stores on Loomaze
          </span>
          <h1 className="mt-2 text-4xl font-extrabold text-slate-900">
            Live Brand Directory
          </h1>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Explore independent Pakistani businesses running their online storefronts on Loomaze.
          </p>

          {/* Search Bar */}
          <div className="mx-auto mt-8 max-w-md">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search stores by name or category..."
                className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
            </div>
          </div>
        </div>

        {/* Brand Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((brand) => (
            <div
              key={brand.slug}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="h-48 overflow-hidden bg-slate-100">
                <img
                  src={brand.heroImage}
                  alt={brand.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-xl font-bold text-slate-900">{brand.name}</h2>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                      {brand.productCount} products
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#EA580C]">{brand.category}</p>
                  <p className="mt-2.5 text-sm text-slate-600">{brand.tagline}</p>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <Link
                    to={`/brand/${brand.slug}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#EA580C] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#C2410C]"
                  >
                    <Store className="h-4 w-4" /> Visit store
                  </Link>
                  <Link
                    to={`/brands/${brand.slug}`}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Profile <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
              No stores matched &ldquo;{query}&rdquo;.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
