export const POPULAR_TOPICS = [
  'Connect WhatsApp',
  'Cash on Delivery setup',
  'PostEx & Leopards',
  'Custom domain',
  'Import products via CSV',
  'Online bookings',
  'JazzCash & Bank Transfer',
]

export const HELP_CATEGORIES = [
  {
    id: 'getting-started',
    title: 'Getting started',
    articles: [
      {
        id: 'create-store',
        title: 'Create your Loomaze store in 5 minutes',
        readTime: '3 min read',
        summary: 'Set up your seller account, pick your 3-day free trial, and publish your first product.',
        steps: [
          'Sign up at /auth/seller/signup with your name, email, phone/WhatsApp number, and brand name.',
          'Verify your email using the 6-digit verification code sent to your inbox.',
          'Choose Quick "Sell Fast" mode (Basic) or pick one of 17 branded themes (Grow).',
          'Add your first product with PKR pricing, images, and stock count, then share your store link.',
        ],
      },
      {
        id: 'custom-domain',
        title: 'Connect a custom .com or .pk domain',
        readTime: '4 min read',
        summary: 'Point your personal domain to Loomaze on the Grow or Advanced plan.',
        steps: [
          'Open Seller Center → Storefront → Domains and enter your domain (e.g., yourbrand.pk).',
          'Add the provided A record and CNAME record inside your domain registrar DNS panel.',
          'Click Verify DNS. SSL certificates are provisioned automatically within minutes.',
        ],
      },
    ],
  },
  {
    id: 'products',
    title: 'Products',
    articles: [
      {
        id: 'variants-stock',
        title: 'Add variants, size charts & stock filters',
        readTime: '3 min read',
        summary: 'Manage Draft/Active/Inactive statuses, sizes, colors, and low-stock alerts.',
        steps: [
          'Go to Products → Add Product and toggle "Has variants" for Size, Color, or Fabric.',
          'Attach a reusable Size Chart table so shoppers see exact measurements on product pages.',
          'Use the Low Stock & Out-of-Stock filter tabs in Seller Center to restock quickly.',
        ],
      },
      {
        id: 'csv-import',
        title: 'Bulk edit & CSV import/export',
        readTime: '4 min read',
        summary: 'Upload hundreds of SKUs at once or update prices in bulk.',
        steps: [
          'Download the Loomaze sample CSV template from Products → Import.',
          'Fill in title, slug, PKR price, compare-at price, stock, and image URLs.',
          'Upload the CSV and review the validation preview before importing.',
        ],
      },
    ],
  },
  {
    id: 'orders',
    title: 'Orders',
    articles: [
      {
        id: 'order-workflow',
        title: 'Confirm, pack, ship & deliver orders',
        readTime: '3 min read',
        summary: 'Handle COD and prepaid orders side by side with automated email updates.',
        steps: [
          'New orders appear in Orders → Pending with payment method (COD, Bank Transfer, or JazzCash).',
          'Mark confirmed orders as Packed, then book a parcel directly with PostEx or Leopards.',
          'Tracking numbers sync automatically and customers receive email/WhatsApp status updates.',
        ],
      },
      {
        id: 'couriers',
        title: 'PostEx & Leopards courier integration',
        readTime: '4 min read',
        summary: 'Connect your courier merchant API keys for one-click airway bills.',
        steps: [
          'Navigate to Settings → Couriers and choose PostEx or Leopards.',
          'Paste your Merchant API token and default pickup city/address.',
          'Generate shipping labels and track COD remittance status right inside Orders.',
        ],
      },
    ],
  },
  {
    id: 'bookings',
    title: 'Bookings',
    articles: [
      {
        id: 'appointment-setup',
        title: 'Set up services, staff & conflict-free slots',
        readTime: '4 min read',
        summary: 'Accept online appointments for clinics, salons, and studios on the Grow plan.',
        steps: [
          'Enable Bookings in Seller Center and add services with duration and PKR fee.',
          'Add doctors, stylists, or consultants and set their weekly working hours.',
          'Loomaze automatically prevents double-bookings and sends WhatsApp/email reminders.',
        ],
      },
    ],
  },
  {
    id: 'customers-payments',
    title: 'Customers & payments',
    articles: [
      {
        id: 'cod-jazzcash',
        title: 'Configure COD, Bank Transfer & JazzCash',
        readTime: '3 min read',
        summary: 'Receive 100% of your sales directly with zero platform commission.',
        steps: [
          'Go to Settings → Payments to toggle Cash on Delivery, Manual Bank Transfer, or JazzCash.',
          'Add delivery charges by city, weight, or flat rate (plus free-shipping thresholds).',
          'Use Risky COD flags to spot repeat unconfirmed numbers before dispatching.',
        ],
      },
    ],
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp',
    articles: [
      {
        id: 'whatsapp-qr',
        title: 'Connect your WhatsApp via QR & automate COD',
        readTime: '3 min read',
        summary: 'Send automated YES/NO order confirmations and shipping updates from your own number.',
        steps: [
          'Open Seller Center → WhatsApp and scan the QR code using WhatsApp Linked Devices.',
          'Enable the Order Confirmation template so buyers reply YES or NO automatically.',
          'Configure quiet hours and add a floating WhatsApp chat widget to your storefront.',
        ],
      },
    ],
  },
  {
    id: 'storefront',
    title: 'Storefront',
    articles: [
      {
        id: 'customize-theme',
        title: 'Customize themes, headers, menus & SEO',
        readTime: '3 min read',
        summary: 'Tailor your brand logo, homepage sections, footer links, and tracking pixels.',
        steps: [
          'Open Storefront → Themes to preview and activate any of the 17 themes.',
          'Edit your announcement bar, navigation menus, and homepage sections without code.',
          'Add Meta Pixel, Conversions API (CAPI), TikTok Pixel, and Google Analytics under Marketing.',
        ],
      },
    ],
  },
]
