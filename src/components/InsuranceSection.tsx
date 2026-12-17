"use client";

import { useState } from "react";
import {
  Car,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Shield,
} from "lucide-react";
import {
  BUSINESS,
  CopyBundle,
  Lang,
  buildWhatsAppUrl,
} from "@/data/siteContent";

interface InsuranceSectionProps {
  lang: Lang;
  t: CopyBundle;
}

export function InsuranceSection({ lang, t }: InsuranceSectionProps) {
  const [destination, setDestination] = useState<"mexico" | "usa">("mexico");
  const [zone, setZone] = useState(0);
  const [duration, setDuration] = useState(0);
  const [vehicle, setVehicle] = useState("");
  const [estValue, setEstValue] = useState("");

  const selectedZone = t.insurance.quoter.mexicoZones[zone] ?? "";
  const selectedDuration = t.insurance.quoter.mexicoDurations[duration] ?? "";

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const vehicleText =
      vehicle.trim() || (lang === "es" ? "Por definir" : "TBD");
    const valueText =
      estValue.trim() || (lang === "es" ? "Por definir" : "TBD");

    let msg = "";
    if (destination === "mexico") {
      msg =
        lang === "es"
          ? `Hola Correo de Otay, quiero pre-cotizar un Seguro de Auto para Viajar a México:\n• Zona: ${selectedZone}\n• Duración: ${selectedDuration}\n• Vehículo: ${vehicleText}\n• Valor estimado: ${valueText}`
          : `Hi Correo de Otay, I'd like a pre-quote for Mexican Tourist Auto Insurance:\n• Area: ${selectedZone}\n• Duration: ${selectedDuration}\n• Vehicle: ${vehicleText}\n• Estimated value: ${valueText}`;
    } else {
      msg =
        lang === "es"
          ? `Hola Correo de Otay / La Rosa Insurance, quiero pre-cotizar un Seguro de Auto en EE.UU. (póliza de 6 meses):\n• Vehículo: ${vehicleText}`
          : `Hi Correo de Otay / La Rosa Insurance, I'd like a pre-quote for U.S. Auto Insurance (6-month policy):\n• Vehicle: ${vehicleText}`;
    }

    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="seguros"
      className="py-16 sm:py-24 bg-gradient-to-b from-slate-50 to-white border-y border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-brand-red">
            {t.insurance.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            {t.insurance.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            {t.insurance.subtitle}
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: 2 Insurance Cards */}
          <div className="lg:col-span-7 space-y-6">
            {/* Mexico Card */}
            <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-red/10 px-3 py-1 text-xs font-bold text-brand-red">
                  <Car className="w-3.5 h-3.5" />
                  {t.insurance.mexicoCard.badge}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {t.insurance.mexicoCard.provider}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-extrabold text-slate-900">
                {t.insurance.mexicoCard.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {t.insurance.mexicoCard.description}
              </p>

              <ul className="mt-5 space-y-2.5">
                {t.insurance.mexicoCard.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="w-4.5 h-4.5 text-brand-navy shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* USA Card */}
            <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy/10 px-3 py-1 text-xs font-bold text-brand-navy">
                  <Shield className="w-3.5 h-3.5" />
                  {t.insurance.usaCard.badge}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {t.insurance.usaCard.providers}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-extrabold text-slate-900">
                {t.insurance.usaCard.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {t.insurance.usaCard.description}
              </p>

              <ul className="mt-5 space-y-2.5">
                {t.insurance.usaCard.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <a
                  href={BUSINESS.laRosaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy hover:text-brand-red transition-colors"
                >
                  <span>{t.insurance.usaCard.linkText}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Interactive Pre-Quoter */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleQuoteSubmit}
              className="rounded-3xl bg-brand-navy text-white p-6 sm:p-8 shadow-2xl shadow-brand-navy/20"
            >
              <h3 className="font-display text-xl sm:text-2xl font-extrabold leading-snug">
                {t.insurance.quoter.title}
              </h3>
              <p className="mt-2 text-sm text-slate-200">
                {t.insurance.quoter.subtitle}
              </p>

              {/* Destination toggle */}
              <div className="mt-6">
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-kraft mb-2">
                  {t.insurance.quoter.destinationLabel}
                </label>
                <div className="grid grid-cols-2 gap-2 rounded-xl bg-white/10 p-1">
                  <button
                    type="button"
                    onClick={() => setDestination("mexico")}
                    className={`rounded-lg py-2.5 px-3 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      destination === "mexico"
                        ? "bg-white text-brand-navy shadow-sm"
                        : "text-slate-200 hover:text-white"
                    }`}
                  >
                    {t.insurance.quoter.destMexico}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDestination("usa")}
                    className={`rounded-lg py-2.5 px-3 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      destination === "usa"
                        ? "bg-white text-brand-navy shadow-sm"
                        : "text-slate-200 hover:text-white"
                    }`}
                  >
                    {t.insurance.quoter.destUsa}
                  </button>
                </div>
              </div>

              {destination === "mexico" ? (
                <>
                  <div className="mt-4">
                    <label
                      htmlFor="mexico-zone"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-200 mb-1.5"
                    >
                      {t.insurance.quoter.coverageLabel}
                    </label>
                    <select
                      id="mexico-zone"
                      value={zone}
                      onChange={(e) => setZone(Number(e.target.value))}
                      className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-kraft"
                    >
                      {t.insurance.quoter.mexicoZones.map((z, idx) => (
                        <option key={z} value={idx}>
                          {z}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="mexico-duration"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-200 mb-1.5"
                    >
                      {t.insurance.quoter.durationLabel}
                    </label>
                    <select
                      id="mexico-duration"
                      value={duration}
                      onChange={(e) => setDuration(Number(e.target.value))}
                      className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-kraft"
                    >
                      {t.insurance.quoter.mexicoDurations.map((d, idx) => (
                        <option key={d} value={idx}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              ) : (
                <div className="mt-4 rounded-xl bg-white/10 border border-white/15 p-3.5 text-xs sm:text-sm text-slate-100 leading-relaxed">
                  {t.insurance.quoter.usaDurationNote}
                </div>
              )}

              <div className="mt-4">
                <label
                  htmlFor="quote-vehicle"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-200 mb-1.5"
                >
                  {t.insurance.quoter.vehicleLabel}
                </label>
                <input
                  id="quote-vehicle"
                  type="text"
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  placeholder={t.insurance.quoter.vehiclePlaceholder}
                  className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-kraft"
                />
              </div>

              {destination === "mexico" && (
                <div className="mt-4">
                  <label
                    htmlFor="quote-value"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-200 mb-1.5"
                  >
                    {t.insurance.quoter.valueLabel}
                  </label>
                  <input
                    id="quote-value"
                    type="text"
                    value={estValue}
                    onChange={(e) => setEstValue(e.target.value)}
                    placeholder={t.insurance.quoter.valuePlaceholder}
                    className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-kraft"
                  />
                </div>
              )}

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-500 px-5 py-3.5 text-sm font-extrabold text-white shadow-lg hover:bg-green-600 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4.5 h-4.5" />
                <span>{t.insurance.quoter.cta}</span>
              </button>

              <p className="mt-3 text-[11px] text-slate-300 leading-relaxed text-center">
                {t.insurance.quoter.disclaimer}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
