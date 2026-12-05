import { useState } from 'react'
import { Link } from 'react-router-dom'
import { X, Sparkles, Check, Calendar, ShoppingBag } from 'lucide-react'

const OUTFIT_COLORS = [
  { name: 'Ivory', hex: '#F5F0E6' },
  { name: 'Terracotta', hex: '#C2410C' },
  { name: 'Sage', hex: '#4D7C0F' },
  { name: 'Midnight', hex: '#1E293B' },
]

export default function ThemePreviewModal({ theme, onClose }) {
  const [selectedColor, setSelectedColor] = useState(OUTFIT_COLORS[0])
  const [selectedSlot, setSelectedSlot] = useState('11:30 AM')

  if (!theme) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-bold text-slate-900">{theme.name} Theme</h3>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
              {theme.category}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                theme.plan === 'All Plans'
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-orange-50 text-[#EA580C]'
              }`}
            >
              {theme.plan}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            aria-label="Close preview"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Storefront Preview */}
        <div className="custom-scrollbar flex-1 overflow-y-auto p-6" style={{ backgroundColor: theme.bgTone }}>
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            {/* Simulated Browser Top Bar */}
            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-2.5 text-xs text-slate-500">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <span className="rounded bg-white px-3 py-0.5 font-mono text-[11px] text-slate-500 border border-slate-200">
                preview.loomaze.com/{theme.id}
              </span>
              <ShoppingBag className="h-4 w-4 text-slate-400" />
            </div>

            {/* Simulated Hero */}
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="flex flex-col justify-center p-8">
                <span
                  className="inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold text-white"
                  style={{ backgroundColor: theme.accent }}
                >
                  <Sparkles className="h-3 w-3" /> {theme.name} Collection
                </span>
                <h4 className="mt-4 text-2xl font-bold text-slate-900">
                  {theme.tagline}
                </h4>

                {/* Interactive Theme-Specific Widget */}
                {theme.id === 'kezi' && (
                  <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <p className="text-xs font-semibold text-slate-700">
                      Interactive Outfit Recolor: <span className="text-[#EA580C]">{selectedColor.name}</span>
                    </p>
                    <div className="mt-2 flex gap-2">
                      {OUTFIT_COLORS.map((c) => (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => setSelectedColor(c)}
                          className={`h-7 w-7 rounded-full border-2 transition-transform ${
                            selectedColor.name === c.name ? 'scale-110 border-[#EA580C]' : 'border-slate-300'
                          }`}
                          style={{ backgroundColor: c.hex }}
                          title={c.name}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {theme.id === 'dentaire' && (
                  <div className="mt-5 rounded-lg border border-teal-200 bg-teal-50/70 p-3">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-teal-900">
                      <Calendar className="h-3.5 w-3.5" /> Select Free Appointment Slot
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {['10:00 AM', '11:30 AM', '02:00 PM', '04:15 PM'].map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                            selectedSlot === slot
                              ? 'bg-teal-700 text-white'
                              : 'bg-white text-teal-800 border border-teal-200'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <ul className="mt-5 space-y-2">
                  {theme.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-xs text-slate-600">
                      <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative h-64 md:h-auto bg-slate-100">
                <img
                  src={theme.image}
                  alt={theme.name}
                  className="h-full w-full object-cover"
                />
                {theme.id === 'kezi' && (
                  <div
                    className="pointer-events-none absolute inset-0 mix-blend-multiply opacity-20 transition-colors"
                    style={{ backgroundColor: selectedColor.hex }}
                  />
                )}
              </div>
            </div>

            {/* Sample Catalog Grid */}
            <div className="border-t border-slate-100 p-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Featured Items in {theme.name}
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {theme.sampleProducts.map((prod) => (
                  <div key={prod.title} className="rounded-lg border border-slate-200 p-3">
                    <div className="h-28 overflow-hidden rounded-md bg-slate-100">
                      <img src={theme.image} alt={prod.title} className="h-full w-full object-cover" />
                    </div>
                    <p className="mt-2.5 text-sm font-semibold text-slate-800 line-clamp-1">{prod.title}</p>
                    <p className="mt-0.5 text-xs font-bold text-[#EA580C]">{prod.price}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 bg-white px-6 py-4 sm:flex-row">
          <p className="text-xs text-slate-500">
            Includes 3-day free trial • No credit card required
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Close
            </button>
            <Link
              to={`/auth/seller/signup?theme=${theme.id}`}
              className="rounded-lg bg-[#EA580C] px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#C2410C]"
            >
              Start with {theme.name}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
