import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Package,
  ShoppingCart,
  MessageCircle,
  Calendar,
  Tag,
  BarChart3,
  Globe,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { THEMES } from '../data/themes'
import ThemePreviewModal from '../components/ThemePreviewModal'
import FaqAccordion from '../components/FaqAccordion'

const TOUR_TABS = [
  {
    id: 'products',
    label: 'Products & stock',
    icon: Package,
    title: 'Manage your entire catalog without spreadsheets',
    description:
      'Organize Draft, Active, and Inactive products with sizes, colors, low/out-of-stock filters, bulk editing, and fast CSV import/export.',
    bullets: [
      'Unlimited products & custom variants on every plan',
      'Low-stock & out-of-stock instant filters',
      'Bulk price updates & CSV import/export',
    ],
  },
  {
    id: 'orders',
    label: 'Orders',
    icon: ShoppingCart,
    title: 'COD & prepaid orders side by side',
    description:
      'Review pending Cash on Delivery, Bank Transfer, and JazzCash orders in one place. Confirm, pack, ship with PostEx or Leopards, and notify buyers.',
    bullets: [
      'One-click Confirm → Pack → Ship → Deliver workflow',
      'PostEx & Leopards courier airway bill sync',
      'Automated email order status notifications',
    ],
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp automation',
    icon: MessageCircle,
    title: 'Verify COD orders automatically on WhatsApp',
    description:
      'Link your own WhatsApp number via QR code. Send instant YES/NO order confirmation prompts, dispatch alerts, and appointment reminders.',
    bullets: [
      'Connect your number in seconds with a QR scan',
      'Automated YES/NO confirmation cuts fake COD',
      'Quiet hours & floating storefront chat widget',
    ],
  },
  {
    id: 'bookings',
    label: 'Bookings',
    icon: Calendar,
    title: 'Online appointments for clinics, salons & studios',
    description:
      'Let clients book services by duration and price, pick their preferred doctor or stylist, and receive conflict-free time slots on the Grow plan.',
    bullets: [
      'Staff/doctor schedules & conflict-free slot engine',
      'Automated email & WhatsApp booking reminders',
      'Dedicated Clinics & Services themes (Dentaire)',
    ],
  },
  {
    id: 'coupons',
    label: 'Coupons & sales',
    icon: Tag,
    title: 'Run flash sales and promo codes effortlessly',
    description:
      'Create percentage or fixed PKR discount codes, set minimum order thresholds, and launch timed sale countdowns across your storefront.',
    bullets: [
      'Percentage or flat PKR coupon codes',
      'Minimum order value & usage limits',
      'Scheduled sale countdown banners',
    ],
  },
  {
    id: 'marketing',
    label: 'Marketing & tracking',
    icon: BarChart3,
    title: 'Built-in ad pixels & Conversion API',
    description:
      'Connect Meta Pixel + CAPI, TikTok Pixel, Google Analytics, Google Tag Manager, and Search Console on the Grow plan with zero code.',
    bullets: [
      'Meta Pixel + server-side Conversions API (CAPI)',
      'TikTok Pixel & Google Ads conversion tracking',
      'Built-in SEO titles, meta tags & sitemaps',
    ],
  },
]

const HOME_FAQS = [
  {
    q: 'How does Loomaze work?',
    a: 'Sign up for a 3-day free trial, add your products or services, pick a theme, and publish your store. You can accept Cash on Delivery, Bank Transfer, or JazzCash right away.',
  },
  {
    q: 'How much does Loomaze cost?',
    a: 'Plans start at Rs 1,499/month for Basic and Rs 2,899/month for Grow (our most popular plan with custom domains, all 17 themes, bookings, and ad tracking).',
  },
  {
    q: 'Is there a free trial?',
    a: 'Yes! Every new seller gets a 3-day free trial with full Grow plan features — no credit or debit card required.',
  },
  {
    q: 'Can I use my own custom domain?',
    a: 'Yes. Custom domains (.com, .pk, .store, etc.) are included on the Grow and Advanced plans. Basic stores get a clean loomaze.com/brand/your-name URL.',
  },
  {
    q: 'Does Loomaze support Cash on Delivery (COD) and Bank Transfer?',
    a: 'Yes, COD and Manual Bank Transfer (plus JazzCash) are built into every store. We also integrate with PostEx and Leopards couriers.',
  },
  {
    q: 'Do I receive my sales payouts directly?',
    a: 'Yes. Loomaze charges 0% commission on your sales and never holds your product revenue. Courier COD and bank transfers go straight to you.',
  },
  {
    q: 'Do I need coding skills to manage my store?',
    a: 'Not at all. Everything—themes, menus, products, WhatsApp QR, and tracking pixels—is managed from a visual Seller Center.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes, you can cancel your monthly subscription anytime with no long-term contracts.',
  },
  {
    q: 'Can clinics and service businesses use Loomaze?',
    a: 'Yes! On the Grow plan you can enable our Bookings system to accept online appointments, manage staff schedules, and send reminders.',
  },
]

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('products')
  const [previewTheme, setPreviewTheme] = useState(null)

  const featuredThemes = THEMES.filter((t) => ['kezi', 'rail', 'etera'].includes(t.id))
  const currentTour = TOUR_TABS.find((t) => t.id === activeTab) || TOUR_TABS[0]

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-orange-50/70 via-[#F8FAFC] to-[#F8FAFC] pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-semibold text-[#EA580C]">
                <Sparkles className="h-3.5 w-3.5" /> Built for Pakistani Brands &amp; Sellers
              </span>
              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
                Online stores for sellers in Pakistan —{' '}
                <span className="text-[#EA580C]">Your store, live today.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Launch a fast, PKR-priced online store with built-in Cash on Delivery, WhatsApp order confirmation, custom domains, and zero sales commission.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/auth/seller/signup"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-orange-600/20 hover:bg-[#C2410C] transition-all"
                >
                  Get Started <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
                >
                  View Pricing
                </Link>
              </div>
              <p className="mt-3.5 text-xs font-medium text-slate-500">
                3-day free trial • No card required • Cancel anytime
              </p>
            </div>

            {/* Seller Dashboard Mockup */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-400" />
                    <span className="h-3 w-3 rounded-full bg-amber-400" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400" />
                    <span className="ml-2 text-xs font-semibold text-slate-500">Seller Center — Overview</span>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    Store Live
                  </span>
                </div>

                {/* KPI Strip */}
                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                    <p className="text-[11px] font-medium text-slate-500">Today&apos;s Revenue</p>
                    <p className="mt-1 text-lg font-extrabold text-slate-900 sm:text-xl">Rs. 48,900</p>
                    <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                      <TrendingUp className="h-3 w-3" /> +18.4%
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                    <p className="text-[11px] font-medium text-slate-500">New Orders</p>
                    <p className="mt-1 text-lg font-extrabold text-slate-900 sm:text-xl">28 orders</p>
                    <p className="mt-1 text-[11px] font-medium text-slate-500">22 COD • 6 Paid</p>
                  </div>
                  <div className="rounded-xl bg-orange-50/70 p-3.5 border border-orange-100">
                    <p className="text-[11px] font-medium text-[#C2410C]">WhatsApp Confirmed</p>
                    <p className="mt-1 text-lg font-extrabold text-[#EA580C] sm:text-xl">96%</p>
                    <p className="mt-1 text-[11px] font-medium text-[#C2410C]">Auto-verified</p>
                  </div>
                </div>

                {/* Featured Product Row */}
                <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 p-3.5">
                  <div className="flex items-center gap-3.5">
                    <img
                      src="/images/running-shoes.png"
                      alt="AeroStride Running Shoes"
                      className="h-14 w-14 rounded-lg object-cover bg-slate-100 border border-slate-200"
                    />
                    <div>
                      <p className="text-sm font-bold text-slate-900">AeroStride Running Shoes</p>
                      <p className="text-xs text-slate-500">42 in stock • PostEx Ready</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-900">Rs. 6,490</p>
                    <span className="inline-block rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                      Active
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Key Highlights Strip */}
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Priced in PKR', desc: 'Plans starting from Rs 1,499/mo' },
              { title: 'COD built in', desc: 'Cash on Delivery on every plan' },
              { title: '3-day free trial', desc: 'Try Grow features, no card needed' },
              { title: 'Custom domain', desc: 'Connect .com or .pk on Grow plan' },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]" />
                <div>
                  <p className="text-sm font-bold text-slate-900">{item.title}</p>
                  <p className="text-xs text-slate-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How It Works */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-slate-900">How Loomaze works</h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Go from idea to taking Cash on Delivery orders in minutes.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Create your account',
                desc: 'Sign up in 60 seconds with your brand name and WhatsApp number. Start your 3-day free trial.',
              },
              {
                step: '02',
                title: 'Set up your store',
                desc: 'Pick from 17 storefront themes, upload products or CSVs, and enable COD, Bank Transfer, or JazzCash.',
              },
              {
                step: '03',
                title: 'Start selling',
                desc: 'Share your link, confirm COD orders automatically via WhatsApp, and ship with PostEx or Leopards.',
              },
            ].map((s) => (
              <div key={s.step} className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#EA580C] text-xs font-extrabold text-white">
                  {s.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Product Tour (#features) */}
      <section id="features" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              Product Tour
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
              See the Seller Center at work
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Everything you need to run a Pakistani e-commerce brand or service business without duct-taping plugins together.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Tabs */}
            <div className="flex flex-row gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:pb-0">
              {TOUR_TABS.map((tab) => {
                const Icon = tab.icon
                const active = tab.id === activeTab
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm font-semibold transition-all ${
                      active
                        ? 'bg-[#EA580C] text-white shadow-md shadow-orange-600/15'
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-white' : 'text-[#EA580C]'}`} />
                    {tab.label}
                  </button>
                )
              })}
            </div>

            {/* Active Tab Panel */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm lg:col-span-8 sm:p-9">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                <currentTour.icon className="h-4 w-4" />
                {currentTour.label}
              </div>
              <h3 className="mt-3 text-2xl font-bold text-slate-900">{currentTour.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {currentTour.description}
              </p>
              <ul className="mt-6 space-y-3 border-t border-slate-100 pt-6">
                {currentTour.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Theme Showcase */}
      <section className="border-y border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                Storefront Themes
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
                Built for Pakistan. Built to scale.
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Preview our newest Grow-plan themes or explore all 17 industry-ready designs.
              </p>
            </div>
            <Link
              to="/themes"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EA580C] hover:text-[#C2410C]"
            >
              See all 17 themes <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredThemes.map((theme) => (
              <div
                key={theme.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] transition-shadow hover:shadow-lg"
              >
                <div className="relative h-56 overflow-hidden bg-slate-200">
                  <img
                    src={theme.image}
                    alt={theme.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#EA580C] px-2.5 py-0.5 text-[11px] font-bold text-white">
                    New
                  </span>
                  <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-slate-800">
                    {theme.plan}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-slate-900">{theme.name}</h3>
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
      </section>

      {/* 6. Why Loomaze + Zero Commission */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-[#EA580C]">
                <Globe className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-2xl font-bold text-slate-900">
                Why Pakistani sellers choose Loomaze over Shopify &amp; WooCommerce
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  Predictable PKR billing — no USD card surcharges or fluctuating exchange rates.
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  Built-in COD confirmation, PostEx/Leopards shipping, and WhatsApp automation.
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  Zero plugin headaches or developer retainers — products &amp; bookings in one place.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#0F172A] p-8 text-white">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EA580C] text-white">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-2xl font-bold">
                0% sales commission. You own your brand.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Loomaze never takes a cut of your orders or holds your product-sale payouts. You keep 100% of every COD, Bank Transfer, and JazzCash sale, plus full ownership of your customer list.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/pricing"
                  className="rounded-xl bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C2410C]"
                >
                  Compare Plans
                </Link>
                <Link
                  to="/brands"
                  className="rounded-xl border border-slate-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  Browse Live Stores
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Pricing Preview + Affiliate Strip */}
      <section className="border-y border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            {/* Popular Grow Card */}
            <div className="rounded-2xl border-2 border-[#EA580C] bg-white p-8 shadow-lg">
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-slate-900">Grow Plan</span>
                <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-[#EA580C]">
                  Most popular
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-slate-900">Rs 2,899</span>
                <span className="text-sm text-slate-500">/month</span>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                Custom domain, all 17 themes, online appointment bookings, and Meta/TikTok/Google tracking.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/auth/seller/signup?plan=grow"
                  className="rounded-xl bg-[#EA580C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#C2410C]"
                >
                  Start 3-day free trial
                </Link>
                <Link
                  to="/pricing"
                  className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Full plan comparison
                </Link>
              </div>
            </div>

            {/* Affiliate Program Summary */}
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                Affiliate Programme
              </span>
              <h3 className="mt-2 text-2xl font-extrabold text-slate-900">
                Earn Rs 500 + 5% recurring monthly
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Refer sellers to Loomaze and earn Rs 500 for every approved store plus 5% of their monthly subscription for as long as they stay subscribed.
              </p>
              <Link
                to="/affiliate"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Try Earnings Calculator <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ Section */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-slate-900">Frequently asked questions</h2>
            <p className="mt-2 text-sm text-slate-600">
              Everything you need to know before launching your store.
            </p>
          </div>
          <div className="mt-8">
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* 9. Final CTA */}
      <section className="bg-[#0F172A] py-16 text-center text-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Start selling with Loomaze</h2>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Launch your Pakistani storefront today with a 3-day free trial and zero card required.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Link
              to="/auth/seller/signup"
              className="rounded-xl bg-[#EA580C] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#C2410C]"
            >
              Get Started Free
            </Link>
            <Link
              to="/pricing"
              className="rounded-xl border border-slate-700 px-6 py-3.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      <ThemePreviewModal theme={previewTheme} onClose={() => setPreviewTheme(null)} />
    </div>
  )
}
