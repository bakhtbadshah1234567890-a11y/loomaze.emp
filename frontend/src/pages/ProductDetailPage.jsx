import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Heart, ShoppingBag, ChevronDown, Star, CheckCircle2 } from 'lucide-react'
import { BRANDS } from '../data/brands'

export default function ProductDetailPage() {
  const { slug, productSlug } = useParams()
  const brand = BRANDS.find((b) => b.slug === slug) || BRANDS[0]
  const product = brand.products.find((p) => p.slug === productSlug) || brand.products[0]

  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [qty, setQty] = useState(1)
  const [openAccordion, setOpenAccordion] = useState('desc')
  const [addedToast, setAddedToast] = useState(false)

  const handleAdd = () => {
    setAddedToast(true)
    setTimeout(() => setAddedToast(false), 2500)
  }

  return (
    <div className="min-h-screen bg-white py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-500">
          <Link to={`/brand/${brand.slug}`} className="hover:text-slate-900">
            {brand.name}
          </Link>
          <span>/</span>
          <span>{product.category}</span>
          <span>/</span>
          <span className="font-medium text-slate-900">{product.name}</span>
        </nav>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Gallery */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
            <img
              src={product.image}
              alt={product.name}
              className="h-full max-h-[540px] w-full object-cover"
            />
          </div>

          {/* Product Details */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              {product.category}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold text-slate-900">{product.name}</h1>

            <div className="mt-3 flex items-center gap-3">
              <span className="text-2xl font-extrabold text-slate-900">
                Rs {product.price.toLocaleString()}
              </span>
              {product.compareAt && (
                <span className="text-base text-slate-400 line-through">
                  Rs {product.compareAt.toLocaleString()}
                </span>
              )}
            </div>

            <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-600">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="font-semibold text-slate-900">{product.rating} / 5.0</span>
              <span>({product.reviewCount} reviews)</span>
            </div>

            {/* Size Selector */}
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                Select Option: <span className="text-slate-900">{selectedSize}</span>
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                      selectedSize === size
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-slate-500'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-6 flex items-center gap-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                Quantity
              </span>
              <div className="inline-flex items-center rounded-lg border border-slate-300">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-3 py-1.5 text-sm font-bold text-slate-700 hover:bg-slate-100"
                >
                  -
                </button>
                <span className="px-4 py-1.5 text-sm font-semibold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="px-3 py-1.5 text-sm font-bold text-slate-700 hover:bg-slate-100"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white hover:bg-slate-800"
              >
                <ShoppingBag className="h-4 w-4" /> Add to bag
              </button>
              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex flex-1 items-center justify-center rounded-xl bg-[#EA580C] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#C2410C]"
              >
                Buy now (COD)
              </button>
              <button
                type="button"
                aria-label="Add to wishlist"
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 px-4 py-3.5 text-slate-700 hover:bg-slate-50"
              >
                <Heart className="h-4 w-4" />
              </button>
            </div>

            {addedToast && (
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800 border border-emerald-200">
                <CheckCircle2 className="h-4 w-4" /> Added {qty}x {product.name} ({selectedSize}) to your bag.
              </div>
            )}

            {/* Description & Delivery Accordions */}
            <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              <div className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenAccordion(openAccordion === 'desc' ? '' : 'desc')}
                  className="flex w-full items-center justify-between text-sm font-bold text-slate-900"
                >
                  Description
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${openAccordion === 'desc' ? 'rotate-180' : ''}`}
                  />
                </button>
                {openAccordion === 'desc' && (
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{product.description}</p>
                )}
              </div>

              <div className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenAccordion(openAccordion === 'deliv' ? '' : 'deliv')}
                  className="flex w-full items-center justify-between text-sm font-bold text-slate-900"
                >
                  Delivery &amp; exchange
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${openAccordion === 'deliv' ? 'rotate-180' : ''}`}
                  />
                </button>
                {openAccordion === 'deliv' && (
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{product.delivery}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
