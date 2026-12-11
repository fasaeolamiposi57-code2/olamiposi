import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/portfolioData';
import { MediaFrame } from '../components/MediaFrame';

interface CaseStudyPageProps {
  study: CaseStudy;
  onBackHome: () => void;
  onSelectStudy: (study: CaseStudy) => void;
  onBookSimilar: (study: CaseStudy) => void;
}

export function CaseStudyPage({
  study,
  onBackHome,
  onSelectStudy,
  onBookSimilar,
}: CaseStudyPageProps) {
  const otherStudies = CASE_STUDIES.filter((item) => item.id !== study.id).slice(0, 3);

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-10 lg:py-16 space-y-12">
      {/* Breadcrumb Back Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </button>

        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
          <span className="font-medium text-amber-600 dark:text-amber-400">
            {study.categoryLabel}
          </span>
          <span aria-hidden="true">·</span>
          <span>{study.client}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{study.year}</span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="space-y-5 max-w-3xl">
        <h1 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-tight text-zinc-950 dark:text-zinc-50 [text-wrap:balance]">
          {study.title}
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          {study.summary}
        </p>
      </div>

      {/* Visual Banner or Architectural Blueprint */}
      {study.image ? (
        <div className="rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 aspect-[16/9] max-h-[540px] bg-zinc-900">
          <MediaFrame
            src={study.image}
            alt={study.imageAlt ?? study.title}
            title={study.title}
            className="w-full h-full"
            imgClassName="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] p-8 sm:p-12 space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4">
            <span className="font-mono text-xs text-amber-600 dark:text-amber-400">
              System Architecture &amp; Content Blueprint
            </span>
            <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
              {study.format}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {study.architectureHighlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-bg)] p-5 space-y-2"
              >
                <div className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                  {item.label}
                </div>
                <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4-Column Metrics Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-zinc-200 dark:border-zinc-800 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 dark:divide-zinc-800">
        {study.metrics.map((metric) => (
          <div key={metric.label} className="py-6 sm:px-6 first:pl-0 last:pr-0 space-y-1">
            <div className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-zinc-950 dark:text-zinc-50">
              {metric.value}
            </div>
            <div className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
              {metric.label}
            </div>
          </div>
        ))}
      </div>

      {/* Approach, Deliverables & Architecture Highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
              Design &amp; Execution Approach
            </h2>
            <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {study.approach}
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Key Structure Notes
            </h3>
            <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
              {study.architectureHighlights.map((note) => (
                <div key={note.label} className="py-3.5 space-y-1">
                  <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {note.label}
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {note.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
              Project Deliverables
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Format: {study.format} · Channel: {study.channel}
            </p>
          </div>

          <ul className="space-y-3">
            {study.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300"
              >
                <Check
                  className="w-4 h-4 mt-0.5 shrink-0 text-amber-600 dark:text-amber-400"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <button
              type="button"
              onClick={() => onBookSimilar(study)}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-lg transition-colors cursor-pointer"
            >
              <span>Request a Similar Project</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* More Projects */}
      <div className="pt-10 border-t border-zinc-200 dark:border-zinc-800 space-y-6">
        <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
          Explore Other Case Studies
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {otherStudies.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectStudy(item)}
              className="group text-left rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] p-5 space-y-2 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer"
            >
              <div className="text-xs font-medium text-amber-600 dark:text-amber-400">
                {item.categoryLabel}
              </div>
              <h3 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2">
                {item.summary}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
