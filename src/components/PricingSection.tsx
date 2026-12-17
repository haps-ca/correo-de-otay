"use client";

import { useState } from "react";
import {
  Check,
  Info,
  MessageCircle,
  Package,
  Users,
} from "lucide-react";
import {
  BillingTerm,
  CopyBundle,
  Lang,
  buildWhatsAppUrl,
} from "@/data/siteContent";

interface PricingSectionProps {
  lang: Lang;
  t: CopyBundle;
}

const TERM_MONTHS: Record<BillingTerm, number> = {
  "3m": 3,
  "6m": 6,
  "12m": 12,
};

export function PricingSection({ lang, t }: PricingSectionProps) {
  const [term, setTerm] = useState<BillingTerm>("12m");

  const termLabel = t.pricing.terms.find((x) => x.id === term)?.label ?? "";

  return (
    <section id="precios" className="py-16 sm:py-24 bg-slate-50 border-y border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-brand-red">
            {t.pricing.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            {t.pricing.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            {t.pricing.subtitle}
          </p>

          {/* Interactive Term Switcher */}
          <div className="mt-8 inline-flex rounded-2xl bg-white p-1.5 shadow-sm border border-slate-200">
            {t.pricing.terms.map((item) => {
              const active = term === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTerm(item.id)}
                  className={`relative flex items-center gap-1.5 rounded-xl px-4 sm:px-6 py-2.5 text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-brand-navy text-white shadow-sm"
                      : "text-slate-600 hover:text-brand-navy"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.saveTag && (
                    <span
                      className={`hidden sm:inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                        active
                          ? "bg-brand-red text-white"
                          : "bg-brand-kraft-soft text-brand-navy"
                      }`}
                    >
                      {item.saveTag}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3 items-stretch">
          {t.pricing.plans.map((plan) => {
            const totalPrice = plan.prices[term];
            const monthlyEquiv = (totalPrice / TERM_MONTHS[term]).toFixed(2);
            const waMessage =
              lang === "es"
                ? `Hola Correo de Otay, me interesa contratar la ${plan.whatsappLabel} por ${termLabel} ($${totalPrice} USD). ¿Qué necesito para abrirla?`
                : `Hi Correo de Otay, I'm interested in the ${plan.whatsappLabel} for ${termLabel} ($${totalPrice} USD). How do I get started?`;

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col rounded-3xl p-7 sm:p-8 transition-all ${
                  plan.popular
                    ? "bg-brand-navy text-white shadow-2xl shadow-brand-navy/25 ring-2 ring-brand-red lg:-translate-y-2"
                    : "bg-white text-slate-900 border border-slate-200 shadow-sm hover:shadow-lg"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-brand-red px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow-md">
                    {t.pricing.popularBadge}
                  </span>
                )}

                <div>
                  <h3 className="font-display text-2xl font-extrabold">
                    {plan.name}
                  </h3>
                  <p
                    className={`mt-1.5 text-sm ${
                      plan.popular ? "text-slate-200" : "text-slate-600"
                    }`}
                  >
                    {plan.tagline}
                  </p>

                  {/* Users Capacity Pill */}
                  <div
                    className={`mt-4 inline-flex flex-col gap-0.5 rounded-xl px-3.5 py-2 text-xs font-semibold ${
                      plan.popular
                        ? "bg-white/10 text-white border border-white/15"
                        : "bg-slate-100 text-brand-navy"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 shrink-0" />
                      {plan.usersSummary}
                    </span>
                    {plan.commercialNote && (
                      <span
                        className={
                          plan.popular ? "text-brand-kraft" : "text-slate-600"
                        }
                      >
                        {plan.commercialNote}
                      </span>
                    )}
                  </div>

                  {/* Price display */}
                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="font-display text-5xl font-extrabold tracking-tight">
                      ${totalPrice}
                    </span>
                    <span
                      className={`text-sm font-semibold ${
                        plan.popular ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      USD · {termLabel}
                    </span>
                  </div>
                  <p
                    className={`mt-1 text-sm font-semibold ${
                      plan.popular ? "text-brand-kraft" : "text-emerald-700"
                    }`}
                  >
                    ≈ ${monthlyEquiv} USD{t.pricing.perMonthSuffix}{" "}
                    <span
                      className={`font-normal ${
                        plan.popular ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      ({t.pricing.totalLabel})
                    </span>
                  </p>
                </div>

                {/* Features */}
                <ul className="mt-7 space-y-3 flex-1">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className={`w-4.5 h-4.5 shrink-0 mt-0.5 ${
                          plan.popular ? "text-brand-kraft" : "text-emerald-600"
                        }`}
                      />
                      <span
                        className={
                          plan.popular ? "text-slate-100" : "text-slate-700"
                        }
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href={buildWhatsAppUrl(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition-all ${
                    plan.popular
                      ? "bg-green-500 text-white hover:bg-green-600 shadow-lg"
                      : "bg-brand-navy text-white hover:bg-brand-navy-dark"
                  }`}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>
                    {t.pricing.ctaPrefix} {plan.name}
                  </span>
                </a>
              </div>
            );
          })}
        </div>

        {/* Setup fee note */}
        <p className="mt-6 text-center text-xs sm:text-sm font-medium text-slate-600">
          {t.pricing.setupNote}
        </p>

        {/* Additional Services & Transparent Rules */}
        <div className="mt-14 rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-brand-navy font-bold text-sm">
                <Package className="w-4.5 h-4.5 text-brand-red" />
                <span>{t.pricing.extrasTitle}</span>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                {t.pricing.extrasSubtitle}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.pricing.extras.map((extra) => (
              <div
                key={extra.title}
                className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-display text-sm font-bold text-slate-900">
                    {extra.title}
                  </h4>
                </div>
                <p className="mt-1.5 text-sm font-extrabold text-brand-navy">
                  {extra.price}
                </p>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {extra.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Honest Tracking Policy Banner */}
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 sm:p-5">
            <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-amber-950">
                {t.pricing.transparencyBox.title}
              </h4>
              <p className="mt-1 text-xs sm:text-sm text-amber-900/90 leading-relaxed">
                {t.pricing.transparencyBox.body}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
