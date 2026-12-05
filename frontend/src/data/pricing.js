export const PRICING_PLANS = [
  {
    id: 'basic',
    name: 'Basic',
    price: 'Rs 1,499',
    period: '/month',
    badge: null,
    description: 'Everything you need to launch a fast Cash on Delivery store in Pakistan.',
    ctaLabel: 'Start 3-day free trial',
    ctaTo: '/auth/seller/signup?plan=basic',
    features: [
      'Unlimited products & variants',
      'Cash on Delivery (COD) built in',
      'Quick "Sell Fast" store setup',
      'loomaze.com/brand/... store address',
      '5 Starter storefront themes',
      'Basic SEO settings',
      'Support response within a few hours',
    ],
  },
  {
    id: 'grow',
    name: 'Grow',
    price: 'Rs 2,899',
    period: '/month',
    badge: 'Most popular',
    description: 'For growing brands ready for a custom domain, bookings, and ad tracking.',
    ctaLabel: 'Start 3-day free trial',
    ctaTo: '/auth/seller/signup?plan=grow',
    popular: true,
    features: [
      'Everything in Basic',
      'Custom personal domain (.com / .pk)',
      'Full brand-style storefront',
      'All 17 themes (incl. Clinics & Services)',
      'Online appointments & staff bookings',
      'Advanced SEO & sitemaps',
      'Meta Pixel & CAPI, TikTok & Google tags',
      '24-hour priority support',
    ],
  },
  {
    id: 'advanced',
    name: 'Advanced',
    price: 'Custom',
    period: '',
    badge: null,
    description: 'Tailored design, custom workflows, and dedicated support for high-volume brands.',
    ctaLabel: 'Contact Sales',
    ctaTo: '/contact-us',
    features: [
      'Everything in Grow',
      'Custom storefront design & layout',
      'Advanced workflow customization',
      'Dedicated onboarding & account manager',
      'Priority engineering support',
    ],
  },
]

export const COMPARISON_ROWS = [
  { feature: 'Unlimited products', basic: 'Yes', grow: 'Yes', advanced: 'Yes' },
  { feature: 'Sales commission', basic: '0%', grow: '0%', advanced: '0%' },
  { feature: 'Cash on Delivery (COD)', basic: 'Included', grow: 'Included', advanced: 'Included' },
  { feature: 'Bank Transfer & JazzCash', basic: 'Included', grow: 'Included', advanced: 'Included' },
  { feature: 'WhatsApp order automation', basic: 'Included', grow: 'Included', advanced: 'Included' },
  { feature: 'Storefront themes', basic: '5 Starter', grow: 'All 17 themes', advanced: 'Custom + All 17' },
  { feature: 'Custom domain', basic: '—', grow: 'Included', advanced: 'Included' },
  { feature: 'Online appointment bookings', basic: '—', grow: 'Included', advanced: 'Included' },
  { feature: 'Meta Pixel, CAPI, TikTok & Google', basic: '—', grow: 'Included', advanced: 'Included' },
  { feature: 'Courier integration (PostEx / Leopards)', basic: 'Included', grow: 'Included', advanced: 'Included' },
  { feature: 'Support SLA', basic: 'Few hours', grow: '24-hour priority', advanced: 'Dedicated' },
]

export const PRICING_FAQS = [
  {
    q: 'How does the 3-day free trial work?',
    a: 'You get full access to Grow plan features for 3 days with no credit or debit card required. When your trial ends, pick Basic or Grow to keep your store live.',
  },
  {
    q: 'How do I pay for my Loomaze plan in Pakistan?',
    a: 'You can pay monthly in PKR online via Safepay (cards & local wallets) or via Manual Billing by transferring to our bank/wallet account and uploading the payment screenshot.',
  },
  {
    q: 'Does Loomaze charge any commission on my sales?',
    a: 'Never. You keep 100% of your revenue. COD cash goes straight from your courier to you, and JazzCash or bank transfers go directly to your account.',
  },
  {
    q: 'Can I upgrade from Basic to Grow later?',
    a: 'Yes, you can upgrade or downgrade anytime from your Seller Center without losing any products, orders, or customer data.',
  },
  {
    q: 'Can I connect my own .com or .pk domain?',
    a: 'Custom personal domains are included on the Grow and Advanced plans. Basic stores run on a clean loomaze.com/brand/your-store address.',
  },
  {
    q: 'What if I run a clinic, salon, or coaching service?',
    a: 'Choose the Grow plan to unlock our Bookings module and clinic themes (like Dentaire), allowing clients to book conflict-free slots with specific staff members.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes, there are no long-term lock-ins. You can cancel your subscription from your billing settings before the next renewal date.',
  },
]
