"use client";

import { useState } from "react";
import { Check, MessageCircle, ShieldCheck, Tv, Zap } from "lucide-react";
import {
  DEVICE_COUNTS,
  DURATION_OPTIONS,
  PLANS,
  monthlyRate,
  savingsPercent,
} from "@/lib/pricing";
import { waFreeTrialUrl, waSubscribeUrl, type PlanTier } from "@/lib/site";

export function PricingSection({
  heading = "IPTV Plans & Multi-Device Pricing (Standard & Premium)",
  subtitle = "Compare Standard and Premium plans in one place. Switch tiers and choose 1 to 5 simultaneous devices below to view transparent USD pricing with instant WhatsApp ordering and zero auto-renewal.",
}: {
  heading?: string;
  subtitle?: string;
}) {
  const [activePlan, setActivePlan] = useState<PlanTier>("Standard");
  const [activeDevices, setActiveDevices] = useState<number>(1);

  const plan = PLANS[activePlan];
  const oneMonthForDevicePrice = plan.prices[activeDevices]["1m"];
  const devLabel = activeDevices === 1 ? "1 Device" : `${activeDevices} Devices`;

  return (
    <section id="pricing" className="py-16 lg:py-20">
      <div className="wrap">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-[var(--color-blue-soft)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--color-blue)]">
            <span className="h-2 w-2 rounded-full bg-[var(--color-coral)]" aria-hidden="true" />
            USD Pricing &bull; 1 to 5 Devices &bull; No Auto-Renewal
          </p>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[var(--color-fg)] sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)]">
            {subtitle}
          </p>

          {/* Plan Tier Switcher (Standard / Premium) */}
          <div className="mt-8 flex flex-col items-center gap-4">
            <div
              className="inline-flex rounded-2xl border border-[var(--color-edge)] bg-white p-1.5 shadow-sm"
              role="tablist"
              aria-label="Select IPTV plan tier"
            >
              {(["Standard", "Premium"] as const).map((tier) => {
                const selected = activePlan === tier;
                return (
                  <button
                    key={tier}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActivePlan(tier)}
                    className={`rounded-xl px-6 py-2.5 text-sm font-bold transition-all ${
                      selected
                        ? "bg-[var(--color-blue)] text-white shadow-sm"
                        : "text-[var(--color-fg)] hover:bg-[var(--color-surface-2)]"
                    }`}
                  >
                    {tier}
                  </button>
                );
              })}
            </div>

            {/* Multiple Devices Selector (1 to 5 Devices) on Plans Section */}
            <div
              className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-[var(--color-edge)] bg-white p-1.5 shadow-xs"
              role="tablist"
              aria-label="Select number of simultaneous devices"
            >
              {DEVICE_COUNTS.map((count) => {
                const selected = activeDevices === count;
                const label = count === 1 ? "1 Device" : `${count} Devices`;
                return (
                  <button
                    key={count}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveDevices(count)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all sm:text-sm ${
                      selected
                        ? "bg-[var(--color-navy)] text-white shadow-xs"
                        : "text-[var(--color-fg)] hover:bg-[var(--color-surface-2)]"
                    }`}
                  >
                    <Tv className="h-3.5 w-3.5" aria-hidden="true" />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-3 text-sm font-medium text-[var(--color-fg)]">
            Showing <span className="font-bold text-[var(--color-blue)]">{plan.tier}</span> ({devLabel}) — {plan.tagline}
          </p>
        </div>

        {/* Plan Cards (1 / 3 / 6 / 12 Months) synced with Tier + Device Count */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DURATION_OPTIONS.map((dur) => {
            const total = plan.prices[activeDevices][dur.id];
            const perMo = monthlyRate(total, dur.months);
            const savePct = savingsPercent(oneMonthForDevicePrice, total, dur.months);
            const isPopular = dur.badge === "MOST POPULAR";
            const isBestValue = dur.badge === "BEST VALUE";

            return (
              <div
                key={`${activePlan}-${activeDevices}-${dur.id}`}
                className={`relative flex flex-col rounded-[20px] bg-white p-6 shadow-sm transition-shadow hover:shadow-md ${
                  isPopular
                    ? "border-2 border-[var(--color-blue)]"
                    : "border border-[var(--color-edge)]"
                }`}
              >
                {dur.badge && (
                  <span
                    className={`absolute -top-3.5 left-6 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white ${
                      isPopular
                        ? "bg-[var(--color-coral-ink)]"
                        : "bg-[var(--color-navy)]"
                    }`}
                  >
                    {dur.badge}
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-extrabold text-[var(--color-fg)]">
                      {dur.label}
                    </h3>
                    <span className="rounded-lg bg-[var(--color-surface-2)] px-2.5 py-1 text-xs font-bold text-[var(--color-fg)]">
                      {plan.tier}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[var(--color-muted)]">
                    {activeDevices === 1
                      ? "1 device at the same time"
                      : `${activeDevices} devices at the same time`}
                  </p>
                </div>

                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-extrabold text-[var(--color-ink)]">
                    ${total.toFixed(2)}
                  </span>
                  <span className="text-sm font-medium text-[var(--color-muted)]">
                    USD
                  </span>
                </div>

                <div className="mt-1.5 flex items-center gap-2 text-xs">
                  <span className="font-semibold text-[var(--color-fg)]">
                    ${perMo}/mo
                  </span>
                  {savePct > 0 ? (
                    <span className="rounded-full bg-[var(--color-coral-soft)] px-2 py-0.5 font-bold text-[var(--color-coral-ink)]">
                      Save {savePct}%
                    </span>
                  ) : (
                    <span className="text-[var(--color-muted)]">billed once per term</span>
                  )}
                </div>

                <ul className="mt-6 flex-1 space-y-2.5 border-t border-[var(--color-edge)] pt-5 text-sm text-[var(--color-fg)]">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-blue)]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={waSubscribeUrl(dur.label, activePlan, activeDevices)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white transition-colors ${
                    isPopular || isBestValue
                      ? "bg-[var(--color-blue)] hover:bg-[var(--color-blue-ink)]"
                      : "bg-[var(--color-navy)] hover:bg-[var(--color-blue)]"
                  }`}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Order via WhatsApp
                </a>
              </div>
            );
          })}
        </div>

        {/* Free Trial Note + 4 Trust Badges Below Plans */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-center">
          <p className="text-sm text-[var(--color-muted)]">
            Want to test channel quality before picking a {devLabel.toLowerCase()} package?
          </p>
          <a
            href={waFreeTrialUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-coral-ink)] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#a6242a] sm:text-sm"
          >
            Free 24h Trial on WhatsApp
          </a>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Zap, title: "Instant WhatsApp Activation", desc: "Receive M3U & Xtream credentials in under 10 minutes." },
            { icon: ShieldCheck, title: "7-Day Money-Back Guarantee", desc: "Protected by a transparent 7-day refund window." },
            { icon: Tv, title: "1 to 5 Simultaneous Screens", desc: "Use on Firestick, Smart TV, Apple TV, Android, iOS & PC." },
            { icon: MessageCircle, title: "No Auto-Renewal Traps", desc: "One-time USD payments—renew on WhatsApp only if you want." },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-2xl border border-[var(--color-edge)] bg-white p-4"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--color-blue-soft)] text-[var(--color-blue)]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-[var(--color-fg)]">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--color-muted)]">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
