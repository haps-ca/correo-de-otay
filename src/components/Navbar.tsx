"use client";

import Image from "next/image";
import { useState } from "react";
import { Clock, Globe, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
import { BUSINESS, CopyBundle, Lang, buildWhatsAppUrl } from "@/data/siteContent";

interface NavbarProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: CopyBundle;
}

export function Navbar({ lang, setLang, t }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "#servicios", label: t.nav.services },
    { href: "#precios", label: t.nav.pricing },
    { href: "#requisitos", label: t.nav.requirements },
    { href: "#seguros", label: t.nav.insurance },
    { href: "#faq", label: t.nav.faq },
    { href: "#ubicacion", label: t.nav.location },
  ];

  const waHref = buildWhatsAppUrl(t.hero.whatsappDefaultMsg);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Top Info Strip */}
      <div className="bg-brand-navy text-white text-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-100 hover:text-white transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-brand-kraft shrink-0" />
              <span>{t.topBar.location}</span>
            </a>
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-brand-kraft shrink-0" />
              <span>{t.topBar.hours}</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-brand-kraft transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between gap-4">
          <a href="#" className="flex items-center shrink-0">
            <Image
              src="/images/logo-correo-de-otay.png"
              alt="Correo de Otay"
              width={184}
              height={52}
              priority
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </a>

          {/* Desktop links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-700 hover:text-brand-navy transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setLang(lang === "es" ? "en" : "es")}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-brand-navy hover:text-brand-navy transition-colors cursor-pointer"
              aria-label="Cambiar idioma / Switch language"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === "es" ? "EN" : "ES"}</span>
            </button>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-green-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-green-700 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.nav.cta}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-5 shadow-lg">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-50 hover:text-brand-navy"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-2.5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.hero.primaryCta}</span>
            </a>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700"
            >
              <Phone className="w-4 h-4" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
