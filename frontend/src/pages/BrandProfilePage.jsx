import { Link, useParams } from 'react-router-dom'
import { ExternalLink, ArrowLeft, ShieldAlert } from 'lucide-react'
import { BRANDS } from '../data/brands'

export default function BrandProfilePage() {
  const { slug } = useParams()
  const brand = BRANDS.find((b) => b.slug === slug)

  if (!brand) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Store not found</h1>
        <Link to="/brands" className="mt-4 inline-block text-sm font-semibold text-[#EA580C]">
          Back to Brands Directory
        </Link>
      </div>
    )
  }

  return (
    <div className="py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/brands"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" /> All stores on Loomaze
        </Link>

        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="h-56 bg-slate-100">
            <img src={brand.heroImage} alt={brand.name} className="h-full w-full object-cover" />
          </div>
          <div className="p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-slate-900">{brand.name}</h1>
                <p className="mt-1 text-sm font-medium text-[#EA580C]">
                  {brand.category} • {brand.productCount} products • {brand.theme} Theme
                </p>
              </div>
              <Link
                to={`/brand/${brand.slug}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#C2410C]"
              >
                Visit store <ExternalLink className="h-4 w-4" />
              </Link>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-600">{brand.tagline}</p>

            <div className="mt-6 rounded-xl bg-slate-50 p-4 text-xs text-slate-500 border border-slate-200">
              <span className="font-semibold text-slate-700">Storefront URL:</span>{' '}
              <span className="font-mono">loomaze.com/brand/{brand.slug}</span>
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-xl bg-amber-50/70 p-4 text-xs text-amber-900 border border-amber-200">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              Each store on Loomaze operates independently. Orders, shipping, and returns are fulfilled directly by {brand.name}.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
