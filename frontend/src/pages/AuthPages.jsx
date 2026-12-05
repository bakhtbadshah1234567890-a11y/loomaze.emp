import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react'

export function SellerLoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setMessage('Demo mode: Connect your backend API to sign into Seller Center.')
  }

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-extrabold text-slate-900">Seller Login</h1>
        <p className="mt-1 text-sm text-slate-600">Sign in to manage your Loomaze store.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700">Username</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#EA580C] focus:outline-none"
            />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold text-slate-700">Password</label>
              <button
                type="button"
                onClick={() => setMessage('Password reset instructions would be sent to your email.')}
                className="text-xs font-semibold text-[#EA580C] hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#EA580C] focus:outline-none"
            />
          </div>

          {message && (
            <p className="rounded-lg bg-orange-50 px-3 py-2 text-xs font-medium text-[#C2410C]">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-[#EA580C] py-3 text-sm font-semibold text-white hover:bg-[#C2410C]"
          >
            Login to Seller Center
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-600">
          Don&apos;t have a store yet?{' '}
          <Link to="/auth/seller/signup" className="font-semibold text-[#EA580C] hover:underline">
            Start 3-day free trial
          </Link>
        </p>
      </div>
    </div>
  )
}

export function SellerSignupPage() {
  const [searchParams] = useSearchParams()
  const preselectedPlan = searchParams.get('plan') || 'grow'
  const [step, setStep] = useState(1)
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({
    fullname: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    brandName: '',
    category: 'Fashion & Clothing',
    phone: '',
    address: '',
    code: '',
  })

  if (done) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-sm">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
          <h1 className="mt-4 text-2xl font-extrabold text-slate-900">Your store is ready!</h1>
          <p className="mt-2 text-sm text-slate-600">
            Welcome to Loomaze, <strong>{form.brandName || form.fullname}</strong>. Your 3-day free trial on the{' '}
            <span className="uppercase font-semibold">{preselectedPlan}</span> plan is active.
          </p>
          <Link
            to="/auth/seller/login"
            className="mt-6 inline-block w-full rounded-xl bg-[#EA580C] py-3 text-sm font-semibold text-white hover:bg-[#C2410C]"
          >
            Go to Seller Login
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
            Step {step} of 3
          </span>
          <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-semibold text-[#EA580C] capitalize">
            {preselectedPlan} Plan Trial
          </span>
        </div>

        <h1 className="mt-2 text-2xl font-extrabold text-slate-900">
          {step === 1 && 'Account Info'}
          {step === 2 && 'Brand & Pickup Details'}
          {step === 3 && 'Email Verification'}
        </h1>

        {step === 1 && (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setStep(2)
            }}
            className="mt-6 space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-700">Full Name</label>
              <input
                type="text"
                required
                value={form.fullname}
                onChange={(e) => setForm({ ...form, fullname: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#EA580C] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Username</label>
              <input
                type="text"
                required
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#EA580C] focus:outline-none"
              />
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
                <label className="block text-xs font-semibold text-slate-700">Confirm Password</label>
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
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#EA580C] py-3 text-sm font-semibold text-white hover:bg-[#C2410C]"
            >
              Next <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}

        {step === 2 && (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setStep(3)
            }}
            className="mt-6 space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-700">Brand / Store Name</label>
              <input
                type="text"
                required
                value={form.brandName}
                onChange={(e) => setForm({ ...form, brandName: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#EA580C] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Phone / WhatsApp</label>
              <input
                type="tel"
                required
                placeholder="03XX-XXXXXXX"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#EA580C] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Business Address</label>
              <input
                type="text"
                required
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#EA580C] focus:outline-none"
              />
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#EA580C] py-3 text-sm font-semibold text-white hover:bg-[#C2410C]"
              >
                Next <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        )}

        {step === 3 && (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setDone(true)
            }}
            className="mt-6 space-y-4"
          >
            <p className="text-sm text-slate-600">
              Enter the 6-digit verification code sent to <strong>{form.email}</strong>.
            </p>
            <input
              type="text"
              required
              placeholder="123456"
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-center font-mono text-lg tracking-widest focus:border-[#EA580C] focus:outline-none"
            />
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <button
                type="submit"
                className="flex-1 rounded-xl bg-[#EA580C] py-3 text-sm font-semibold text-white hover:bg-[#C2410C]"
              >
                Verify &amp; Launch Store
              </button>
            </div>
          </form>
        )}

        <p className="mt-6 text-center text-xs text-slate-600">
          Already have an account?{' '}
          <Link to="/auth/seller/login" className="font-semibold text-[#EA580C] hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}

export function UserLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-extrabold text-slate-900">Affiliate Login</h1>
        <p className="mt-1 text-sm text-slate-600">Sign in to view your referrals &amp; payouts.</p>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            setMsg('Demo mode: Connect your backend API to enter the Affiliate dashboard.')
          }}
          className="mt-6 space-y-4"
        >
          <div>
            <label className="block text-xs font-semibold text-slate-700">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#EA580C] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#EA580C] focus:outline-none"
            />
          </div>
          {msg && <p className="rounded-lg bg-orange-50 px-3 py-2 text-xs text-[#C2410C]">{msg}</p>}
          <button
            type="submit"
            className="w-full rounded-xl bg-[#EA580C] py-3 text-sm font-semibold text-white hover:bg-[#C2410C]"
          >
            Login
          </button>
        </form>
        <p className="mt-6 text-center text-xs text-slate-600">
          New affiliate?{' '}
          <Link to="/affiliate" className="font-semibold text-[#EA580C] hover:underline">
            Sign up here
          </Link>
        </p>
      </div>
    </div>
  )
}
