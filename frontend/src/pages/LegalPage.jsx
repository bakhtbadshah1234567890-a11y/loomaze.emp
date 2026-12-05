const LEGAL_DOCS = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Updated 2026',
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'Loomaze collects account registration details (name, email, phone/WhatsApp, brand name, business address), subscription billing metadata, and platform usage telemetry.',
      },
      {
        heading: '2. Customer Payment Data',
        body: 'Loomaze does not store customer credit/debit card details or process merchant product-order funds. Subscription payments are handled via Safepay or verified Manual Billing.',
      },
      {
        heading: '3. Data Usage & Security',
        body: 'We use your data solely to operate your Seller Center, storefront, email verification, and support channels.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'Updated 2026',
    sections: [
      {
        heading: '1. Platform Nature',
        body: 'Loomaze is a Software-as-a-Service (SaaS) storefront platform, not a marketplace. Each merchant operates independently and is responsible for product quality, fulfillment, and local compliance.',
      },
      {
        heading: '2. Subscriptions & Trials',
        body: 'New sellers receive a 3-day free trial. Continued access requires an active Basic, Grow, or Advanced subscription billed in PKR.',
      },
      {
        heading: '3. Prohibited Activities',
        body: 'Merchants may not sell illegal, counterfeit, or restricted items under Pakistani law, nor abuse platform APIs or WhatsApp automation.',
      },
    ],
  },
  refund: {
    title: 'Cancellation & Refund Policy',
    updated: 'Updated 2026',
    sections: [
      {
        heading: '1. 3-Day Free Trial & Billing Methods',
        body: 'Every seller starts with a 3-day free trial. Plans can be paid via Automated Billing (Safepay) or Manual Billing (bank/wallet transfer with screenshot proof).',
      },
      {
        heading: '2. Cancellation & Refund Exceptions',
        body: 'You may cancel anytime before your next billing cycle. Subscription fees are generally non-refundable, with a 7-day exception window for duplicate charges, system billing errors, or verified platform outages.',
      },
      {
        heading: '3. Governing Law',
        body: 'This policy is governed by the laws of Pakistan.',
      },
    ],
  },
  ownership: {
    title: 'Ownership Statement',
    updated: 'Updated 2026',
    sections: [
      {
        heading: '1. Platform Intellectual Property',
        body: 'Loomaze owns all platform software, storefront themes, dashboards, and brand trademarks.',
      },
      {
        heading: '2. Merchant Store & Data Ownership',
        body: 'Merchants retain 100% ownership of their stores, product catalogs, brand assets, and customer lists. Loomaze only collects subscription fees and takes 0% commission on merchant sales.',
      },
    ],
  },
}

export default function LegalPage({ type }) {
  const doc = LEGAL_DOCS[type] || LEGAL_DOCS.privacy

  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
          Legal • {doc.updated}
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">{doc.title}</h1>
        <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-8">
          {doc.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-lg font-bold text-slate-900">{s.heading}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
