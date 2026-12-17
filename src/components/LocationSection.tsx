import Image from "next/image";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { BUSINESS, CopyBundle, buildWhatsAppUrl } from "@/data/siteContent";

interface LocationSectionProps {
  t: CopyBundle;
}

export function LocationSection({ t }: LocationSectionProps) {
  const waHref = buildWhatsAppUrl(t.hero.whatsappDefaultMsg);

  return (
    <section
      id="ubicacion"
      className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-brand-red">
            {t.location.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            {t.location.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            {t.location.subtitle}
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Contact details + Real Shop Photo */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy/10 text-brand-navy shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {t.location.addressLabel}
                  </p>
                  <p className="mt-0.5 text-sm sm:text-base font-bold text-slate-900">
                    {BUSINESS.street}
                  </p>
                  <p className="text-sm text-slate-600">{BUSINESS.cityStateZip}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy/10 text-brand-navy shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {t.location.hoursLabel}
                  </p>
                  <div className="mt-0.5 space-y-0.5 text-sm text-slate-700">
                    {t.location.hoursLines.map((line) => (
                      <p key={line} className="font-medium">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 hover:bg-brand-navy/5 transition-colors"
                >
                  <Phone className="w-4.5 h-4.5 text-brand-navy shrink-0" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase text-slate-500">
                      {t.location.phoneLabel}
                    </p>
                    <p className="text-sm font-bold text-slate-900">
                      {BUSINESS.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl bg-green-50 p-3 hover:bg-green-100/80 transition-colors"
                >
                  <MessageCircle className="w-4.5 h-4.5 text-green-700 shrink-0" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase text-green-700">
                      {t.location.whatsappLabel}
                    </p>
                    <p className="text-sm font-bold text-green-900">
                      {BUSINESS.whatsappDisplay}
                    </p>
                  </div>
                </a>
              </div>

              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 hover:bg-brand-navy/5 transition-colors"
              >
                <Mail className="w-4.5 h-4.5 text-brand-navy shrink-0" />
                <div>
                  <p className="text-[11px] font-semibold uppercase text-slate-500">
                    {t.location.emailLabel}
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    {BUSINESS.email}
                  </p>
                </div>
              </a>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-navy px-4 py-3 text-sm font-bold text-white hover:bg-brand-navy-dark transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  <span>{t.location.directionsCta}</span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-bold text-white hover:bg-green-700 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.location.whatsappCta}</span>
                </a>
              </div>
            </div>

            {/* Real Interior Photo */}
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="relative h-60 sm:h-64 w-full">
                <Image
                  src="/images/sucursal-correo-de-otay.jpg"
                  alt="Interior de Correo de Otay en Otay Mesa, San Diego"
                  fill
                  className="object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-4">
                  <p className="text-xs sm:text-sm font-semibold text-white">
                    {t.location.photoCaption}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Google Map */}
          <div className="lg:col-span-7 min-h-[380px] lg:min-h-full rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm">
            <iframe
              title="Mapa de Correo de Otay - 2455 Otay Center Dr Ste 117, San Diego, CA 92154"
              src={BUSINESS.googleMapsEmbed}
              width="100%"
              height="100%"
              className="w-full h-full min-h-[380px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
