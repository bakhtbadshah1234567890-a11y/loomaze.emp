import { Link } from 'react-router-dom'
import { CheckCircle2, Sparkles } from 'lucide-react'
import { PRICING_PLANS, COMPARISON_ROWS, PRICING_FAQS } from '../data/pricing'
import FaqAccordion from '../components/FaqAccordion'

export default function PricingPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-[#EA580C]">
            <Sparkles className="h-3.5 w-3.5" /> 3-day free trial • No card required
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Simple, transparent pricing
          </h1>
          <p className="mt-4 text-base text-slate-600">
            Priced in PKR with zero commission on your sales. Pay via Safepay or Manual Billing.
          </p>
        </div>

        {/* 3 Pricing Cards */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col justify-between rounded-2xl bg-white p-8 ${
                plan.popular
                  ? 'border-2 border-[#EA580C] shadow-xl shadow-orange-600/10'
                  : 'border border-slate-200 shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-slate-900">{plan.name}</h2>
                  {plan.badge && (
                    <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-[#EA580C]">
                      {plan.badge}
                    </span>
                  )}
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-slate-900">{plan.price}</span>
                  {plan.period && <span className="text-sm text-slate-500">{plan.period}</span>}
                </div>
                <p className="mt-3 text-sm text-slate-600">{plan.description}</p>

                <ul className="mt-6 space-y-3 border-t border-slate-100 pt-6">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to={plan.ctaTo}
                className={`mt-8 block w-full rounded-xl py-3 text-center text-sm font-semibold transition-colors ${
                  plan.popular
                    ? 'bg-[#EA580C] text-white hover:bg-[#C2410C]'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {plan.ctaLabel}
              </Link>
            </div>
          ))}
        </div>

        {/* Comparison Matrix */}
        <div className="mt-20">
          <h2 className="text-center text-2xl font-extrabold text-slate-900">
            Side-by-side plan comparison
          </h2>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">Feature</th>
                  <th className="px-6 py-4 font-semibold">Basic (Rs 1,499)</th>
                  <th className="px-6 py-4 font-semibold text-[#EA580C]">Grow (Rs 2,899)</th>
                  <th className="px-6 py-4 font-semibold">Advanced (Custom)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50/60">
                    <td className="px-6 py-4 font-medium text-slate-900">{row.feature}</td>
                    <td className="px-6 py-4 text-slate-600">{row.basic}</td>
                    <td className="px-6 py-4 font-semibold text-slate-900">{row.grow}</td>
                    <td className="px-6 py-4 text-slate-600">{row.advanced}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pricing FAQs */}
        <div className="mx-auto mt-20 max-w-3xl">
          <h2 className="text-center text-2xl font-extrabold text-slate-900">Pricing FAQs</h2>
          <div className="mt-8">
            <FaqAccordion items={PRICING_FAQS} />
          </div>
        </div>
      </div>
    </div>
  )
}
