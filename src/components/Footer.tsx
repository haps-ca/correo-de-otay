import Image from "next/image";
import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, CopyBundle, buildWhatsAppUrl } from "@/data/siteContent";

interface FooterProps {
  t: CopyBundle;
}

export function Footer({ t }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy-dark text-slate-300">
      <div className="h-1.5 w-full postal-stripe" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="inline-block rounded-2xl bg-white px-4 py-2.5 shadow-sm">
              <Image
                src="/images/logo-correo-de-otay.png"
                alt="Correo de Otay"
                width={170}
                height={48}
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>
            <p className="mt-4 text-xs text-slate-400">
              {t.footer.sisterSite}{" "}
              <a
                href={BUSINESS.laRosaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-brand-kraft hover:underline"
              >
                La Rosa Insurance Agency
                <ExternalLink className="w-3 h-3" />
              </a>
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.quickLinks}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#servicios" className="hover:text-white transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#precios" className="hover:text-white transition-colors">
                  {t.nav.pricing}
                </a>
              </li>
              <li>
                <a href="#requisitos" className="hover:text-white transition-colors">
                  {t.nav.requirements}
                </a>
              </li>
              <li>
                <a href="#seguros" className="hover:text-white transition-colors">
                  {t.nav.insurance}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  {t.nav.faq}
                </a>
              </li>
              <li>
                <a href="#ubicacion" className="hover:text-white transition-colors">
                  {t.nav.location}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.contactTitle}
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-kraft shrink-0 mt-1" />
                <span>{BUSINESS.fullAddress}</span>
              </li>
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand-kraft shrink-0" />
                  <span>
                    {BUSINESS.phoneDisplay} · Fax: {BUSINESS.faxDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(t.floatingWa.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-green-400 shrink-0" />
                  <span>WhatsApp: {BUSINESS.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-brand-kraft shrink-0" />
                  <span>{BUSINESS.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p className="max-w-2xl leading-relaxed">{t.footer.legalNote}</p>
          <p className="shrink-0">
            © {year} {BUSINESS.name}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
