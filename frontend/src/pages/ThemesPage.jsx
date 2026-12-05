import { useState } from 'react'
import { THEME_CATEGORIES, THEMES } from '../data/themes'
import ThemePreviewModal from '../components/ThemePreviewModal'

export default function ThemesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All themes')
  const [previewTheme, setPreviewTheme] = useState(null)

  const filtered =
    selectedCategory === 'All themes'
      ? THEMES
      : THEMES.filter((t) => t.category === selectedCategory)

  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
            17 Storefront Themes
          </span>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            A theme for every kind of store
          </h1>
          <p className="mt-3 text-base text-slate-600">
            5 Starter themes included on all plans, plus 12 specialized Grow-plan themes for fashion, fragrance, jewellery, and clinics.
          </p>
        </div>

        {/* 12 Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {THEME_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'bg-[#EA580C] text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Theme Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((theme) => (
            <div
              key={theme.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-lg"
            >
              <div className="relative h-52 overflow-hidden bg-slate-100">
                <img
                  src={theme.image}
                  alt={theme.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {theme.isNew && (
                  <span className="absolute left-3 top-3 rounded-full bg-[#EA580C] px-2.5 py-0.5 text-[11px] font-bold text-white">
                    New
                  </span>
                )}
                <span
                  className={`absolute right-3 top-3 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    theme.plan === 'All Plans'
                      ? 'bg-emerald-50/95 text-emerald-700'
                      : 'bg-white/95 text-slate-800'
                  }`}
                >
                  {theme.plan}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-lg font-bold text-slate-900">{theme.name}</h2>
                    <span className="text-xs font-medium text-slate-500">{theme.category}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{theme.tagline}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setPreviewTheme(theme)}
                  className="mt-5 w-full rounded-xl border border-slate-300 bg-white py-2.5 text-sm font-semibold text-slate-800 hover:border-[#EA580C] hover:text-[#EA580C] transition-colors"
                >
                  Preview {theme.name}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ThemePreviewModal theme={previewTheme} onClose={() => setPreviewTheme(null)} />
    </div>
  )
}
