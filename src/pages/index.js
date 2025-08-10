// billory-landing-page.tsx
// A single-file Next.js 13+ App Router landing page component with TailwindCSS classes
// Drop this into app/page.tsx (or adapt to pages/index.tsx for Pages Router).

import React from "react";

export const metadata = {
  title: "Billory — Simple Invoicing & Inventory for Bundled Products",
  description:
    "Billory makes invoicing and inventory management simple — especially for businesses selling bundled products. Fast invoices, smart bundle handling, real-time stock.",
  openGraph: {
    title: "Billory — Simple Invoicing & Inventory for Bundled Products",
    description:
      "Billory makes invoicing and inventory management simple — especially for businesses selling bundled products.",
    url: "https://yourdomain.com/",
    siteName: "Billory",
    images: [
      {
        url: "https://yourdomain.com/og-image.png",
        alt: "Billory — Invoicing & Inventory",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Billory — Simple Invoicing & Inventory for Bundled Products",
    description:
      "Billory makes invoicing & inventory management simple — especially for bundled products.",
    images: ["https://yourdomain.com/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Billory",
  url: "https://yourdomain.com/",
  description:
    "Billory — Simple invoicing & inventory management focused on bundled products and fast billing.",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: "0.00",
    priceCurrency: "USD",
  },
};

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 antialiased">
      {/* JSON-LD for SEO */}
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3">
          {/* Placeholder logo - replace with your SVG or Image component */}
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden
          >
            <rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" />
            <path d="M8 12h8" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M8 15h8" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
          </svg>
          <span className="text-lg font-semibold">Billory</span>
        </a>

        <nav className="flex items-center gap-4">
          <a href="/pricing" className="text-sm font-medium hover:underline">
            Pricing
          </a>
          <a href="/docs" className="text-sm font-medium text-gray-600 hover:underline">
            Docs
          </a>
          <div className="hidden sm:flex items-center gap-2">
            <a
              href="/auth/login"
              className="px-4 py-2 rounded-md text-sm font-medium border border-gray-200 hover:bg-gray-100"
            >
              Log in
            </a>
            <a
              href="/auth/signup"
              className="px-4 py-2 rounded-md text-sm font-semibold bg-blue-600 text-white shadow hover:brightness-105"
            >
              Sign up
            </a>
          </div>
          {/* mobile menu button could go here */}
        </nav>
      </header>

      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
              Simple invoices. Clear inventory. Bundles handled.
            </h1>
            <p className="mt-6 text-lg text-gray-600 max-w-xl">
              Billory helps small businesses create invoices, track stock, and manage bundled
              products without the headache. Generate invoices in seconds and keep bundles in sync
              with real-time inventory.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/auth/signup"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-blue-600 text-white font-semibold shadow hover:brightness-105"
              >
                Start free trial
                <span className="ml-1 text-sm opacity-80">— no card required</span>
              </a>

              <a href="/docs#getting-started" className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-gray-200">
                Learn how it works
              </a>
            </div>

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700">
              <li className="flex items-start gap-3">
                <strong className="text-blue-600">✓</strong>
                One-click invoice generation
              </li>
              <li className="flex items-start gap-3">
                <strong className="text-blue-600">✓</strong>
                Automatic bundle stock adjustments
              </li>
              <li className="flex items-start gap-3">
                <strong className="text-blue-600">✓</strong>
                CSV import/export & integrations
              </li>
              <li className="flex items-start gap-3">
                <strong className="text-blue-600">✓</strong>
                Tax-ready & printable invoices
              </li>
            </ul>
          </div>

          <div className="rounded-2xl bg-gray-50 p-6 shadow-sm border border-gray-100">
            <div className="text-sm font-medium text-gray-500">Live demo</div>
            <div className="mt-4 bg-white rounded-lg border border-gray-200 p-4">
              {/* Small mock invoice card */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold">Invoice #1001</div>
                  <div className="text-xs text-gray-500">Due: 2025-08-30</div>
                </div>
                <div className="text-lg font-bold">$1,240.00</div>
              </div>

              <div className="mt-4">
                <table className="w-full text-sm">
                  <thead className="text-left text-xs text-gray-400">
                    <tr>
                      <th>Item</th>
                      <th>Qty</th>
                      <th className="text-right">Price</th>
                    </tr>
                  </thead>
                  <tbody className="mt-2">
                    <tr>
                      <td>Bundle: Starter Kit</td>
                      <td>2</td>
                      <td className="text-right">$600.00</td>
                    </tr>
                    <tr>
                      <td>Single: USB-C Cable</td>
                      <td>4</td>
                      <td className="text-right">$40.00</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
                <div>Paid via:</div>
                <div>—</div>
              </div>

              <div className="mt-4 flex gap-2">
                <a href="/auth/signup" className="flex-1 text-center py-2 rounded-md border border-gray-200">
                  Try it
                </a>
                <a href="/pricing" className="flex-1 text-center py-2 rounded-md bg-blue-600 text-white font-semibold">
                  Subscribe
                </a>
              </div>
            </div>

            <div className="mt-4 text-xs text-gray-500">
              This demo shows how Billory treats bundles as composed SKUs and updates stock when
              invoices are created.
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-semibold">Features that make billing painless</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="rounded-xl p-6 bg-white border border-gray-100 shadow-sm">
            <h3 className="font-semibold text-lg">Smart Bundled Products</h3>
            <p className="mt-2 text-sm text-gray-600">
              Define bundles as composed products. Billory automatically deducts component stock when
              a bundle sells, and rebuilds inventory when returns happen.
            </p>
          </article>

          <article className="rounded-xl p-6 bg-white border border-gray-100 shadow-sm">
            <h3 className="font-semibold text-lg">Fast Invoicing</h3>
            <p className="mt-2 text-sm text-gray-600">
              Create professional invoices in seconds, email customers, and track payment status — all
              from a single, fast UI.
            </p>
          </article>

          <article className="rounded-xl p-6 bg-white border border-gray-100 shadow-sm">
            <h3 className="font-semibold text-lg">Integrations & Exports</h3>
            <p className="mt-2 text-sm text-gray-600">
              CSV import/export, webhook support, and integrations with common accounting tools make
              onboarding and bookkeeping easy.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-gradient-to-b from-white to-gray-50 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-semibold text-center">Simple pricing, scale as you grow</h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 text-center shadow-sm">
              <div className="text-sm font-semibold">Starter</div>
              <div className="mt-4 text-3xl font-extrabold">Free</div>
              <div className="mt-2 text-sm text-gray-600">Great for solo sellers — invoices & basic inventory</div>
              <ul className="mt-4 text-sm text-gray-700 space-y-2">
                <li>Up to 100 invoices / month</li>
                <li>Basic bundle support</li>
                <li>Email support</li>
              </ul>
              <a href="/auth/signup" className="mt-6 inline-block px-6 py-3 rounded-md bg-blue-600 text-white font-semibold">
                Start free
              </a>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 text-center shadow-lg transform scale-100 md:scale-105">
              <div className="text-sm font-semibold">Pro</div>
              <div className="mt-4 text-3xl font-extrabold">$19 / mo</div>
              <div className="mt-2 text-sm text-gray-600">For growing stores — advanced bundle rules & reports</div>
              <ul className="mt-4 text-sm text-gray-700 space-y-2">
                <li>Unlimited invoices</li>
                <li>Advanced bundle composition</li>
                <li>Priority email support</li>
              </ul>
              <a href="/pricing" className="mt-6 inline-block px-6 py-3 rounded-md border border-blue-600 font-semibold">
                Subscribe
              </a>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 text-center shadow-sm">
              <div className="text-sm font-semibold">Enterprise</div>
              <div className="mt-4 text-3xl font-extrabold">Custom</div>
              <div className="mt-2 text-sm text-gray-600">Custom SLAs, on-prem options, and dedicated onboarding</div>
              <ul className="mt-4 text-sm text-gray-700 space-y-2">
                <li>SAML SSO</li>
                <li>Dedicated account manager</li>
                <li>Priority phone support</li>
              </ul>
              <a href="/contact" className="mt-6 inline-block px-6 py-3 rounded-md border border-gray-200">
                Contact sales
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-100 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" />
              <path d="M8 12h8" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <div>
              <div className="font-semibold">Billory</div>
              <div className="text-sm text-gray-500">Simple invoicing & inventory</div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <a href="/privacy" className="text-sm text-gray-600 hover:underline">
              Privacy
            </a>
            <a href="/terms" className="text-sm text-gray-600 hover:underline">
              Terms
            </a>
            <a href="/contact" className="text-sm text-gray-600 hover:underline">
              Contact
            </a>
          </div>
        </div>
      </footer>

      {/* Small accessibility skip link */}
      <a href="#main" className="sr-only">
        Skip to main content
      </a>
    </main>
  );
}

/*
  Usage notes / SEO checklist baked into this template:
  - TailwindCSS recommended (classes used throughout). Install and configure Tailwind in your Next.js project.
  - Replace `yourdomain.com` in metadata and JSON-LD with your real domain and OG image paths.
  - Add canonical link in app/head or _document if needed.
  - Serve a high-quality OG image (1200x630) for rich sharing.
  - Hook up server-side rendering or Edge functions for dynamic meta tags if you need per-page SEO.
  - Consider generating sitemap.xml and robots.txt for indexing.
  - Implement structured data for Product/Offer pages and dynamic invoices if those pages are public.

  Quick deploy: put this file at `app/page.tsx` (Next.js 13 App Router). For Pages Router, adapt to `pages/index.tsx` and use next/head.
*/
