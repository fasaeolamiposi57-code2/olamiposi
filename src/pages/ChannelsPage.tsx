import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ExternalLink,
  Mail,
  MessageCircle,
  Play,
} from 'lucide-react';
import {
  CHANNEL_POSTS,
  CONTACT_INFO,
  HERO_IMAGE,
  SOCIAL_CHANNELS,
  type ChannelPlatform,
} from '../data/portfolioData';
import { MediaFrame } from '../components/MediaFrame';
import { Tilt3DCard } from '../components/Tilt3DCard';

interface ChannelsPageProps {
  initialPlatform: ChannelPlatform;
  onBackHome: () => void;
  onBookCollab: (scope: string) => void;
}

export function ChannelsPage({
  initialPlatform,
  onBackHome,
  onBookCollab,
}: ChannelsPageProps) {
  const [activePlatform, setActivePlatform] =
    useState<ChannelPlatform>(initialPlatform);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  const activeChannel = useMemo(
    () =>
      SOCIAL_CHANNELS.find((ch) => ch.id === activePlatform) ??
      SOCIAL_CHANNELS[0],
    [activePlatform]
  );

  const posts = useMemo(
    () => CHANNEL_POSTS.filter((post) => post.platform === activePlatform),
    [activePlatform]
  );

  const activePost = useMemo(
    () => posts.find((p) => p.id === selectedPostId) ?? posts[0],
    [posts, selectedPostId]
  );

  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappRaw.replace(/[^0-9]/g, '')}`;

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

        {/* Channel Switcher Tabs */}
        <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
          {SOCIAL_CHANNELS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => {
                setActivePlatform(ch.id);
                setSelectedPostId(null);
              }}
              className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                activePlatform === ch.id
                  ? 'bg-[var(--page-surface)] text-zinc-950 dark:text-zinc-50 shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
              }`}
            >
              {ch.name} ({ch.handle})
            </button>
          ))}
        </div>
      </div>

      {/* All Social Media Platforms Directory (Clickable Direct Platform Links) */}
      <section className="space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
            Official Social Media Platforms · {CONTACT_INFO.name}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 [text-wrap:balance]">
            Connect on any platform you prefer.
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SOCIAL_CHANNELS.map((channel) => (
            <Tilt3DCard key={channel.id} className="h-full">
              <a
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="h-full group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] p-5 flex flex-col justify-between space-y-4 hover:border-amber-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-amber-600 dark:text-amber-400">
                      {channel.name}
                    </span>
                    <ExternalLink
                      className="w-3.5 h-3.5 text-zinc-400 group-hover:text-amber-500 transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                    {channel.handle}
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {channel.role}
                  </p>
                </div>
                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-semibold text-zinc-800 dark:text-zinc-200 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                  <span>Open {channel.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
              </a>
            </Tilt3DCard>
          ))}

          <Tilt3DCard className="h-full">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-full group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] p-5 flex flex-col justify-between space-y-4 hover:border-amber-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-amber-600 dark:text-amber-400">
                    WhatsApp
                  </span>
                  <MessageCircle
                    className="w-3.5 h-3.5 text-zinc-400 group-hover:text-amber-500 transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <div className="font-mono text-base font-bold tabular-nums text-zinc-950 dark:text-zinc-50">
                  {CONTACT_INFO.whatsappDisplay}
                </div>
                <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Direct WhatsApp desk for website builds, pricing &amp; brand inquiries.
                </p>
              </div>
              <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-semibold text-zinc-800 dark:text-zinc-200 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
            </a>
          </Tilt3DCard>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400 pt-1">
          <span>Prefer email?</span>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="inline-flex items-center gap-1.5 font-medium text-zinc-800 dark:text-zinc-200 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{CONTACT_INFO.email}</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Channel Header Profile Card */}
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-3">
          <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 aspect-[4/3] bg-zinc-900">
            <MediaFrame
              src={HERO_IMAGE}
              alt={`${CONTACT_INFO.name} creator profile`}
              title={activeChannel.handle}
              className="w-full h-full"
              imgClassName="w-full h-full object-cover object-top"
            />
          </div>
        </div>
        <div className="lg:col-span-9 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
                {activeChannel.name} Channel Hub · {CONTACT_INFO.city}
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 mt-1">
                {activeChannel.handle}
              </h2>
            </div>
            <div className="text-right">
              <div className="font-mono text-2xl font-semibold tabular-nums text-zinc-950 dark:text-zinc-50">
                5K+ Viewers
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                {activeChannel.cadence}
              </div>
            </div>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-2xl">
            {activeChannel.focus}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={activeChannel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-lg transition-colors"
            >
              <span>Visit {activeChannel.name} ({activeChannel.handle})</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() =>
                onBookCollab(
                  `Channel feature inquiry for ${activeChannel.name} (${activeChannel.handle}).`
                )
              }
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-zinc-300 dark:border-zinc-700 hover:border-zinc-900 dark:hover:border-zinc-400 text-zinc-900 dark:text-zinc-100 rounded-lg transition-colors cursor-pointer"
            >
              <span>Book Feature on {activeChannel.name}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Featured Content Breakdown inside App */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-3">
          <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
            Featured {activeChannel.name} Releases
          </h2>
          {posts.map((post) => {
            const active = post.id === activePost.id;
            return (
              <button
                key={post.id}
                type="button"
                onClick={() => setSelectedPostId(post.id)}
                className={`w-full text-left p-5 rounded-2xl border transition-colors cursor-pointer ${
                  active
                    ? 'border-amber-500 bg-amber-500/10'
                    : 'border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] hover:border-zinc-300 dark:hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-1.5">
                  <span className="font-medium text-amber-600 dark:text-amber-400">
                    {post.format}
                  </span>
                  <span className="font-mono tabular-nums">{post.durationOrLength}</span>
                </div>
                <div className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
                  {post.title}
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
            <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <Play className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
              <span className="font-medium text-amber-600 dark:text-amber-400">
                {activePost.format}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{activePost.durationOrLength}</span>
            </div>
            <a
              href={activeChannel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-amber-600 dark:text-amber-400 hover:underline"
            >
              <span>Watch on {activeChannel.name}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50 [text-wrap:balance]">
              {activePost.title}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              {activePost.summary}
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              Episode / Thread Takeaways
            </div>
            <ul className="space-y-2.5">
              {activePost.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                >
                  <Check
                    className="w-4 h-4 mt-0.5 shrink-0 text-amber-600 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
