export type WorkCategory = 'all' | 'web' | 'ai' | 'content';
export type ChannelPlatform = 'youtube' | 'tiktok' | 'x';

export interface CaseStudy {
  id: string;
  title: string;
  category: Exclude<WorkCategory, 'all'>;
  categoryLabel: string;
  client: string;
  year: string;
  format: string;
  channel: string;
  highlightStat: string;
  image?: string;
  imageAlt?: string;
  summary: string;
  approach: string;
  deliverables: string[];
  metrics: { label: string; value: string }[];
  architectureHighlights: { label: string; detail: string }[];
}

export interface DesignPillar {
  number: string;
  title: string;
  description: string;
}

export interface WebPackage {
  id: string;
  name: string;
  timeline: string;
  turnaround: string;
  stack: string;
  scope: string;
  bestFor: string;
}

export interface GuideItem {
  id: string;
  topic: string;
  category: 'AI & @OlamzyAi' | 'Creator Growth' | 'Web Design';
  title: string;
  summary: string;
  channelPlatform: ChannelPlatform;
  channelLabel: string;
  readTime: string;
  templateTitle: string;
  templateSnippet: string;
  steps: { heading: string; detail: string }[];
}

export interface ChannelPost {
  id: string;
  platform: ChannelPlatform;
  title: string;
  format: string;
  durationOrLength: string;
  summary: string;
  keyTakeaways: string[];
}

export interface EstimatorOption {
  id: string;
  label: string;
  detail: string;
  daysImpact: number;
  deliverableNote: string;
}

export const HERO_IMAGE = '/assets/aistudio/file_00000000e078820e85d05a5d11ac6fc2_4329b299.png';
export const FOUNDER_SECONDARY_IMAGE = '/assets/aistudio/Screenshot_2026-12-04_130706_3372dc2c.jpg';
export const MEDIA_KIT_BANNER_IMAGE = '/src/assets/images/media_kit_dubai_skyline_1796907615683.jpg';
export const CREATOR_MEDIA_VIDEO_SRC: string | null = null;

export const CONTACT_INFO = {
  name: 'Fasae Olamiposi',
  city: 'Akure, Nigeria',
  email: 'fasaeolamiposi57@gmail.com',
  whatsappDisplay: '+234 814 249 7435',
  whatsappRaw: '+2348142497435',
  whatsappUrl: 'https://wa.me/2348142497435',
};

export const SOCIAL_CHANNELS: {
  id: ChannelPlatform;
  name: string;
  handle: string;
  url: string;
  role: string;
  cadence: string;
  focus: string;
}[] = [
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@fasaeolamiposi',
    url: 'https://www.tiktok.com/@fasaeolamiposi',
    role: 'Short-form tech, web design & daily creator videos',
    cadence: '3–4 vertical reels weekly',
    focus: 'Fast 45–60s demos on smartphones, useful apps, AI tools, and UI craft.',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@OlamzyAi',
    url: 'https://www.youtube.com/@OlamzyAi',
    role: 'AI tools, practical tutorials & digital workflows',
    cadence: 'Weekly deep dives & Shorts',
    focus: 'Step-by-step walkthroughs on AI productivity, prompting, and building on the web.',
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    handle: '@Fasaeposi123',
    url: 'https://x.com/Fasaeposi123',
    role: 'Web design threads, tech notes & live updates',
    cadence: 'Daily build notes & breakdowns',
    focus: 'Visual before/after design notes, AI workflow prompts, and creator insights.',
  },
];

export const CHANNEL_POSTS: ChannelPost[] = [
  {
    id: 'yt-1',
    platform: 'youtube',
    title: 'How I Plan & Structure Modern Websites Faster Using AI',
    format: 'YouTube Tutorial · @OlamzyAi',
    durationOrLength: '08:40',
    summary:
      'Complete breakdown showing how to map out a client landing page, write clean section copy, and keep human design taste in control.',
    keyTakeaways: [
      'Start with a single clear conversion goal before generating layouts.',
      'Use strict spacing & typography rules to avoid generic templates.',
      'Test every button and inquiry flow on mobile first.',
    ],
  },
  {
    id: 'yt-2',
    platform: 'youtube',
    title: '5 Practical AI Workflows Every Student & Creator Can Use Today',
    format: 'YouTube Feature · @OlamzyAi',
    durationOrLength: '11:15',
    summary:
      'Hands-on demos covering note organization, script structuring, visual research, and rapid prototyping without paid bloat.',
    keyTakeaways: [
      'Turn rough voice notes into structured video outlines in 3 minutes.',
      'Verify facts and numbers manually before publishing.',
      'Build reusable prompt templates for recurring weekly tasks.',
    ],
  },
  {
    id: 'tt-1',
    platform: 'tiktok',
    title: 'Why Most Small Business Websites Lose Mobile Visitors in 5 Seconds',
    format: 'TikTok Reel · @fasaeolamiposi',
    durationOrLength: '00:52',
    summary:
      'Quick teardown of common layout mistakes—tiny tap targets, buried WhatsApp buttons, and cluttered headers—with immediate fixes.',
    keyTakeaways: [
      'Keep your primary call-to-action visible above the fold.',
      'Use clean contrast and readable font sizes on small screens.',
      'Limit navigation links to five clear items.',
    ],
  },
  {
    id: 'tt-2',
    platform: 'tiktok',
    title: '3 Free Tools I Use Before Starting Any Website Design Project',
    format: 'TikTok Reel · @fasaeolamiposi',
    durationOrLength: '00:46',
    summary:
      'Rapid walkthrough of color contrast checking, font pairing, and mobile viewport testing from Akure.',
    keyTakeaways: [
      'Pair one expressive display font with one crisp body font.',
      'Check dark and light mode legibility side by side.',
      'Keep image aspect ratios consistent across cards.',
    ],
  },
  {
    id: 'x-1',
    platform: 'x',
    title: 'Thread: 6 Things I Learned Designing Creator & Brand Hubs',
    format: 'X Thread · @Fasaeposi123',
    durationOrLength: '6-part breakdown',
    summary:
      'Short lessons on keeping personal brand websites fast, direct, and centered around real contact routes.',
    keyTakeaways: [
      'Lead with your real name, city, and core skill immediately.',
      'Showcase 3–5 strong works instead of 20 filler thumbnails.',
      'Make WhatsApp and email booking effortless.',
    ],
  },
  {
    id: 'x-2',
    platform: 'x',
    title: 'Daily Build Log: Turning Prompts Into Real Production Interfaces',
    format: 'X Post · @Fasaeposi123',
    durationOrLength: 'Build note',
    summary:
      'Reflections on moving beyond toy demos to build websites clients actually use to win trust and book leads.',
    keyTakeaways: [
      'Design systems beat one-off tweaks every time.',
      'Every clickable element must lead to a thoughtful destination.',
      'Clean code makes client updates fast.',
    ],
  },
];

export const HERO_COPY = {
  design: {
    kicker: 'Akure, Nigeria · Website Designer & AI Creator',
    headline: 'Modern websites & practical AI storytelling.',
    lead: 'I design fast, mobile-ready websites for businesses, founders, and creators—while sharing AI workflows and tech breakdowns with 5K+ viewers across YouTube (@OlamzyAi), TikTok, and X.',
    primaryCta: 'Explore Web Design',
    secondaryCta: 'Start a Project',
    portraitCaption: 'Fasae Olamiposi · Akure, Nigeria',
  },
  creator: {
    kicker: '@OlamzyAi & @fasaeolamiposi · 5K+ Viewers',
    headline: 'Clear tech demos & brand storytelling that convert.',
    lead: 'Combining hands-on web design skill with short-form video creation to showcase AI tools, apps, and digital products for an engaged tech-forward audience.',
    primaryCta: 'Explore Channels',
    secondaryCta: 'Book Collaboration',
    portraitCaption: 'Creator & Web Studio · Akure, Ondo State',
  },
} as const;

export const HERO_METRICS = [
  {
    value: '5K+',
    label: 'Cross-Platform Viewers',
    context: 'Growing audience across TikTok, YouTube & X',
  },
  {
    value: 'Akure',
    label: 'Nigeria Studio Base',
    context: 'Serving clients locally & remotely worldwide',
  },
  {
    value: 'Web & AI',
    label: 'Core Craft',
    context: 'Custom website design + @OlamzyAi tutorials',
  },
  {
    value: '24–48h',
    label: 'Direct Desk Response',
    context: 'Fast reply on WhatsApp & email inquiries',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'creator-portfolio-architecture',
    title: 'Creator Hub & Personal Brand Website Architecture',
    category: 'web',
    categoryLabel: 'Website Design',
    client: 'Personal Brand & Media Showcase',
    year: '2026',
    format: 'Responsive Web App',
    channel: 'Desktop & Mobile',
    highlightStat: 'Custom UI/UX',
    image: '/src/assets/images/work_ai_studio_1796907615426.jpg',
    imageAlt: 'Minimalist studio workstation with laptop, cinema camera, and microphone',
    summary:
      'Clean editorial portfolio layout combining high-contrast typography, interactive project filtering, package selectors, and instant WhatsApp lead capture.',
    approach:
      'Designed around clear visual hierarchy and fast mobile navigation so prospective clients and agencies can evaluate services and send a brief in under 60 seconds.',
    deliverables: [
      'Responsive landing page optimized for mobile & desktop',
      'Interactive case study pages & project brief flow',
      'Direct WhatsApp & email conversion integration',
    ],
    metrics: [
      { label: 'Viewport Fit', value: '100%' },
      { label: 'Core Pages', value: '5' },
      { label: 'Theme Modes', value: 'Dark / Light' },
      { label: 'Delivery Target', value: '7 Days' },
    ],
    architectureHighlights: [
      { label: 'Navigation System', detail: 'Single-row sticky header with zero-clutter 3-zone balance.' },
      { label: 'Typography Scale', detail: 'Bricolage Grotesque display headlines paired with DM Sans body prose.' },
      { label: 'Lead Capture', detail: 'Pre-filled project scope builder routed straight to the booking desk.' },
    ],
  },
  {
    id: 'olamzy-ai-workflows',
    title: 'Practical AI Tools & Productivity Breakdowns',
    category: 'ai',
    categoryLabel: 'AI & @OlamzyAi',
    client: 'YouTube (@OlamzyAi)',
    year: '2026',
    format: 'Video Tutorials & Guides',
    channel: 'YouTube & TikTok',
    highlightStat: '5K+ Viewers',
    image: '/src/assets/images/work_smart_flagship_1796907616901.jpg',
    imageAlt: 'Flagship smartphone and camera lens resting on dark basalt stone',
    summary:
      'Step-by-step demonstrations showing students, creators, and small business owners how to use modern AI tools for writing, design, and daily execution.',
    approach:
      'Stripped away technical jargon to focus on real prompts, screen-recorded demos, and actionable workflows viewers can test immediately on phone or laptop.',
    deliverables: [
      'Focused short-form reels & YouTube walkthroughs',
      'Clear on-screen step-by-step tool annotations',
      'Cross-platform distribution to TikTok & X',
    ],
    metrics: [
      { label: 'Viewer Reach', value: '5K+' },
      { label: 'Channels', value: '3' },
      { label: 'Format', value: 'Short + Long' },
      { label: 'Focus', value: 'AI Tools' },
    ],
    architectureHighlights: [
      { label: 'Hook Structure', detail: 'Outcome demonstrated in the first 3 seconds with crisp screen clarity.' },
      { label: 'Step Breakdown', detail: 'Repeatable templates viewers can copy directly into their workflow.' },
      { label: 'Cross-Channel Sync', detail: 'Long-form tutorials on @OlamzyAi paired with fast TikTok recaps.' },
    ],
  },
  {
    id: 'business-landing-conversion',
    title: 'Small Business Landing Page & WhatsApp Funnel',
    category: 'web',
    categoryLabel: 'Website Design',
    client: 'Service & Retail Brands',
    year: '2026',
    format: 'Conversion Website',
    channel: 'Web & Mobile',
    highlightStat: 'Fast Lead Flow',
    image: '/src/assets/images/work_cockpit_tech_1796907615806.jpg',
    imageAlt: 'Clean digital display interface with high-contrast typography and controls',
    summary:
      'Focused single-page business websites engineered for Nigerian and global service brands that rely on fast trust-building and direct WhatsApp booking.',
    approach:
      'Structured above-the-fold clarity, clear service packages, and zero-friction mobile buttons so visitors move smoothly from discovery to inquiry.',
    deliverables: [
      'Custom responsive layout & mobile-first menu',
      'Interactive service selector & inquiry page',
      'SEO metadata & clean social preview cards',
    ],
    metrics: [
      { label: 'Mobile Friendly', value: 'Yes' },
      { label: 'Lead Channels', value: 'WA + Email' },
      { label: 'Turnaround', value: '5–7 Days' },
      { label: 'Support', value: 'Launch Setup' },
    ],
    architectureHighlights: [
      { label: 'Offer Clarity', detail: 'Headline + core value + primary CTA visible immediately on mobile.' },
      { label: 'Package Matrix', detail: 'Interactive tier comparison with zero hidden surprises.' },
      { label: 'Direct Desk', detail: 'One-tap phone/email copy and structured brief preparation.' },
    ],
  },
  {
    id: 'short-form-tech-reels',
    title: 'Short-Form Tech, App & Gadget Spotlight Reels',
    category: 'content',
    categoryLabel: 'Tech Content',
    client: 'TikTok (@fasaeolamiposi)',
    year: '2026',
    format: 'Vertical Video (9:16)',
    channel: 'TikTok & X',
    highlightStat: 'Mobile-First',
    summary:
      'Crisp vertical videos introducing useful apps, smart creator workflows, and tech tips tailored for young founders, students, and digital creators.',
    approach:
      'Led with a direct 3-second visual hook, tight pacing, and clear captions so viewers grasp the value even when watching on mute.',
    deliverables: [
      'Vertical 9:16 edited video ready for TikTok & Reels',
      'Companion summary thread on X (@Fasaeposi123)',
      'Clean call-to-action directing traffic to project links',
    ],
    metrics: [
      { label: 'Aspect Ratio', value: '9:16' },
      { label: 'Primary Hub', value: 'TikTok' },
      { label: 'Community', value: '5K+' },
      { label: 'Hook Window', value: '3s' },
    ],
    architectureHighlights: [
      { label: 'Visual Pacing', detail: 'Tight cuts removing dead air to keep completion rates high.' },
      { label: 'Subtitle Hierarchy', detail: 'High-contrast captions timed cleanly for mobile viewing.' },
      { label: 'Actionable Takeaway', detail: 'Every reel ends with one concrete app or workflow step.' },
    ],
  },
  {
    id: 'ai-web-prototyping',
    title: 'Rapid Web Prototyping with Modern AI Tooling',
    category: 'ai',
    categoryLabel: 'AI & @OlamzyAi',
    client: 'Design & Build Workflow',
    year: '2026',
    format: 'Technical Guide',
    channel: 'YouTube & Web',
    highlightStat: '2x Faster Build',
    summary:
      'Combining clean UI structure with AI-assisted iteration to move client concepts from rough sketch to live responsive webpage in days instead of weeks.',
    approach:
      'Uses structured layout grids, strict typography rules, and component modularity so speed never comes at the expense of clean visual craft.',
    deliverables: [
      'Wireframe & visual direction alignment',
      'Responsive React/web implementation',
      'Clean handoff ready for custom domains',
    ],
    metrics: [
      { label: 'Prototype Time', value: '48h' },
      { label: 'Responsive', value: 'All Screens' },
      { label: 'Code Quality', value: 'Clean TS' },
      { label: 'Updates', value: 'Modular' },
    ],
    architectureHighlights: [
      { label: 'Design Constitution', detail: 'Strict contrast, zero pill clutter, and balanced split layouts.' },
      { label: 'Component Reuse', detail: 'Modular React components for fast future additions.' },
      { label: 'Production Build', detail: 'Verified TypeScript compilation and clean bundle output.' },
    ],
  },
];

export const DESIGN_PILLARS: DesignPillar[] = [
  {
    number: '01',
    title: 'Mobile-First Speed & Clean Typography',
    description:
      'Most visitors browse from smartphones—every website is designed for crisp readability, generous spacing, and fast loading on mobile networks.',
  },
  {
    number: '02',
    title: 'Clear Positioning & Conversion Flow',
    description:
      'Replacing cluttered templates with focused messaging, structured service breakdowns, and direct WhatsApp or brief booking buttons.',
  },
  {
    number: '03',
    title: 'AI-Enhanced Design & Content Systems',
    description:
      'Applying practical AI workflows from @OlamzyAi to craft sharper copy, structured layouts, and consistent brand visuals quickly.',
  },
  {
    number: '04',
    title: 'Built to Grow With Your Brand',
    description:
      'Clean, modular structure so you can easily add new case studies, client testimonials, product pages, or media embeds as you scale.',
  },
];

export const WEB_PACKAGES: WebPackage[] = [
  {
    id: 'portfolio-hub',
    name: 'Creator & Personal Portfolio',
    timeline: '5–7 business days',
    turnaround: 'Fast Launch',
    stack: 'Responsive Modern Web',
    scope: 'Hero intro, selected work showcase, social hub, media kit snapshot & WhatsApp contact integration.',
    bestFor: 'Creators, freelancers, consultants & personal brands building authority online.',
  },
  {
    id: 'business-site',
    name: 'Business & Brand Website',
    timeline: '7–10 business days',
    turnaround: 'Multi-Section Build',
    stack: 'Responsive Web + Forms',
    scope: 'Service architecture, visual showcase, FAQ/process breakdown, interactive brief page & SEO metadata.',
    bestFor: 'Growing companies, studios & service businesses ready to look credible and capture leads.',
  },
  {
    id: 'landing-page',
    name: 'Product Launch Landing Page',
    timeline: '3–5 business days',
    turnaround: 'Rapid Sprint',
    stack: 'Conversion-Focused UI',
    scope: 'Single focused offer page with clear benefits, proof strip, interactive estimator & CTA funnel.',
    bestFor: 'Digital products, courses, apps & time-sensitive marketing campaigns.',
  },
  {
    id: 'redesign-audit',
    name: 'Website Redesign & Refresh',
    timeline: '4–6 business days',
    turnaround: 'Visual Upgrade',
    stack: 'UI/UX Overhaul',
    scope: 'Transforming outdated or slow layouts into a modern dark/light responsive interface with cleaner navigation.',
    bestFor: 'Existing websites that need stronger visual trust and better mobile usability.',
  },
];

export const GUIDES_LIST: GuideItem[] = [
  {
    id: 'guide-ai-workflow',
    topic: 'AI Workflows · @OlamzyAi',
    category: 'AI & @OlamzyAi',
    title: 'Using AI Tools to Plan Content & Design Faster',
    summary: 'Practical walkthrough on structuring prompts, organizing scripts, and accelerating creative output without losing human voice.',
    channelPlatform: 'youtube',
    channelLabel: 'YouTube (@OlamzyAi)',
    readTime: '3 min read',
    templateTitle: 'Copyable Website Brief Prompt',
    templateSnippet:
      'Act as a senior product copywriter. Audience: [target buyers]. Goal: [book WhatsApp call / sell offer]. Write a 10-word hero headline, 2-sentence lead, and 3 concrete deliverables without buzzwords.',
    steps: [
      {
        heading: '01. Define the Audience & Single Outcome',
        detail: 'Before opening any AI tool, write one sentence specifying who the page or video is for and the exact action they should take next.',
      },
      {
        heading: '02. Feed Real Constraints, Not Vague Prompts',
        detail: 'Provide your real location, pricing model, channel handles, and tone rules so generated drafts stay grounded and human.',
      },
      {
        heading: '03. Edit for Rhythm & Mobile Legibility',
        detail: 'Cut filler sentences by half, verify every claim against real facts, and preview everything on a phone screen before publishing.',
      },
    ],
  },
  {
    id: 'guide-short-form',
    topic: 'Creator Growth · @fasaeolamiposi',
    category: 'Creator Growth',
    title: 'Structuring Short Tech Videos That Hold Attention',
    summary: 'How to frame a 3-second hook, keep pacing tight, and turn casual viewers into active followers on TikTok.',
    channelPlatform: 'tiktok',
    channelLabel: 'TikTok (@fasaeolamiposi)',
    readTime: '3 min read',
    templateTitle: '45-Second Reel Script Skeleton',
    templateSnippet:
      '[0–3s] Show final result or core mistake. [4–18s] Demonstrate step 1 and 2 visually on screen. [19–35s] Explain why it saves time or money. [36–45s] Direct CTA to link or follow.',
    steps: [
      {
        heading: '01. Show the Result in Frame One',
        detail: 'Start with the finished website, app screen, or practical problem solved immediately—never with a slow intro greeting.',
      },
      {
        heading: '02. One Visual Change Every 2–3 Seconds',
        detail: 'Alternate between close-ups, screen demos, and clean captions so viewers watching without sound stay locked in.',
      },
      {
        heading: '03. Close With a Clear Next Step',
        detail: 'Point viewers to a single destination—your YouTube breakdown on @OlamzyAi or your portfolio booking desk.',
      },
    ],
  },
  {
    id: 'guide-web-basics',
    topic: 'Web Design · @Fasaeposi123',
    category: 'Web Design',
    title: 'What Every Modern Portfolio Website Needs Before Launch',
    summary: 'Clear headline positioning, real contact paths, fast mobile buttons, and focused work samples.',
    channelPlatform: 'x',
    channelLabel: 'X (@Fasaeposi123)',
    readTime: '4 min read',
    templateTitle: 'Pre-Launch 5-Point Quality Check',
    templateSnippet:
      '1. Name, city & craft clear in 5s. 2. All internal pages open cleanly with back navigation. 3. Tap targets >= 44px on mobile. 4. Contrast verified in dark & light themes. 5. WhatsApp & email tested.',
    steps: [
      {
        heading: '01. Above-the-Fold Clarity',
        detail: 'Visitors should know your name, city, what you build, and how to reach you within 5 seconds of landing.',
      },
      {
        heading: '02. Frictionless Mobile Actions',
        detail: 'Every button—WhatsApp, email copy, or brief form—must have generous tap targets and work smoothly on small screens.',
      },
      {
        heading: '03. Focused Proof Over Clutter',
        detail: 'Three to five strong projects with clear context and outcomes convert far better than twenty unorganized screenshots.',
      },
    ],
  },
];

export const AUDIENCE_BREAKDOWN = [
  { segment: 'Tech & AI Curious Learners', share: 45, note: 'Viewers following @OlamzyAi tutorials & tool demos' },
  { segment: 'Creators & Freelancers', share: 28, note: 'Young builders exploring web design & digital skills' },
  { segment: 'Founders & Small Businesses', share: 17, note: 'Brands looking for websites & digital presence' },
  { segment: 'General Tech Audience', share: 10, note: 'App recommendations & daily tech highlights' },
];

export const ESTIMATOR_OPTIONS: EstimatorOption[] = [
  {
    id: 'custom-copy',
    label: 'Conversion Copywriting & Positioning',
    detail: 'Structured headlines, service descriptions, and clear CTAs written for your audience',
    daysImpact: 2,
    deliverableNote: 'Full page copywriting',
  },
  {
    id: 'dark-light',
    label: 'Dual Dark & Light Theme Switch',
    detail: 'Polished obsidian dark and clean light surfaces tailored to your brand colors',
    daysImpact: 1,
    deliverableNote: 'Dual theme support',
  },
  {
    id: 'promo-video',
    label: 'Launch Showcase Video (@fasaeolamiposi / @OlamzyAi)',
    detail: 'Short-form vertical demo video spotlighting your website, app, or AI product',
    daysImpact: 2,
    deliverableNote: 'Short-form launch video',
  },
  {
    id: 'whatsapp-funnel',
    label: 'Interactive Brief & WhatsApp Booking Flow',
    detail: 'Custom inquiry desk + structured WhatsApp lead routing',
    daysImpact: 1,
    deliverableNote: 'Lead capture & WhatsApp flow',
  },
];

export const VENTURES = [
  {
    period: 'Web Studio · Akure & Remote',
    name: 'Website Design & UI Systems',
    role: 'Website Designer',
    summary:
      'Crafting clean, responsive websites, creator portfolios, and landing pages engineered for clarity and mobile conversion.',
  },
  {
    period: 'YouTube · @OlamzyAi',
    name: 'OlamzyAI Tutorials & Demos',
    role: 'AI Content Creator',
    summary:
      'Breaking down practical AI tools, automation ideas, and digital productivity workflows for everyday creators and builders.',
  },
  {
    period: 'TikTok & X · 5K+ Viewers',
    name: 'Short-Form Tech & Creator Media',
    role: 'Digital Creator',
    summary:
      'Sharing concise tech tips, design insights, and product spotlights across @fasaeolamiposi and @Fasaeposi123.',
  },
];
