import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Copy } from 'lucide-react';
import {
  GUIDES_LIST,
  type ChannelPlatform,
  type GuideItem,
} from '../data/portfolioData';

interface GuidesPageProps {
  initialGuideId?: string;
  onBackHome: () => void;
  onOpenChannel: (platform: ChannelPlatform) => void;
  onStartProject: (scope: string) => void;
}

const GUIDE_CATEGORIES = ['All', 'AI & @OlamzyAi', 'Creator Growth', 'Web Design'] as const;

export function GuidesPage({
  initialGuideId,
  onBackHome,
  onOpenChannel,
  onStartProject,
}: GuidesPageProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof GUIDE_CATEGORIES)[number]>('All');
  const [activeGuideId, setActiveGuideId] = useState<string>(
    initialGuideId || GUIDES_LIST[0].id
  );
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const visibleGuides = useMemo(() => {
    if (selectedCategory === 'All') return GUIDES_LIST;
    return GUIDES_LIST.filter((g) => g.category === selectedCategory);
  }, [selectedCategory]);

  const activeGuide: GuideItem = useMemo(
    () =>
      GUIDES_LIST.find((g) => g.id === activeGuideId) ??
      visibleGuides[0] ??
      GUIDES_LIST[0],
    [activeGuideId, visibleGuides]
  );

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(activeGuide.templateSnippet);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    } catch {
      setCopiedPrompt(false);
    }
  };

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

        <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
          {GUIDE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                const firstMatch =
                  cat === 'All'
                    ? GUIDES_LIST[0]
                    : GUIDES_LIST.find((item) => item.category === cat);
                if (firstMatch) setActiveGuideId(firstMatch.id);
              }}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[var(--page-surface)] text-zinc-950 dark:text-zinc-50 shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 max-w-2xl">
        <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
          Guides &amp; Field Notes · Fasae Olamiposi
        </p>
        <h1 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-tight text-zinc-950 dark:text-zinc-50 [text-wrap:balance]">
          Practical AI workflows, short-form frameworks &amp; web checklists.
        </h1>
      </div>

      {/* Two-Column Guide Selector + Full Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left List */}
        <div className="lg:col-span-4 space-y-3">
          {visibleGuides.map((guide) => {
            const active = guide.id === activeGuide.id;
            return (
              <button
                key={guide.id}
                type="button"
                onClick={() => setActiveGuideId(guide.id)}
                className={`w-full text-left p-5 rounded-2xl border transition-colors cursor-pointer ${
                  active
                    ? 'border-amber-500 bg-amber-500/10'
                    : 'border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] hover:border-zinc-300 dark:hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-1.5">
                  <span className="font-medium text-amber-600 dark:text-amber-400">
                    {guide.category}
                  </span>
                  <span>{guide.readTime}</span>
                </div>
                <div className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
                  {guide.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Article Reader */}
        <article className="lg:col-span-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] p-6 sm:p-10 space-y-8">
          <div className="space-y-3 border-b border-zinc-200 dark:border-zinc-800 pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="font-medium text-amber-600 dark:text-amber-400">
                {activeGuide.topic}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeGuide.readTime}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 [text-wrap:balance]">
              {activeGuide.title}
            </h2>
            <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              {activeGuide.summary}
            </p>
          </div>

          <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {activeGuide.steps.map((step) => (
              <div key={step.heading} className="py-5 first:pt-0 space-y-2">
                <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                  {step.heading}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Copyable Practical Template Box */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-bg)] p-5 space-y-3">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                {activeGuide.templateTitle}
              </span>
              <button
                type="button"
                onClick={handleCopySnippet}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-200/60 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
              >
                {copiedPrompt ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Template</span>
                  </>
                )}
              </button>
            </div>
            <p className="font-mono text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
              {activeGuide.templateSnippet}
            </p>
          </div>

          {/* Bottom In-App Actions */}
          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onOpenChannel(activeGuide.channelPlatform)}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
            >
              <span>Explore {activeGuide.channelLabel}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() =>
                onStartProject(
                  `Project inquiry inspired by guide: "${activeGuide.title}".`
                )
              }
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-lg transition-colors cursor-pointer"
            >
              <span>Build With Me</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
