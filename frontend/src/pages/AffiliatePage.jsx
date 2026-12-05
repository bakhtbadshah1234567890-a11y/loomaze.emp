import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Calculator } from 'lucide-react'

export default function AffiliatePage() {
  const [referrals, setReferrals] = useState(10)
  const [plan, setPlan] = useState('grow')
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const perReferralBonus = 500
  const monthlyRate = plan === 'grow' ? 145 : 75
  const oneTimeTotal = referrals * perReferralBonus
  const monthlyRecurring = referrals * monthlyRate
  const yearlyTotal = monthlyRecurring * 12

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
            Loomaze Affiliate Program
          </span>
          <h1 className="mt-2 text-4xl font-extrabold text-slate-900 sm:text-5xl">
            Earn Rs 500 + 5% recurring monthly
          </h1>
          <p className="mt-4 text-base text-slate-600">
            Refer Pakistani brands and service businesses to Loomaze. Earn Rs 500 one-time per approved seller plus 5% of their monthly plan (Rs 75/mo on Basic, Rs 145/mo on Grow).
          </p>
        </div>

        {/* Calculator + Signup Form */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Earnings Calculator */}
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm lg:col-span-6">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Calculator className="h-5 w-5 text-[#EA580C]" />
              Earnings Calculator
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-700">Active referred sellers</span>
                <span className="text-lg font-extrabold text-[#EA580C]">{referrals} sellers</span>
              </div>
              <input
                type="range"
                min={1}
                max={100}
                value={referrals}
                onChange={(e) => setReferrals(Number(e.target.value))}
                className="mt-3 w-full accent-[#EA580C]"
              />
              <div className="mt-1 flex justify-between text-xs text-slate-400">
                <span>1</span>
                <span>50</span>
                <span>100</span>
              </div>
            </div>

            {/* Plan Toggle */}
            <div className="mt-6">
              <p className="text-sm font-medium text-slate-700">Seller Plan</p>
              <div className="mt-2.5 grid grid-cols-2 gap-3">
                <label
                  className={`flex cursor-pointer items-center justify-between rounded-xl border p-3.5 text-sm font-semibold ${
                    plan === 'basic'
                      ? 'border-[#EA580C] bg-orange-50/70 text-[#EA580C]'
                      : 'border-slate-200 text-slate-700'
                  }`}
                >
                  <span>Basic (Rs 75/mo)</span>
                  <input
                    type="radio"
                    name="affPlan"
                    value="basic"
                    checked={plan === 'basic'}
                    onChange={() => setPlan('basic')}
                    className="accent-[#EA580C]"
                  />
                </label>
                <label
                  className={`flex cursor-pointer items-center justify-between rounded-xl border p-3.5 text-sm font-semibold ${
                    plan === 'grow'
                      ? 'border-[#EA580C] bg-orange-50/70 text-[#EA580C]'
                      : 'border-slate-200 text-slate-700'
                  }`}
                >
                  <span>Grow (Rs 145/mo)</span>
                  <input
                    type="radio"
                    name="affPlan"
                    value="grow"
                    checked={plan === 'grow'}
                    onChange={() => setPlan('grow')}
                    className="accent-[#EA580C]"
                  />
                </label>
              </div>
            </div>

            {/* Calculated Totals */}
            <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl bg-[#0F172A] p-6 text-white sm:grid-cols-3">
              <div>
                <p className="text-xs text-slate-400">One-time bonus</p>
                <p className="mt-1 text-xl font-extrabold">Rs {oneTimeTotal.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Monthly recurring</p>
                <p className="mt-1 text-xl font-extrabold text-[#EA580C]">
                  Rs {monthlyRecurring.toLocaleString()}/mo
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Yearly recurring</p>
                <p className="mt-1 text-xl font-extrabold">Rs {yearlyTotal.toLocaleString()}/yr</p>
              </div>
            </div>
          </div>

          {/* Inline Affiliate Signup Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm lg:col-span-6">
            <h2 className="text-xl font-bold text-slate-900">Create your Affiliate account</h2>
            <p className="mt-1 text-sm text-slate-600">
              Already an affiliate?{' '}
              <Link to="/auth/user/login" className="font-semibold text-[#EA580C] hover:underline">
                Log in here
              </Link>
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                <h3 className="mt-3 text-base font-bold text-emerald-900">
                  Affiliate account created!
                </h3>
                <p className="mt-1 text-xs text-emerald-700">
                  Check {form.email} for your verification code and referral link.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">First Name</label>
                    <input
                      type="text"
                      required
                      value={form.firstName}
                      onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#EA580C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Last Name</label>
                    <input
                      type="text"
                      required
                      value={form.lastName}
                      onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#EA580C] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#EA580C] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Password</label>
                    <input
                      type="password"
                      required
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#EA580C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      required
                      value={form.confirmPassword}
                      onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#EA580C] focus:outline-none"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#EA580C] py-3 text-sm font-semibold text-white hover:bg-[#C2410C]"
                >
                  Join Affiliate Program
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
