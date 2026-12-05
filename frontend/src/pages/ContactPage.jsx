import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Phone, MessageCircle, CheckCircle2 } from 'lucide-react'

export default function ContactPage() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
            Contact Us
          </span>
          <h1 className="mt-2 text-4xl font-extrabold text-slate-900">How can we help?</h1>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Have a question about plans, custom domains, or Advanced enterprise setups? Send us a message.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Channels */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <Mail className="h-5 w-5 text-[#EA580C]" />
              <h2 className="mt-3 text-base font-bold text-slate-900">Email Support</h2>
              <a
                href="mailto:support@loomaze.com"
                className="mt-1 block text-sm font-medium text-[#EA580C] hover:underline"
              >
                support@loomaze.com
              </a>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <Phone className="h-5 w-5 text-[#EA580C]" />
              <h2 className="mt-3 text-base font-bold text-slate-900">Phone</h2>
              <a
                href="tel:03289185425"
                className="mt-1 block text-sm font-medium text-slate-700 hover:text-[#EA580C]"
              >
                0328-9185425
              </a>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <MessageCircle className="h-5 w-5 text-emerald-600" />
              <h2 className="mt-3 text-base font-bold text-slate-900">WhatsApp &amp; Help Center</h2>
              <div className="mt-2 flex flex-wrap gap-3">
                <a
                  href="https://wa.me/923289185425"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-semibold text-emerald-700 hover:underline"
                >
                  Chat on WhatsApp
                </a>
                <span className="text-slate-300">•</span>
                <Link to="/Help-Center" className="text-sm font-semibold text-[#EA580C] hover:underline">
                  Browse Help Center
                </Link>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-8 lg:col-span-7">
            {sent ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                <h2 className="mt-4 text-xl font-bold text-slate-900">Message sent!</h2>
                <p className="mt-2 text-sm text-slate-600">
                  Thanks {form.name}, our support team will reply to {form.email} shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#EA580C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Email *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#EA580C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Phone (optional)
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#EA580C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Subject (optional)
                    </label>
                    <input
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#EA580C] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">Message *</label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#EA580C] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#EA580C] py-3 text-sm font-semibold text-white hover:bg-[#C2410C]"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
