import {
  FileText,
  Globe2,
  MessageCircle,
  Send,
  Smartphone,
} from "lucide-react";
import { CopyBundle, buildWhatsAppUrl } from "@/data/siteContent";

interface DigitalMailboxSectionProps {
  t: CopyBundle;
}

const FEATURE_ICONS = [Smartphone, FileText, Send];

export function DigitalMailboxSection({ t }: DigitalMailboxSectionProps) {
  const waHref = buildWhatsAppUrl(t.digitalMailbox.whatsappMessage);

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-brand-navy/15 bg-gradient-to-br from-slate-900 via-brand-navy-dark to-brand-navy p-7 sm:p-10 lg:p-12 text-white shadow-xl shadow-brand-navy/15">
          {/* Decorative glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand-kraft/15 blur-3xl"
          />

          <div className="relative grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-bold text-brand-kraft">
                <Globe2 className="w-4 h-4 shrink-0" />
                <span>{t.digitalMailbox.badge}</span>
              </div>

              <h2 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                {t.digitalMailbox.title}
              </h2>

              <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                {t.digitalMailbox.subtitle}
              </p>

              <div className="mt-6">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-500 px-5 py-3.5 text-sm font-extrabold text-white shadow-lg hover:bg-green-600 transition-all"
                >
                  <MessageCircle className="w-4.5 h-4.5" />
                  <span>{t.digitalMailbox.cta}</span>
                </a>
                <p className="mt-3 text-xs text-slate-300/90 leading-relaxed">
                  {t.digitalMailbox.note}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-3 gap-4">
              {t.digitalMailbox.features.map((feat, idx) => {
                const Icon = FEATURE_ICONS[idx] ?? Smartphone;
                return (
                  <div
                    key={feat.title}
                    className="rounded-2xl bg-white/8 border border-white/12 p-5 backdrop-blur-xs"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-kraft/20 text-brand-kraft">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-white">
                      {feat.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
