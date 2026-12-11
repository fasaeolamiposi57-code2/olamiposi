import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import {
  CASE_STUDIES,
  type CaseStudy,
  type WorkCategory,
} from '../data/portfolioData';
import { MediaFrame } from '../components/MediaFrame';

interface WorkPageProps {
  onBackHome: () => void;
  onSelectStudy: (study: CaseStudy) => void;
  onStartProject: () => void;
}

const WORK_FILTERS: { id: WorkCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'web', label: 'Web Design' },
  { id: 'ai', label: 'AI & @OlamzyAi' },
  { id: 'content', label: 'Tech Content' },
];

export function WorkPage({
  onBackHome,
  onSelectStudy,
  onStartProject,
}: WorkPageProps) {
  const [workFilter, setWorkFilter] = useState<WorkCategory>('all');

  const filteredStudies = useMemo(() => {
    if (workFilter === 'all') return CASE_STUDIES;
    return CASE_STUDIES.filter((item) => item.category === workFilter);
  }, [workFilter]);

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-10 lg:py-16 space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
        >
          {WORK_FILTERS.map((filter) => {
            const active = workFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setWorkFilter(filter.id)}
                className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                  active
                    ? 'bg-[var(--page-surface)] text-zinc-950 dark:text-zinc-50 shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
            Selected Work &amp; Case Studies
          </p>
          <h1 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-tight text-zinc-950 dark:text-zinc-50 [text-wrap:balance]">
            Websites, AI workflows &amp; digital creator showcases.
          </h1>
        </div>
        <button
          type="button"
          onClick={onStartProject}
          className="self-start md:self-auto min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Request Similar Build</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStudies.map((study, index) => {
          const isWide = workFilter === 'all' && index === 0;
          return (
            <article
              key={study.id}
              className={`group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] overflow-hidden transition-colors duration-200 hover:border-zinc-400 dark:hover:border-zinc-600 flex flex-col ${
                isWide ? 'lg:col-span-2' : ''
              }`}
            >
              <a
                href={`#fasae/work/${study.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectStudy(study);
                }}
                className="text-left flex-1 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-500"
              >
                {study.image ? (
                  <div
                    className={`w-full overflow-hidden border-b border-zinc-200 dark:border-zinc-800 ${
                      isWide ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <MediaFrame
                      src={study.image}
                      alt={study.imageAlt ?? study.title}
                      title={study.title}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                ) : (
                  <div className="px-6 pt-6 pb-2 flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800/70">
                    <span className="font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
                      Project Note · {study.year}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-amber-600 dark:text-amber-400">
                      {study.highlightStat}
                    </span>
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="font-medium text-amber-600 dark:text-amber-400">
                        {study.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{study.highlightStat}</span>
                      <span aria-hidden="true">·</span>
                      <span>{study.channel}</span>
                    </div>

                    <h2 className="font-display text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                      {study.title}
                    </h2>

                    <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-3">
                      {study.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    <span>{study.format}</span>
                    <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                      <span>Open Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </a>
            </article>
          );
        })}
      </div>
    </div>
  );
}
