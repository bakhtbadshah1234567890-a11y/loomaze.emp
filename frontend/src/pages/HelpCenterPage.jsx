import { useState } from 'react'
import { Search, BookOpen, ChevronRight, ArrowRight } from 'lucide-react'
import { HELP_CATEGORIES, POPULAR_TOPICS } from '../data/helpCenter'

export default function HelpCenterPage() {
  const [query, setQuery] = useState('')
  const [showAllTopics, setShowAllTopics] = useState(true)
  const [activeArticle, setActiveArticle] = useState(HELP_CATEGORIES[0].articles[0])

  const allArticles = HELP_CATEGORIES.flatMap((cat) =>
    cat.articles.map((art) => ({ ...art, categoryTitle: cat.title }))
  )

  const matchingArticles = query.trim()
    ? allArticles.filter(
        (a) =>
          a.title.toLowerCase().includes(query.toLowerCase()) ||
          a.summary.toLowerCase().includes(query.toLowerCase()) ||
          a.categoryTitle.toLowerCase().includes(query.toLowerCase())
      )
    : null

  const currentIdx = allArticles.findIndex((a) => a.id === activeArticle.id)
  const nextArticle = allArticles[(currentIdx + 1) % allArticles.length]

  return (
    <div className="py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Search Header */}
        <div className="rounded-3xl bg-[#0F172A] px-6 py-12 text-center text-white sm:px-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
            Loomaze Help Center
          </span>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">How can we help?</h1>
          <div className="mx-auto mt-6 max-w-xl">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guides (e.g., WhatsApp, PostEx, CSV, JazzCash)..."
                className="w-full rounded-xl bg-white py-3.5 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
              />
            </div>
          </div>

          {/* Popular Topic Chips */}
          <div className="mx-auto mt-5 flex max-w-2xl flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-medium text-slate-400">Popular:</span>
            {POPULAR_TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setQuery(topic)}
                className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 hover:bg-[#EA580C] hover:text-white transition-colors"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">Documentation Topics</h2>
                <button
                  type="button"
                  onClick={() => setShowAllTopics((s) => !s)}
                  className="text-xs font-semibold text-[#EA580C] hover:underline"
                >
                  {showAllTopics ? 'Hide all topics' : 'Show all topics'}
                </button>
              </div>

              {showAllTopics && (
                <div className="mt-4 space-y-5">
                  {HELP_CATEGORIES.map((cat) => (
                    <div key={cat.id}>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        {cat.title}
                      </p>
                      <ul className="mt-2 space-y-1">
                        {cat.articles.map((art) => {
                          const active = activeArticle.id === art.id && !matchingArticles
                          return (
                            <li key={art.id}>
                              <button
                                type="button"
                                onClick={() => {
                                  setQuery('')
                                  setActiveArticle(art)
                                }}
                                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                                  active
                                    ? 'bg-orange-50 text-[#EA580C] font-semibold'
                                    : 'text-slate-700 hover:bg-slate-50'
                                }`}
                              >
                                <span>{art.title}</span>
                                <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>

          {/* Article / Search Results */}
          <div className="lg:col-span-8">
            {matchingArticles ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-slate-900">
                    Search results for &ldquo;{query}&rdquo; ({matchingArticles.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="text-xs font-semibold text-[#EA580C] hover:underline"
                  >
                    Clear search
                  </button>
                </div>
                {matchingArticles.map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => {
                      setQuery('')
                      setActiveArticle(art)
                    }}
                    className="block w-full rounded-2xl border border-slate-200 bg-white p-6 text-left hover:border-[#EA580C] transition-colors"
                  >
                    <span className="text-xs font-semibold text-[#EA580C]">{art.categoryTitle}</span>
                    <h3 className="mt-1 text-base font-bold text-slate-900">{art.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600">{art.summary}</p>
                  </button>
                ))}
                {matchingArticles.length === 0 && (
                  <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                    No Help Center articles matched your search.
                  </div>
                )}
              </div>
            ) : (
              <article className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-9">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#EA580C]">
                  <BookOpen className="h-4 w-4" />
                  <span>{activeArticle.readTime}</span>
                </div>
                <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  {activeArticle.title}
                </h2>
                <p className="mt-3 text-base text-slate-600">{activeArticle.summary}</p>

                <div className="mt-8 space-y-4 border-t border-slate-100 pt-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                    Step-by-step instructions
                  </h3>
                  <ol className="space-y-3">
                    {activeArticle.steps.map((step, i) => (
                      <li key={step} className="flex items-start gap-3 rounded-xl bg-slate-50 p-4">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EA580C] text-xs font-bold text-white">
                          {i + 1}
                        </span>
                        <span className="text-sm leading-relaxed text-slate-700">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-6">
                  <span className="text-xs text-slate-500">Continue reading</span>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(nextArticle)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EA580C] hover:text-[#C2410C]"
                  >
                    Next: {nextArticle.title} <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
