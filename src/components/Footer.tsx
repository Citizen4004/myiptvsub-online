import Link from "next/link";
import { MessageCircle, ShieldCheck } from "lucide-react";
import {
  BRAND_NAME,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  waFreeTrialUrl,
  waInquiryUrl,
} from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-[var(--color-navy)] text-[var(--color-on-navy)]">
      <div className="wrap py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                <defs>
                  <linearGradient id="ftrGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#3b5bf0" />
                    <stop offset="100%" stopColor="#1d39b5" />
                  </linearGradient>
                </defs>
                <rect x="2" y="2" width="36" height="36" rx="11" fill="url(#ftrGrad)" />
                <path
                  d="M15 13.5c0-.9 1-1.45 1.8-.95l9.5 6.05c.72.46.72 1.44 0 1.9l-9.5 6.05c-.8.5-1.8-.05-1.8-.95v-12.1z"
                  fill="#ffffff"
                />
                <path
                  d="M27.5 11.5a7.5 7.5 0 0 1 3 6"
                  fill="none"
                  stroke="#ff8a8e"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </svg>
              <span className="font-display text-lg font-extrabold tracking-tight text-white">
                My <span className="text-[var(--color-sky)]">IPTV Sub</span>
              </span>
            </Link>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--color-on-navy-muted)]">
              Reliable IPTV service built for US households. Enjoy up to +33K worldwide channels,
              +120K movies &amp; series, 4K sports, and 24/7 WhatsApp onboarding with zero auto-renewal.
            </p>

            <div className="mt-5 space-y-2 text-sm">
              <div>
                <a
                  href={waInquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-[var(--color-sky)]"
                >
                  <MessageCircle className="h-4 w-4 text-[var(--color-wa)]" aria-hidden="true" />
                  WhatsApp Support: {CONTACT_PHONE}
                </a>
              </div>
              <p className="text-[var(--color-on-navy-muted)]">
                Support Desk: <span className="font-medium text-white">{CONTACT_EMAIL}</span>
              </p>
              <p className="text-xs text-[var(--color-on-navy-muted)]">
                WhatsApp is our sole active ordering and support channel for rapid activation.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {["SSL encrypted", "No auto-renewal", "Prices in USD", "24/7 WhatsApp help"].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-[var(--color-on-navy)]"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[var(--color-sky)]" aria-hidden="true" />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Service Column */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Service
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--color-on-navy-muted)]">
              <li><Link href="/" className="hover:text-white">IPTV Service</Link></li>
              <li><Link href="/pricing" className="hover:text-white">Plans &amp; pricing</Link></li>
              <li><Link href="/free-trial" className="hover:text-white">Free 24-hour trial</Link></li>
              <li><Link href="/4k-iptv" className="hover:text-white">IPTV 4K streaming</Link></li>
              <li><Link href="/channels" className="hover:text-white">IPTV channel list</Link></li>
              <li><Link href="/compare/iptv-vs-online-tv" className="hover:text-white">IPTV vs online TV</Link></li>
              <li><Link href="/blog" className="hover:text-white">Blog &amp; reviews</Link></li>
            </ul>
          </div>

          {/* Setup Guides Column */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Setup guides
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--color-on-navy-muted)]">
              <li><Link href="/setup-guide" className="hover:text-white">All setup guides</Link></li>
              <li><Link href="/setup-guide/iptv-firestick" className="hover:text-white">Firestick &amp; Fire TV</Link></li>
              <li><Link href="/setup-guide/iptv-smart-tv" className="hover:text-white">Samsung &amp; LG Smart TV</Link></li>
              <li><Link href="/setup-guide/iptv-apple-tv" className="hover:text-white">Apple TV</Link></li>
              <li><Link href="/setup-guide/iptv-android" className="hover:text-white">Android TV &amp; phones</Link></li>
              <li><Link href="/setup-guide/iptv-iphone-ipad" className="hover:text-white">iPhone &amp; iPad</Link></li>
              <li><Link href="/setup-guide/iptv-windows-mac" className="hover:text-white">Windows &amp; Mac</Link></li>
              <li><Link href="/setup-guide/iptv-mag-box" className="hover:text-white">MAG &amp; IPTV box</Link></li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--color-on-navy-muted)]">
              <li><Link href="/about" className="hover:text-white">About us</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
              <li><Link href="/faq" className="hover:text-white">FAQ</Link></li>
              <li><Link href="/search" className="hover:text-white">Search guides</Link></li>
              <li><Link href="/refund-policy" className="hover:text-white">Refund policy</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms of service</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link></li>
              <li><Link href="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[var(--color-on-navy-muted)] sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {BRAND_NAME}. All rights reserved. Serving United States households.
          </p>
          <a
            href={waFreeTrialUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-white underline decoration-[var(--color-coral)] underline-offset-4 hover:text-[var(--color-sky)]"
          >
            Start your free 24-hour trial on WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
