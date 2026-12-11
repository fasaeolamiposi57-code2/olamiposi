import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Layers,
  Mail,
  MessageCircle,
  Moon,
  Sun,
} from 'lucide-react';
import {
  CASE_STUDIES,
  CONTACT_INFO,
  CREATOR_MEDIA_VIDEO_SRC,
  FOUNDER_SECONDARY_IMAGE,
  HERO_COPY,
  HERO_IMAGE,
  HERO_METRICS,
  SOCIAL_CHANNELS,
  type CaseStudy,
} from './data/portfolioData';
import { TopBar } from './components/TopBar';
import { MediaFrame } from './components/MediaFrame';
import { CreatorStage3D } from './components/CreatorStage3D';
import { Tilt3DCard } from './components/Tilt3DCard';
import { ColorPickerControl } from './components/ColorPickerControl';
import {
  applyFullPageTheme,
  DEFAULT_ACCENT_HEX,
  DEFAULT_PAGE_BG_HEX,
  isDarkBackground,
  PAGE_THEMES,
  resolveThemeColors,
} from './utils/colorThemes';
import { WorkPage } from './pages/WorkPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { WebDesignPage } from './pages/WebDesignPage';
import { GuidesPage } from './pages/GuidesPage';
import { ChannelsPage } from './pages/ChannelsPage';
import { MediaKitPage } from './pages/MediaKitPage';
import { AboutPage } from './pages/AboutPage';
import { BookingPage } from './pages/BookingPage';
import { hashToRoute, routeToHash, type RouteState } from './utils/routes';

const HOME_DIRECTORY = [
  {
    index: '01',
    title: 'Selected Work & Case Studies',
    description:
      'Inspect website layouts, AI workflows, and creator case studies with full breakdowns.',
    href: '#fasae/work',
    cta: 'Open Work Page',
    route: { page: 'work' } as RouteState,
  },
  {
    index: '02',
    title: 'Website Design Studio',
    description:
      'Explore design pillars, responsive packages, and delivery timelines built in Akure.',
    href: '#fasae/web-design',
    cta: 'Open Web Design Page',
    route: { page: 'web-design' } as RouteState,
  },
  {
    index: '03',
    title: 'Guides & AI Workflows',
    description:
      'Step-by-step @OlamzyAi tutorials, short-form templates, and pre-launch checklists.',
    href: '#fasae/guides',
    cta: 'Open Guides Page',
    route: { page: 'guides' } as RouteState,
  },
  {
    index: '04',
    title: 'Media Kit & Creator Channels',
    description:
      'Audience insights (5K+ viewers), @fasaeolamiposi / @OlamzyAi feeds, and scope builder.',
    href: '#fasae/media-kit',
    cta: 'Open Media Kit Page',
    route: { page: 'media-kit' } as RouteState,
  },
];

export default function App() {
  const [pageBgHex, setPageBgHex] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('fasae_page_bg_hex');
      if (saved && /^#[0-9a-fA-F]{6}$/.test(saved)) return saved;
    }
    return DEFAULT_PAGE_BG_HEX;
  });
  const [explicitAccentHex, setExplicitAccentHex] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('fasae_page_accent_hex');
      if (saved && /^#[0-9a-fA-F]{6}$/.test(saved)) return saved;
    }
    return DEFAULT_ACCENT_HEX;
  });

  const resolvedTheme = resolveThemeColors(pageBgHex, explicitAccentHex);
  const isDark = resolvedTheme.isDark;

  const [route, setRoute] = useState<RouteState>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      return hashToRoute(window.location.hash);
    }
    return { page: 'home' };
  });
  const [heroPerspective, setHeroPerspective] = useState<'design' | 'creator'>('design');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    applyFullPageTheme(pageBgHex, explicitAccentHex);
    try {
      window.localStorage.setItem('fasae_page_bg_hex', pageBgHex);
      if (explicitAccentHex) {
        window.localStorage.setItem('fasae_page_accent_hex', explicitAccentHex);
      } else {
        window.localStorage.removeItem('fasae_page_accent_hex');
      }
    } catch {
      // Ignore storage errors
    }
  }, [pageBgHex, explicitAccentHex]);

  const handleSelectPageTheme = (
    nextBgHex: string,
    nextAccentHex?: string | null
  ) => {
    setPageBgHex(nextBgHex);
    setExplicitAccentHex(nextAccentHex ?? null);
  };

  const handleToggleDark = () => {
    if (isDarkBackground(pageBgHex)) {
      const lightPreset =
        PAGE_THEMES.find((t) => t.id === 'ivory') ?? PAGE_THEMES[5];
      handleSelectPageTheme(lightPreset.bgHex, lightPreset.accentHex);
    } else {
      const darkPreset = PAGE_THEMES[0];
      handleSelectPageTheme(darkPreset.bgHex, darkPreset.accentHex);
    }
  };

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#fasae');
    }

    const handleHashChange = () => {
      const parsed = hashToRoute(window.location.hash);
      setRoute(parsed);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (nextRoute: RouteState) => {
    const targetHash = routeToHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleCopyEmail = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const copy = HERO_COPY[heroPerspective];
  const featuredWork = CASE_STUDIES.slice(0, 3);

  const activeCaseStudy: CaseStudy | undefined =
    route.page === 'case-study'
      ? CASE_STUDIES.find((c) => c.id === route.studyId) ?? CASE_STUDIES[0]
      : undefined;

  return (
    <>
      <CreatorStage3D
        isDark={isDark}
        pageBgHex={resolvedTheme.pageBg}
        accentHex={resolvedTheme.accentHex}
        videoSrc={CREATOR_MEDIA_VIDEO_SRC}
        fallbackImageSrc={FOUNDER_SECONDARY_IMAGE}
        activePage={route.page}
      />
      <div
        id="top"
        className="relative z-10 min-h-screen bg-transparent text-zinc-900 dark:text-zinc-100 transition-colors duration-200 flex flex-col"
      >
        <TopBar currentPage={route.page} onNavigate={navigateTo} />

      <main className="flex-1">
        {route.page === 'work' ? (
          <WorkPage
            onBackHome={() => navigateTo({ page: 'home' })}
            onSelectStudy={(study) =>
              navigateTo({ page: 'case-study', studyId: study.id })
            }
            onStartProject={() => navigateTo({ page: 'book' })}
          />
        ) : route.page === 'case-study' && activeCaseStudy ? (
          <CaseStudyPage
            study={activeCaseStudy}
            onBackHome={() => navigateTo({ page: 'work' })}
            onSelectStudy={(study) =>
              navigateTo({ page: 'case-study', studyId: study.id })
            }
            onBookSimilar={(study) =>
              navigateTo({
                page: 'book',
                scope: `Reference project: "${study.title}" (${study.format}). Looking for a similar build.`,
              })
            }
          />
        ) : route.page === 'web-design' ? (
          <WebDesignPage
            onBackHome={() => navigateTo({ page: 'home' })}
            onConfigurePackage={(packageId, scope) =>
              navigateTo({ page: 'book', packageId, scope })
            }
          />
        ) : route.page === 'guides' ? (
          <GuidesPage
            initialGuideId={route.guideId}
            onBackHome={() => navigateTo({ page: 'home' })}
            onOpenChannel={(platform) =>
              navigateTo({ page: 'channels', platform })
            }
            onStartProject={(scope) => navigateTo({ page: 'book', scope })}
          />
        ) : route.page === 'channels' ? (
          <ChannelsPage
            initialPlatform={route.platform}
            onBackHome={() => navigateTo({ page: 'home' })}
            onBookCollab={(scope) => navigateTo({ page: 'book', scope })}
          />
        ) : route.page === 'media-kit' ? (
          <MediaKitPage
            onBackHome={() => navigateTo({ page: 'home' })}
            onOpenChannel={(platform) =>
              navigateTo({ page: 'channels', platform })
            }
            onContinueToBooking={(packageId, addons, scope) =>
              navigateTo({ page: 'book', packageId, addons, scope })
            }
          />
        ) : route.page === 'about' ? (
          <AboutPage
            onBackHome={() => navigateTo({ page: 'home' })}
            onOpenChannel={(platform) =>
              navigateTo({ page: 'channels', platform })
            }
            onStartProject={() => navigateTo({ page: 'book' })}
          />
        ) : route.page === 'book' ? (
          <BookingPage
            initialScope={route.scope}
            initialPackageId={route.packageId}
            initialAddons={route.addons}
            onBackHome={() => navigateTo({ page: 'home' })}
          />
        ) : (
          <>
            {/* HOME PAGE: Focused Editorial Hub linking out to separate pages */}
            <section className="max-w-[1200px] mx-auto px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
                  <div className="space-y-6">
                    <p className="text-xs sm:text-sm font-medium tracking-wide text-amber-600 dark:text-amber-400">
                      {copy.kicker}
                    </p>
                    <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-zinc-950 dark:text-zinc-50 [text-wrap:balance]">
                      {copy.headline}
                    </h1>
                    <p className="text-base sm:text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-[60ch]">
                      {copy.lead}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={
                          heroPerspective === 'creator'
                            ? '#fasae/channels/youtube'
                            : '#fasae/web-design'
                        }
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo(
                            heroPerspective === 'creator'
                              ? { page: 'channels', platform: 'youtube' }
                              : { page: 'web-design' }
                          );
                        }}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                      >
                        <span>{copy.primaryCta}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                      <a
                        href="#fasae/book"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo({ page: 'book' });
                        }}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium border border-zinc-300 dark:border-zinc-700 hover:border-zinc-900 dark:hover:border-zinc-400 text-zinc-900 dark:text-zinc-100 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                      >
                        <span>{copy.secondaryCta}</span>
                      </a>
                      <a
                        href="#fasae/about"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo({ page: 'about' });
                        }}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>About Fasae</span>
                      </a>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-500 dark:text-zinc-400">
                      {SOCIAL_CHANNELS.map((channel) => (
                        <a
                          key={channel.name}
                          href={`#fasae/channels/${channel.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            navigateTo({ page: 'channels', platform: channel.id });
                          }}
                          className="inline-flex items-center gap-1 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                        >
                          <span className="font-medium text-zinc-800 dark:text-zinc-200">
                            {channel.name}
                          </span>
                          <span>({channel.handle})</span>
                          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800/90 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Focus:</span>
                      </span>
                      <div className="inline-flex items-center p-0.5 rounded-lg bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                        <button
                          type="button"
                          onClick={() => setHeroPerspective('design')}
                          className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                            heroPerspective === 'design'
                              ? 'bg-[var(--page-surface)] text-zinc-950 dark:text-zinc-50 shadow-sm'
                              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                          }`}
                        >
                          Website Designer
                        </button>
                        <button
                          type="button"
                          onClick={() => setHeroPerspective('creator')}
                          className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                            heroPerspective === 'creator'
                              ? 'bg-[var(--page-surface)] text-zinc-950 dark:text-zinc-50 shadow-sm'
                              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                          }`}
                        >
                          AI Creator
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <ColorPickerControl
                        pageBgHex={resolvedTheme.pageBg}
                        accentHex={resolvedTheme.accentHex}
                        onSelectTheme={handleSelectPageTheme}
                        isDark={isDark}
                        onToggleDark={handleToggleDark}
                        variant="inline"
                      />

                      <button
                        type="button"
                        onClick={handleToggleDark}
                        className="inline-flex items-center gap-2 min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                        aria-label={isDark ? 'Switch to light alabaster theme' : 'Switch to dark obsidian theme'}
                      >
                        {isDark ? (
                          <>
                            <Sun className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                            <span>Alabaster Light</span>
                          </>
                        ) : (
                          <>
                            <Moon className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
                            <span>Obsidian Dark</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="relative h-full min-h-[420px] lg:min-h-[520px] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-900">
                    <MediaFrame
                      src={HERO_IMAGE}
                      alt="Fasae Olamiposi standing outside a dark grey modern building in formal white shirt and tie"
                      title={CONTACT_INFO.name}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover object-top"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-6">
                      <p className="text-xs font-medium text-zinc-200">
                        {copy.portraitCaption}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-y border-zinc-200 dark:border-zinc-800 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 dark:divide-zinc-800">
                {HERO_METRICS.map((metric) => (
                  <div key={metric.label} className="py-6 sm:px-6 first:pl-0 last:pr-0 space-y-1">
                    <div className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-zinc-950 dark:text-zinc-50">
                      {metric.value}
                    </div>
                    <div className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                      {metric.label}
                    </div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">
                      {metric.context}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Subtle Marquee Divider */}
            <div
              aria-hidden="true"
              className="overflow-hidden border-y border-zinc-200/80 dark:border-zinc-800/80 bg-[var(--page-bg-alt)]/85 py-3"
            >
              <div className="animate-marquee text-xs font-medium tracking-wider text-zinc-500 dark:text-zinc-400">
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex items-center gap-6 px-3 whitespace-nowrap">
                    <span>Fasae Olamiposi</span>
                    <span className="text-amber-500">·</span>
                    <span>Akure, Nigeria</span>
                    <span className="text-amber-500">·</span>
                    <span>Website Designing</span>
                    <span className="text-amber-500">·</span>
                    <span>YouTube @OlamzyAi</span>
                    <span className="text-amber-500">·</span>
                    <span>TikTok @fasaeolamiposi</span>
                    <span className="text-amber-500">·</span>
                    <span>X @Fasaeposi123</span>
                    <span className="text-amber-500">·</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Creator Media 3D Scroll-Following Stage Window */}
            <section className="max-w-[1200px] mx-auto px-6 pt-16 pb-4">
              <Tilt3DCard intensity={4}>
                <div className="relative rounded-2xl border border-zinc-200/80 dark:border-zinc-800/90 bg-[var(--page-window-glass)] p-8 sm:p-12 overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-7 space-y-5">
                      <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
                        Creator Media · {CONTACT_INFO.city}
                      </p>
                      <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 [text-wrap:balance]">
                        Short-form tech demos &amp; AI storytelling in motion.
                      </h2>
                      <p className="text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300 max-w-[58ch]">
                        Behind the Creator Media stage, the 3D canvas tracks your scroll across TikTok (@fasaeolamiposi), YouTube (@OlamzyAi), and X (@Fasaeposi123)—connecting 5K+ viewers with clear tech breakdowns and modern web builds.
                      </p>
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        {SOCIAL_CHANNELS.map((channel) => (
                          <a
                            key={channel.id}
                            href={channel.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-zinc-300/90 dark:border-zinc-700/90 bg-[var(--page-surface-glass)] text-zinc-900 dark:text-zinc-100 hover:border-amber-500 transition-colors"
                          >
                            <span>{channel.name}</span>
                            <span className="font-mono text-amber-600 dark:text-amber-400">
                              {channel.handle}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        ))}
                        <a
                          href="#fasae/media-kit"
                          onClick={(e) => {
                            e.preventDefault();
                            navigateTo({ page: 'media-kit' });
                          }}
                          className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-lg transition-colors"
                        >
                          <span>Open Media Kit</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>

                    <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                      <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800/90 bg-[var(--page-surface-glass)] p-5 space-y-1">
                        <div className="font-mono text-2xl font-semibold tabular-nums text-zinc-950 dark:text-zinc-50">
                          5K+
                        </div>
                        <div className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                          Active Viewers
                        </div>
                      </div>
                      <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800/90 bg-[var(--page-surface-glass)] p-5 space-y-1">
                        <div className="font-mono text-2xl font-semibold tabular-nums text-amber-600 dark:text-amber-400">
                          3 Platforms
                        </div>
                        <div className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                          TikTok · YouTube · X
                        </div>
                      </div>
                      <div className="col-span-2 rounded-xl border border-zinc-200/80 dark:border-zinc-800/90 bg-[var(--page-surface-glass)] p-5 flex items-center justify-between gap-4">
                        <div>
                          <div className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                            Creator Media &amp; Brand Spotlights
                          </div>
                          <div className="text-xs text-zinc-600 dark:text-zinc-400">
                            Scroll to explore the 3D Creator Media stage
                          </div>
                        </div>
                        <a
                          href="#fasae/channels/tiktok"
                          onClick={(e) => {
                            e.preventDefault();
                            navigateTo({ page: 'channels', platform: 'tiktok' });
                          }}
                          className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline whitespace-nowrap shrink-0"
                        >
                          View Channels
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </section>

            {/* Explore Separate Pages Directory */}
            <section className="max-w-[1200px] mx-auto px-6 py-16 space-y-8">
              <div className="space-y-2 max-w-xl">
                <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
                  Explore Dedicated Pages
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 [text-wrap:balance]">
                  Every discipline has its own focused page.
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {HOME_DIRECTORY.map((item) => (
                  <Tilt3DCard key={item.index} className="h-full">
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(item.route);
                      }}
                      className="h-full group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] p-6 flex flex-col justify-between space-y-6 hover:border-amber-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                    >
                      <div className="space-y-2">
                        <span className="font-mono text-xs tabular-nums text-amber-600 dark:text-amber-400">
                          {item.index}.
                        </span>
                        <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {item.description}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-medium text-zinc-800 dark:text-zinc-200">
                        <span>{item.cta}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
                      </div>
                    </a>
                  </Tilt3DCard>
                ))}
              </div>
            </section>

            {/* Compact Featured Highlights Preview (clicking goes to Case Study Pages or Full Work Page) */}
            <section className="max-w-[1200px] mx-auto px-6 pb-16 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
                    Featured Highlights
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                    Recent websites &amp; AI showcases.
                  </h2>
                </div>
                <a
                  href="#fasae/work"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo({ page: 'work' });
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-600 dark:text-amber-400 hover:underline whitespace-nowrap shrink-0"
                >
                  <span>View All Work</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {featuredWork.map((study) => (
                  <Tilt3DCard key={study.id} className="h-full">
                    <article
                      className="h-full group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] overflow-hidden hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors flex flex-col"
                    >
                      <a
                        href={`#fasae/work/${study.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo({ page: 'case-study', studyId: study.id });
                        }}
                        className="flex-1 flex flex-col"
                      >
                        {study.image && (
                          <div className="aspect-[4/3] w-full overflow-hidden border-b border-zinc-200 dark:border-zinc-800">
                            <MediaFrame
                              src={study.image}
                              alt={study.imageAlt ?? study.title}
                              title={study.title}
                              className="w-full h-full"
                              imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                            />
                          </div>
                        )}
                        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                              <span className="font-medium text-amber-600 dark:text-amber-400">
                                {study.categoryLabel}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">{study.highlightStat}</span>
                            </div>
                            <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                              {study.title}
                            </h3>
                          </div>
                          <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-medium text-zinc-700 dark:text-zinc-300">
                            <span>Read Case Study</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
                          </div>
                        </div>
                      </a>
                    </article>
                  </Tilt3DCard>
                ))}
              </div>
            </section>

            {/* Direct Collaboration Strip */}
            <section className="border-t border-zinc-200 dark:border-zinc-800">
              <div className="max-w-[1200px] mx-auto px-6 py-16">
                <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                  <div className="space-y-2 max-w-xl">
                    <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
                      Direct Desk · {CONTACT_INFO.city}
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 [text-wrap:balance]">
                      Need a modern website or want to collaborate on @OlamzyAi?
                    </h2>
                    <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
                      Message directly on WhatsApp, copy my email, or open the dedicated Booking Page to build your project brief.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleCopyEmail(CONTACT_INFO.email)}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {copiedEmail ? (
                        <Check className="w-4 h-4 text-amber-500" aria-hidden="true" />
                      ) : (
                        <Mail className="w-4 h-4 text-zinc-500" aria-hidden="true" />
                      )}
                      <span>
                        {copiedEmail ? 'Email Copied' : CONTACT_INFO.email}
                      </span>
                    </button>

                    <a
                      href={CONTACT_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:border-amber-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 text-amber-500" aria-hidden="true" />
                      <span className="font-mono tabular-nums">
                        {CONTACT_INFO.whatsappDisplay}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                    </a>

                    <a
                      href="#fasae/book"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo({ page: 'book' });
                      }}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-lg transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Open Booking Page</span>
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Quiet Editorial Footer linking across all separate pages */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <div>
            © {new Date().getFullYear()} {CONTACT_INFO.name} · {CONTACT_INFO.city}
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#fasae"
              onClick={(e) => {
                e.preventDefault();
                navigateTo({ page: 'home' });
              }}
              className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
            >
              Home
            </a>
            <a
              href="#fasae/work"
              onClick={(e) => {
                e.preventDefault();
                navigateTo({ page: 'work' });
              }}
              className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
            >
              Work
            </a>
            <a
              href="#fasae/web-design"
              onClick={(e) => {
                e.preventDefault();
                navigateTo({ page: 'web-design' });
              }}
              className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
            >
              Web Design
            </a>
            <a
              href="#fasae/guides"
              onClick={(e) => {
                e.preventDefault();
                navigateTo({ page: 'guides' });
              }}
              className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
            >
              Guides
            </a>
            <a
              href="#fasae/channels/youtube"
              onClick={(e) => {
                e.preventDefault();
                navigateTo({ page: 'channels', platform: 'youtube' });
              }}
              className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
            >
              Channels
            </a>
            <a
              href="#fasae/media-kit"
              onClick={(e) => {
                e.preventDefault();
                navigateTo({ page: 'media-kit' });
              }}
              className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
            >
              Media Kit
            </a>
            <a
              href="#fasae/about"
              onClick={(e) => {
                e.preventDefault();
                navigateTo({ page: 'about' });
              }}
              className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
            >
              About
            </a>
            <a
              href="#fasae/book"
              onClick={(e) => {
                e.preventDefault();
                navigateTo({ page: 'book' });
              }}
              className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
            >
              Book
            </a>
          </div>
        </div>
      </footer>
      </div>
      <ColorPickerControl
        pageBgHex={resolvedTheme.pageBg}
        accentHex={resolvedTheme.accentHex}
        onSelectTheme={handleSelectPageTheme}
        isDark={isDark}
        onToggleDark={handleToggleDark}
        variant="floating"
      />
    </>
  );
}
