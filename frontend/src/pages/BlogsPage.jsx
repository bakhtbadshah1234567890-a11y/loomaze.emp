import { Link } from 'react-router-dom'
import { Newspaper } from 'lucide-react'

export default function BlogsPage() {
  return (
    <div className="py-24">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-[#EA580C]">
          <Newspaper className="h-7 w-7" />
        </div>
        <h1 className="mt-5 text-4xl font-extrabold text-slate-900">Loomaze Blog</h1>
        <p className="mt-3 text-lg font-medium text-slate-700">Articles are coming soon</p>
        <p className="mt-2 text-sm text-slate-500">
          In the meantime, explore step-by-step seller guides in our Help Center or launch your store with a 3-day free trial.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/Help-Center"
            className="rounded-xl bg-[#EA580C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#C2410C]"
          >
            Visit Help Center
          </Link>
          <Link
            to="/join-as-seller"
            className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Join as Seller
          </Link>
        </div>
      </div>
    </div>
  )
}
