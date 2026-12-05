import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-20 text-center">
      <div className="max-w-md">
        <p className="text-sm font-bold uppercase tracking-widest text-[#EA580C]">404</p>
        <h1 className="mt-2 text-4xl font-extrabold text-slate-900">Page not found</h1>
        <p className="mt-3 text-sm text-slate-600">
          Sorry, we couldn&apos;t find the page you&apos;re looking for.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="rounded-xl bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C2410C]"
          >
            Go Home
          </Link>
          <Link
            to="/brands"
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Browse stores
          </Link>
          <Link
            to="/contact-us"
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Contact support
          </Link>
        </div>
      </div>
    </div>
  )
}
