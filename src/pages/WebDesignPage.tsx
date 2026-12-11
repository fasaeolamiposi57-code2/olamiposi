import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import {
  CONTACT_INFO,
  DESIGN_PILLARS,
  WEB_PACKAGES,
} from '../data/portfolioData';

interface WebDesignPageProps {
  onBackHome: () => void;
  onConfigurePackage: (packageId: string, scope: string) => void;
}

export function WebDesignPage({
  onBackHome,
  onConfigurePackage,
}: WebDesignPageProps) {
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    WEB_PACKAGES[0].id
  );

  const activePackage = useMemo(
    () =>
      WEB_PACKAGES.find((item) => item.id === selectedPackageId) ??
      WEB_PACKAGES[0],
    [selectedPackageId]
  );

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-10 lg:py-16 space-y-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          Website Design Studio · {CONTACT_INFO.city} &amp; Remote
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-3">
            <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
              Website Designing · Akure &amp; Worldwide
            </p>
            <h1 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-tight text-zinc-950 dark:text-zinc-50 [text-wrap:balance]">
              Clean, high-trust websites built for modern brands &amp; creators.
            </h1>
            <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              Whether you need a personal portfolio hub, a business landing page, or a complete interface refresh, every build prioritizes mobile clarity and direct customer action.
            </p>
          </div>

          <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
            {DESIGN_PILLARS.map((pillar) => (
              <div key={pillar.number} className="py-5 space-y-1.5">
                <h2 className="font-display text-base sm:text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                  <span className="font-mono text-sm tabular-nums text-amber-600 dark:text-amber-400 mr-2">
                    {pillar.number}.
                  </span>
                  {pillar.title}
                </h2>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
              Website Design Packages
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Select a website type to inspect turnaround, deliverables, and ideal use case.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {WEB_PACKAGES.map((pkg) => {
              const active = pkg.id === activePackage.id;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setSelectedPackageId(pkg.id)}
                  className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                    active
                      ? 'border-amber-500 bg-amber-500/10 text-zinc-950 dark:text-zinc-50'
                      : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <div className="text-sm font-semibold">{pkg.name}</div>
                  <div className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {pkg.timeline}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-5 border-t border-zinc-200 dark:border-zinc-800 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                  Typical Delivery
                </div>
                <div className="font-mono text-sm font-medium tabular-nums text-zinc-900 dark:text-zinc-100 mt-1">
                  {activePackage.timeline}
                </div>
              </div>
              <div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                  Build Approach
                </div>
                <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mt-1">
                  {activePackage.stack}
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                What Is Included
              </div>
              <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {activePackage.scope}
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                Standard Build Checklist
              </div>
              <ul className="space-y-2 text-xs text-zinc-600 dark:text-zinc-300">
                {[
                  'Dedicated internal pages (not just a single cramped section)',
                  'Mobile-first tap targets & responsive layouts across all screens',
                  'Direct WhatsApp & email lead routing',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 mt-0.5 text-amber-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                Recommended For
              </div>
              <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {activePackage.bestFor}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onConfigurePackage(
                  activePackage.id,
                  `Website package requested: ${activePackage.name} (${activePackage.timeline}).`
                )
              }
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              <span>Configure {activePackage.name}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
