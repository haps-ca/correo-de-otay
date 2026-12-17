"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  PackageCheck,
  Sparkles,
} from "lucide-react";
import { BUSINESS, CopyBundle, Lang, buildWhatsAppUrl } from "@/data/siteContent";

interface HeroSectionProps {
  lang: Lang;
  t: CopyBundle;
}

const CARRIERS = [
  "USPS",
  "UPS",
  "FedEx",
  "DHL",
  "Amazon",
  "eBay",
  "Shein",
  "Temu",
  "OnTrac",
];

export function HeroSection({ lang, t }: HeroSectionProps) {
  const [previewName, setPreviewName] = useState("");
  const waHref = buildWhatsAppUrl(t.hero.whatsappDefaultMsg);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white pt-10 pb-16 sm:pt-14 sm:pb-20">
      {/* Subtle decorative radial blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-brand-navy/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 h-80 w-80 rounded-full bg-brand-red/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-navy/15 bg-brand-navy/5 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-brand-navy">
              <Sparkles className="w-4 h-4 text-brand-red shrink-0" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-slate-900 leading-[1.08]">
              {t.hero.titleStart}
              <span className="text-brand-navy relative inline-block">
                {t.hero.titleHighlight}
                <span className="absolute left-0 -bottom-1 h-1.5 w-full rounded-full bg-brand-red/85" />
              </span>
              {t.hero.titleEnd}
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {t.hero.subtitle}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-green-600 px-6 py-4 text-base font-bold text-white shadow-lg shadow-green-600/20 hover:bg-green-700 hover:-translate-y-0.5 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                <span>{t.hero.primaryCta}</span>
              </a>

              <a
                href="#precios"
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-brand-navy/20 bg-white px-6 py-4 text-base font-bold text-brand-navy hover:border-brand-navy hover:bg-brand-navy/5 transition-all"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Trust Stats */}
            <div className="mt-9 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6 max-w-xl">
              {t.hero.trustStats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-brand-navy">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm text-slate-600 leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Real Street Address Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white p-1.5 shadow-2xl shadow-brand-navy/12 border border-slate-200/90">
              <div className="h-2.5 w-full rounded-t-2xl postal-stripe" />

              <div className="p-5 sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-navy">
                    <PackageCheck className="w-4 h-4 text-brand-red" />
                    {t.hero.addressCard.eyebrow}
                  </span>
                  <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                    USPS 1583
                  </span>
                </div>

                {/* Live Shipping Label Preview */}
                <div className="mt-4 rounded-2xl border-2 border-dashed border-brand-navy/25 bg-brand-kraft-soft/60 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="font-mono text-sm sm:text-base text-slate-900 space-y-1">
                      <p className="font-bold text-brand-navy text-base sm:text-lg">
                        {previewName.trim() || t.hero.addressCard.sampleName}
                      </p>
                      <p className="font-semibold">
                        {BUSINESS.street}{" "}
                        <span className="inline-block rounded bg-brand-red/10 px-1.5 py-0.5 font-bold text-brand-red">
                          {t.hero.addressCard.sampleBox}
                        </span>
                      </p>
                      <p className="font-semibold">{BUSINESS.cityStateZip}</p>
                      <p className="text-xs text-slate-500 uppercase tracking-wider pt-0.5">
                        United States
                      </p>
                    </div>
                    <MapPin className="w-6 h-6 text-brand-red shrink-0 mt-0.5" />
                  </div>

                  {/* Interactive name preview input */}
                  <div className="mt-4 pt-3 border-t border-brand-kraft/30">
                    <label
                      htmlFor="address-preview-input"
                      className="block text-[11px] font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
                    >
                      {lang === "es"
                        ? "Pruébalo con tu nombre o negocio:"
                        : "Try it with your name or business:"}
                    </label>
                    <input
                      id="address-preview-input"
                      type="text"
                      value={previewName}
                      onChange={(e) => setPreviewName(e.target.value)}
                      placeholder={
                        lang === "es"
                          ? "Ej. Andrea Ramírez / Autopartes TJ"
                          : "e.g., Andrea Ramirez / TJ Auto Parts"
                      }
                      maxLength={40}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-navy/15"
                    />
                  </div>
                </div>

                {/* Verified benefits */}
                <ul className="mt-5 space-y-2.5">
                  {t.hero.addressCard.pills.map((pill) => (
                    <li
                      key={pill}
                      className="flex items-center gap-2.5 text-sm font-medium text-slate-800"
                    >
                      <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
                      <span>{pill}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 pt-3 border-t border-slate-100 text-[11px] leading-relaxed text-slate-500">
                  {t.hero.addressCard.footnote}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Carriers Strip */}
        <div className="mt-14 pt-8 border-t border-slate-200/80">
          <p className="text-center text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-wider">
            {t.hero.carriersLabel}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {CARRIERS.map((carrier) => (
              <span
                key={carrier}
                className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs sm:text-sm font-bold text-slate-700 shadow-2xs"
              >
                {carrier}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
