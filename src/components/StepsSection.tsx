import { BadgeCheck, FileCheck2, IdCard, Users } from "lucide-react";
import { CopyBundle } from "@/data/siteContent";

interface StepsSectionProps {
  t: CopyBundle;
}

export function StepsSection({ t }: StepsSectionProps) {
  return (
    <section id="requisitos" className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-brand-red">
            {t.steps.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            {t.steps.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            {t.steps.subtitle}
          </p>
        </div>

        {/* 3 Steps */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.steps.items.map((step) => (
            <div
              key={step.number}
              className="relative rounded-2xl border border-slate-200 bg-slate-50/70 p-7"
            >
              <span className="font-display text-4xl font-extrabold text-brand-navy/15">
                {step.number}
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Valid IDs Checklist */}
        <div className="mt-10 rounded-3xl bg-brand-navy text-white p-6 sm:p-10 shadow-xl shadow-brand-navy/15">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-bold text-brand-kraft">
                <FileCheck2 className="w-4 h-4" />
                <span>USPS Form 1583</span>
              </div>
              <h3 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold leading-tight">
                {t.steps.idsTitle}
              </h3>
              <p className="mt-3 text-sm text-slate-200 leading-relaxed">
                {t.steps.idsSubtitle}
              </p>

              <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-white/10 border border-white/10 p-4 text-xs sm:text-sm text-slate-100">
                <Users className="w-5 h-5 text-brand-kraft shrink-0 mt-0.5" />
                <span>{t.steps.additionalUsersNote}</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid sm:grid-cols-2 gap-3">
                {t.steps.validIds.map((idName) => (
                  <div
                    key={idName}
                    className="flex items-center gap-3 rounded-xl bg-white/10 border border-white/15 px-4 py-3.5 text-sm font-semibold text-white"
                  >
                    <IdCard className="w-4.5 h-4.5 text-brand-kraft shrink-0" />
                    <span>{idName}</span>
                    <BadgeCheck className="w-4 h-4 text-emerald-400 ml-auto shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
