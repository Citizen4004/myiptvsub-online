"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { waFreeTrialUrl } from "@/lib/site";

const SETUP_LINKS = [
  { href: "/setup-guide", label: "All setup guides" },
  { href: "/setup-guide/iptv-firestick", label: "Firestick & Fire TV" },
  { href: "/setup-guide/iptv-smart-tv", label: "Samsung & LG Smart TV" },
  { href: "/setup-guide/iptv-apple-tv", label: "Apple TV" },
  { href: "/setup-guide/iptv-android", label: "Android TV & phones" },
  { href: "/setup-guide/iptv-iphone-ipad", label: "iPhone & iPad" },
  { href: "/setup-guide/iptv-windows-mac", label: "Windows & Mac" },
  { href: "/setup-guide/iptv-mag-box", label: "MAG & IPTV box" },
];

export function BrandMark() {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 focus-visible:rounded-lg">
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="hdrGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b5bf0" />
            <stop offset="100%" stopColor="#1d39b5" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="36" height="36" rx="11" fill="url(#hdrGrad)" />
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
      <span className="font-display text-lg font-extrabold tracking-tight text-[var(--color-fg)]">
        My <span className="text-[var(--color-blue)]">IPTV Sub</span>
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [guidesOpen, setGuidesOpen] = useState(false);

  const navLinkClass = (href: string) =>
    `text-sm font-medium transition-colors ${
      pathname === href || (href !== "/" && pathname?.startsWith(href))
        ? "text-[var(--color-blue)] font-semibold"
        : "text-[var(--color-fg)] hover:text-[var(--color-blue)]"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-edge)] bg-white/95 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <BrandMark />

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          <Link href="/" className={navLinkClass("/")}>
            Home
          </Link>
          <Link href="/pricing" className={navLinkClass("/pricing")}>
            Pricing
          </Link>
          <Link href="/4k-iptv" className={navLinkClass("/4k-iptv")}>
            4K IPTV
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setGuidesOpen(true)}
            onMouseLeave={() => setGuidesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setGuidesOpen((v) => !v)}
              aria-expanded={guidesOpen}
              className={`inline-flex items-center gap-1 py-2 ${navLinkClass("/setup-guide")}`}
            >
              Setup Guides
              <ChevronDown className={`h-4 w-4 transition-transform ${guidesOpen ? "rotate-180" : ""}`} />
            </button>
            {guidesOpen && (
              <div className="absolute left-0 top-full w-60 rounded-2xl border border-[var(--color-edge)] bg-white p-2 shadow-xl">
                {SETUP_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setGuidesOpen(false)}
                    className="block rounded-xl px-3.5 py-2 text-sm font-medium text-[var(--color-fg)] transition-colors hover:bg-[var(--color-blue-soft)] hover:text-[var(--color-blue)]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/channels" className={navLinkClass("/channels")}>
            Channels
          </Link>
          <Link href="/faq" className={navLinkClass("/faq")}>
            FAQ
          </Link>
          <Link href="/contact" className={navLinkClass("/contact")}>
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={waFreeTrialUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-[var(--color-coral-ink)] px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#a6242a]"
          >
            Free Trial
          </a>
          <Link
            href="/pricing"
            className="hidden rounded-xl bg-[var(--color-blue)] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--color-blue-ink)] sm:inline-flex"
          >
            Subscribe Now
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-edge)] text-[var(--color-fg)] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--color-edge)] bg-white px-4 py-4 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            <Link href="/" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-[var(--color-surface-2)]">
              Home
            </Link>
            <Link href="/pricing" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-[var(--color-surface-2)]">
              Pricing
            </Link>
            <Link href="/4k-iptv" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-[var(--color-surface-2)]">
              4K IPTV
            </Link>
            <Link href="/channels" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-[var(--color-surface-2)]">
              Channels
            </Link>
            <Link href="/compare/iptv-vs-online-tv" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-[var(--color-surface-2)]">
              IPTV vs Online TV
            </Link>
            <Link href="/faq" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-[var(--color-surface-2)]">
              FAQ
            </Link>
            <Link href="/blog" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-[var(--color-surface-2)]">
              Blog &amp; Reviews
            </Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-[var(--color-surface-2)]">
              Contact
            </Link>
            <div className="mt-2 border-t border-[var(--color-edge)] pt-2">
              <p className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--color-muted)]">
                Setup Guides
              </p>
              <div className="grid grid-cols-2 gap-1">
                {SETUP_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-1.5 text-xs font-medium text-[var(--color-fg)] hover:bg-[var(--color-surface-2)]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
