import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Mail, MessageCircle } from 'lucide-react';
import {
  CONTACT_INFO,
  FOUNDER_SECONDARY_IMAGE,
  SOCIAL_CHANNELS,
  VENTURES,
  type ChannelPlatform,
} from '../data/portfolioData';
import { MediaFrame } from '../components/MediaFrame';
import { Tilt3DCard } from '../components/Tilt3DCard';

interface AboutPageProps {
  onBackHome: () => void;
  onOpenChannel: (platform: ChannelPlatform) => void;
  onStartProject: () => void;
}

export function AboutPage({
  onBackHome,
  onOpenChannel,
  onStartProject,
}: AboutPageProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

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
          About &amp; Ventures · {CONTACT_INFO.city}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-5">
          <div className="rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 aspect-[4/3] bg-zinc-900">
            <MediaFrame
              src={FOUNDER_SECONDARY_IMAGE}
              alt="Black and white candid outdoor portrait of Fasae Olamiposi"
              title="Fasae Olamiposi"
              className="w-full h-full"
              imgClassName="w-full h-full object-cover object-top"
            />
          </div>
        </div>
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
            About Fasae Olamiposi · {CONTACT_INFO.city}
          </p>
          <h1 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-tight text-zinc-950 dark:text-zinc-50 [text-wrap:balance]">
            Building websites &amp; sharing practical AI tools from Akure.
          </h1>
          <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            Based in Akure, Nigeria, I design modern websites for growing brands and run @OlamzyAi and @fasaeolamiposi—turning practical AI workflows and clean web craft into real digital results for clients and a growing community of 5K+ viewers.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {SOCIAL_CHANNELS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => onOpenChannel(ch.id)}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:border-amber-500 transition-colors cursor-pointer"
              >
                <span>{ch.name}</span>
                <span className="font-mono text-amber-600 dark:text-amber-400">
                  {ch.handle}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {VENTURES.map((venture) => (
          <Tilt3DCard key={venture.name} className="h-full">
            <div
              className="h-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] p-6 space-y-3"
            >
              <div className="text-xs font-medium text-amber-600 dark:text-amber-400">
                {venture.period}
              </div>
              <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                {venture.name}
              </h2>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {venture.role}
              </div>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 pt-1">
                {venture.summary}
              </p>
            </div>
          </Tilt3DCard>
        ))}
      </div>

      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50">
            Ready to start a website or campaign?
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Reach out directly via WhatsApp or email, or configure your project brief.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => handleCopyEmail(CONTACT_INFO.email)}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 cursor-pointer"
          >
            {copiedEmail ? <Check className="w-4 h-4 text-amber-500" /> : <Mail className="w-4 h-4 text-zinc-500" />}
            <span>{copiedEmail ? 'Copied' : CONTACT_INFO.email}</span>
          </button>
          <a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 hover:border-amber-500 transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-amber-500" aria-hidden="true" />
            <span className="font-mono tabular-nums">
              {CONTACT_INFO.whatsappDisplay}
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={onStartProject}
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-lg transition-colors cursor-pointer"
          >
            <span>Open Booking Page</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
