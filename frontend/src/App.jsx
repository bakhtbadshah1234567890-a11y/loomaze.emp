import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation, Outlet } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import PricingPage from './pages/PricingPage'
import ThemesPage from './pages/ThemesPage'
import BrandsDirectoryPage from './pages/BrandsDirectoryPage'
import BrandProfilePage from './pages/BrandProfilePage'
import StorefrontPage from './pages/StorefrontPage'
import ProductDetailPage from './pages/ProductDetailPage'
import HelpCenterPage from './pages/HelpCenterPage'
import AffiliatePage from './pages/AffiliatePage'
import JoinSellerPage from './pages/JoinSellerPage'
import AboutPage from './pages/AboutPage'
import BlogsPage from './pages/BlogsPage'
import ContactPage from './pages/ContactPage'
import LegalPage from './pages/LegalPage'
import { SellerLoginPage, SellerSignupPage, UserLoginPage } from './pages/AuthPages'
import NotFoundPage from './pages/NotFoundPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function PlatformLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Live Merchant Storefronts (independent layout) */}
        <Route path="/brand/:slug" element={<StorefrontPage />} />
        <Route path="/brand/:slug/product/:productSlug" element={<ProductDetailPage />} />

        {/* Platform Pages */}
        <Route element={<PlatformLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/themes" element={<ThemesPage />} />
          <Route path="/brands" element={<BrandsDirectoryPage />} />
          <Route path="/brands/:slug" element={<BrandProfilePage />} />
          <Route path="/Help-Center" element={<HelpCenterPage />} />
          <Route path="/help-center" element={<HelpCenterPage />} />
          <Route path="/affiliate" element={<AffiliatePage />} />
          <Route path="/join-as-seller" element={<JoinSellerPage />} />
          <Route path="/about-us" element={<AboutPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/contact-us" element={<ContactPage />} />

          {/* Legal */}
          <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
          <Route path="/terms-and-conditions" element={<LegalPage type="terms" />} />
          <Route path="/cancellation-and-refund-policy" element={<LegalPage type="refund" />} />
          <Route path="/ownership-statement" element={<LegalPage type="ownership" />} />

          {/* Auth */}
          <Route path="/auth/seller/login" element={<SellerLoginPage />} />
          <Route path="/auth/seller/signup" element={<SellerSignupPage />} />
          <Route path="/auth/user/login" element={<UserLoginPage />} />
          <Route path="/auth/user/signup" element={<AffiliatePage />} />

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
