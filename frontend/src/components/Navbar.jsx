import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'About', to: '/about-us' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Themes', to: '/themes' },
  { label: 'Blogs', to: '/blogs' },
  { label: 'Contact', to: '/contact-us' },
  { label: 'Affiliate', to: '/affiliate' },
  { label: 'Seller Account', to: '/join-as-seller' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 group" onClick={() => setMobileOpen(false)}>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EA580C] text-white font-extrabold text-lg shadow-sm group-hover:bg-[#C2410C] transition-colors">
            L
          </span>
          <span className="text-xl font-extrabold tracking-tight text-[#EA580C]">
            Loomaze
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? 'text-[#EA580C]' : 'text-slate-600 hover:text-slate-900'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Auth CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/auth/seller/login"
            className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
          >
            Login
          </Link>
          <Link
            to="/auth/seller/signup"
            className="rounded-lg bg-[#EA580C] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#C2410C] transition-colors"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-orange-50 text-[#EA580C]'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4">
            <Link
              to="/auth/seller/login"
              onClick={() => setMobileOpen(false)}
              className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-center text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Login
            </Link>
            <Link
              to="/auth/seller/signup"
              onClick={() => setMobileOpen(false)}
              className="w-full rounded-lg bg-[#EA580C] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#C2410C]"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
