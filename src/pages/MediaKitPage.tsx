import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Copy } from 'lucide-react';
import {
  AUDIENCE_BREAKDOWN,
  CONTACT_INFO,
  ESTIMATOR_OPTIONS,
  MEDIA_KIT_BANNER_IMAGE,
  SOCIAL_CHANNELS,
  WEB_PACKAGES,
  type ChannelPlatform,
} from '../data/portfolioData';
import { MediaFrame } from '../components/MediaFrame';
import { Tilt3DCard } from '../components/Tilt3DCard';

interface MediaKitPageProps {
  onBackHome: () => void;
  onOpenChannel: (platform: ChannelPlatform) => void;
  onContinueToBooking: (
    packageId: string,
    addons: string[],
    scope: string
  ) => void;
}

export function MediaKitPage({
  onBackHome,
  onOpenChannel,
  onContinueToBooking,
}: MediaKitPageProps) {
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['custom-copy']);
  const [copiedKit, setCopiedKit] = useState(false);

  const activePackage = WEB_PACKAGES[0];

  const estimatorSummary = useMemo(() => {
    const chosen = ESTIMATOR_OPTIONS.filter((opt) =>
      selectedAddons.includes(opt.id)
    );
    const totalDays =
      5 + chosen.reduce((sum, item) => sum + item.daysImpact, 0);
    return { chosen, totalDays };
  }, [selectedAddons]);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const mediaKitSummaryText = [
    `MEDIA KIT — ${CONTACT_INFO.name}`,
    `Base: ${CONTACT_INFO.city}`,
    `Services: Website Designing, AI & Tech Content Creation`,
    `Audience: 5K+ Viewers across TikTok, YouTube & X`,
    `TikTok: @fasaeolamiposi`,
    `YouTube: @OlamzyAi`,
    `X (Twitter): @Fasaeposi123`,
    `WhatsApp: ${CONTACT_INFO.whatsappDisplay}`,
    `Email: ${CONTACT_INFO.email}`,
  ].join('\n');

  const handleCopyKit = async () => {
    try {
      await navigator.clipboard.writeText(mediaKitSummaryText);
      setCopiedKit(true);
      setTimeout(() => setCopiedKit(false), 2000);
    } catch {
      setCopiedKit(false);
    }
  };

  const handleSendToBooking = () => {
    const addonLines = estimatorSummary.chosen.map(
      (item) => `- ${item.label} (${item.deliverableNote})`
    );
    const scope = [
      `Base package: ${activePackage.name} (${activePackage.timeline})`,
      ...addonLines,
      `Estimated turnaround: ~${estimatorSummary.totalDays} business days`,
    ].join('\n');
    onContinueToBooking(activePackage.id, selectedAddons, scope);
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

        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          Creator Media Kit · {CONTACT_INFO.city}
        </span>
      </div>

      {/* Skyline Banner */}
      <Tilt3DCard intensity={4}>
        <div className="relative rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 aspect-[16/9] sm:aspect-[21/9]">
          <MediaFrame
            src={MEDIA_KIT_BANNER_IMAGE}
            alt="City horizon at twilight representing digital reach and connected tech"
            title="Creator Media Kit"
            className="w-full h-full"
            imgClassName="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20 flex flex-col justify-end p-6 sm:p-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-medium text-amber-400">
                  Creator Media Kit · 5K+ Viewers
                </p>
                <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                  Collaborate across TikTok, YouTube &amp; X—or launch your next website.
                </h1>
                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
                  Focused audience of builders, students, and digital businesses tuning in for AI workflows, tech tools, and modern web design.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyKit}
                className="self-start lg:self-auto min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-white/95 hover:bg-white text-zinc-950 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedKit ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
                    <span>Media Kit Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Media Kit Summary</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </Tilt3DCard>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-8">
          <Tilt3DCard intensity={5}>
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] p-6 sm:p-8 space-y-6">
            <div className="flex items-baseline justify-between">
              <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                Audience Interest Breakdown
              </h2>
              <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                5K+ Viewers
              </span>
            </div>

            <div className="space-y-4">
              {AUDIENCE_BREAKDOWN.map((item) => (
                <div key={item.segment} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-4 text-sm">
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">
                      {item.segment}
                    </span>
                    <span className="font-mono tabular-nums font-semibold text-amber-600 dark:text-amber-400">
                      {item.share}%
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full"
                      style={{ width: `${item.share}%` }}
                    />
                  </div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
            </div>
          </Tilt3DCard>

          <Tilt3DCard intensity={5}>
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                Creator Channels Showcase
              </h2>
              <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {SOCIAL_CHANNELS.map((channel) => (
                  <a
                    key={channel.name}
                    href={`#fasae/channels/${channel.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenChannel(channel.id);
                    }}
                    className="w-full text-left py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-1 group"
                  >
                    <div>
                      <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                        {channel.name}
                      </div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400">
                        {channel.role}
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-1 font-mono text-sm font-medium text-amber-600 dark:text-amber-400">
                      <span>{channel.handle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </Tilt3DCard>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
              Interactive Project Scope Builder
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Pair deliverables to estimate turnaround before opening the booking page.
            </p>
          </div>

          <div className="space-y-3">
            {ESTIMATOR_OPTIONS.map((option) => {
              const checked = selectedAddons.includes(option.id);
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => toggleAddon(option.id)}
                  aria-pressed={checked}
                  className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start gap-3.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                    checked
                      ? 'border-amber-500 bg-amber-500/10'
                      : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <span
                    className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                      checked
                        ? 'bg-amber-500 border-amber-500 text-zinc-950'
                        : 'border-zinc-300 dark:border-zinc-700'
                    }`}
                  >
                    {checked && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                  </span>
                  <div className="flex-1 space-y-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                        {option.label}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400 shrink-0">
                        {option.daysImpact > 0 ? `+${option.daysImpact}d` : 'Included'}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      {option.detail}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-5 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                Estimated Delivery Window
              </div>
              <div className="font-mono text-2xl font-semibold tabular-nums text-zinc-950 dark:text-zinc-50">
                {estimatorSummary.totalDays} business days
              </div>
            </div>
            <button
              type="button"
              onClick={handleSendToBooking}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Continue to Booking Page</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
