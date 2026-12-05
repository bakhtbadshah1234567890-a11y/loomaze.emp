import { Link } from 'react-router-dom'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import FaqAccordion from '../components/FaqAccordion'

const SELLER_FAQS = [
  {
    q: 'What do I need to open a seller account?',
    a: 'Just your full name, email address, phone/WhatsApp number, brand name, store category, and business address.',
  },
  {
    q: 'How long does store approval take?',
    a: 'You can start your 3-day free trial immediately, or choose pay-to-launch for instant live activation.',
  },
  {
    q: 'Does Loomaze take a commission on my orders?',
    a: 'No. Loomaze charges 0% commission on your sales. You only pay your flat monthly PKR subscription.',
  },
]

export default function JoinSellerPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
            Join as Seller
          </span>
          <h1 className="mt-2 text-4xl font-extrabold text-slate-900 sm:text-5xl">
            Selling on Loomaze is easy
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
            Launch your Pakistani online store with Cash on Delivery, WhatsApp confirmation, and zero sales commission.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/auth/seller/signup"
              className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#C2410C]"
            >
              Create Seller Account <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/auth/seller/login"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Seller Login
            </Link>
          </div>
        </div>

        {/* 3-Step Launch */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              num: '1',
              title: 'Enter brand details',
              desc: 'Provide your name, email, WhatsApp number, brand name, category, and pickup address.',
            },
            {
              num: '2',
              title: 'Verify & pick a theme',
              desc: 'Confirm your email code, start your 3-day free trial, and customize your storefront.',
            },
            {
              num: '3',
              title: 'Go live & take COD orders',
              desc: 'Publish products, connect PostEx/Leopards & WhatsApp QR, and keep 100% of your sales.',
            },
          ].map((step) => (
            <div key={step.num} className="rounded-2xl border border-slate-200 bg-white p-6">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-sm font-extrabold text-[#EA580C]">
                {step.num}
              </span>
              <h2 className="mt-4 text-lg font-bold text-slate-900">{step.title}</h2>
              <p className="mt-2 text-sm text-slate-600">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Checklist */}
        <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-8">
          <h2 className="text-xl font-bold text-slate-900">What you&apos;ll need</h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              'Full name & active email',
              'Phone / WhatsApp number',
              'Brand name & store category',
              'Business / pickup address',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-3xl">
          <h2 className="mb-6 text-center text-2xl font-extrabold text-slate-900">Seller FAQs</h2>
          <FaqAccordion items={SELLER_FAQS} />
        </div>
      </div>
    </div>
  )
}
