import { Link } from 'react-router-dom'
import { Mail, Phone, MessageCircle } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EA580C] text-white font-extrabold text-lg">
                L
              </span>
              <span className="text-xl font-extrabold text-white">Loomaze</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Online stores for sellers in Pakistan — built-in Cash on Delivery, WhatsApp automation, and zero sales commission.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Product</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link to="/themes" className="hover:text-white transition-colors">Themes</Link></li>
              <li><a href="/#features" className="hover:text-white transition-colors">Features</a></li>
              <li><Link to="/join-as-seller" className="hover:text-white transition-colors">Join as Seller</Link></li>
              <li><Link to="/brands" className="hover:text-white transition-colors">Stores on Loomaze</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Resources</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/Help-Center" className="hover:text-white transition-colors">Help Center</Link></li>
              <li><Link to="/blogs" className="hover:text-white transition-colors">Blogs</Link></li>
              <li><Link to="/affiliate" className="hover:text-white transition-colors">Affiliate</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/about-us" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact-us" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="mailto:support@loomaze.com"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#EA580C]" />
                  support@loomaze.com
                </a>
              </li>
              <li>
                <a
                  href="tel:03289185425"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#EA580C]" />
                  0328-9185425
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/923289185425"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  WhatsApp Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 md:flex-row md:items-center">
          <p>© 2026 Loomaze. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/cancellation-and-refund-policy" className="hover:text-white transition-colors">
              Cancellation &amp; Refund Policy
            </Link>
            <Link to="/ownership-statement" className="hover:text-white transition-colors">
              Ownership Statement
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
