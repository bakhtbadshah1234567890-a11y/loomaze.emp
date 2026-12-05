import { Link } from 'react-router-dom'
import { Target, Eye, Store } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">About Us</span>
        <h1 className="mt-2 text-4xl font-extrabold text-slate-900 sm:text-5xl">About Loomaze</h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
          Loomaze is built to empower Pakistani independent brands, small businesses, startups, and service clinics with fast, affordable, PKR-priced online storefronts.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-7">
            <Target className="h-6 w-6 text-[#EA580C]" />
            <h2 className="mt-4 text-xl font-bold text-slate-900">Our Mission</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Remove USD pricing barriers, developer retainers, and plugin complexity so any seller in Pakistan can launch a trusted store with COD and WhatsApp automation in minutes.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-7">
            <Eye className="h-6 w-6 text-[#EA580C]" />
            <h2 className="mt-4 text-xl font-bold text-slate-900">Our Vision</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Become the foundational commerce operating system for local brands and service businesses across Pakistan — with 0% sales commission and full merchant ownership.
            </p>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-[#0F172A] p-8 text-white">
          <div className="flex items-center gap-3">
            <Store className="h-6 w-6 text-[#EA580C]" />
            <h2 className="text-xl font-bold">Ready to talk or launch?</h2>
          </div>
          <p className="mt-2 text-sm text-slate-300">
            Reach our team at{' '}
            <a href="mailto:support@loomaze.com" className="font-semibold text-white underline">
              support@loomaze.com
            </a>{' '}
            or visit our contact page.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/auth/seller/signup"
              className="rounded-xl bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C2410C]"
            >
              Get Started
            </Link>
            <Link
              to="/contact-us"
              className="rounded-xl border border-slate-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
