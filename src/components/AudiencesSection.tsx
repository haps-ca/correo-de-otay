import {
  Check,
  Home,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { CopyBundle } from "@/data/siteContent";

interface AudiencesSectionProps {
  t: CopyBundle;
}

const ICONS = {
  shopping: ShoppingBag,
  truck: Truck,
  shield: ShieldCheck,
  home: Home,
};

export function AudiencesSection({ t }: AudiencesSectionProps) {
  return (
    <section id="servicios" className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-brand-red">
            {t.audiences.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            {t.audiences.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            {t.audiences.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.audiences.items.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <div
                key={item.title}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-slate-50/60 p-6 hover:bg-white hover:border-brand-navy/30 hover:shadow-xl hover:shadow-brand-navy/5 transition-all"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-navy text-white shadow-sm group-hover:bg-brand-red transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="rounded-full bg-white border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                    {item.badge}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>

                <ul className="mt-5 pt-4 border-t border-slate-200/80 space-y-2 mt-auto">
                  {item.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                    >
                      <Check className="w-4 h-4 text-brand-navy shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
