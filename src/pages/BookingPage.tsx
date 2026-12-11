import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Copy, Mail, MessageCircle } from 'lucide-react';
import {
  CONTACT_INFO,
  ESTIMATOR_OPTIONS,
  WEB_PACKAGES,
} from '../data/portfolioData';

interface BookingPageProps {
  initialScope?: string;
  initialPackageId?: string;
  initialAddons?: string[];
  onBackHome: () => void;
}

export function BookingPage({
  initialScope = '',
  initialPackageId = WEB_PACKAGES[0].id,
  initialAddons = ['custom-copy'],
  onBackHome,
}: BookingPageProps) {
  const [selectedPackageId, setSelectedPackageId] = useState(initialPackageId);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(initialAddons);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [serviceType, setServiceType] = useState('Website Design');
  const [timeline, setTimeline] = useState('Within 2 weeks');
  const [notes, setNotes] = useState(initialScope);
  const [submitted, setSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState<'email' | 'summary' | null>(null);

  useEffect(() => {
    if (initialScope) setNotes(initialScope);
  }, [initialScope]);

  const activePackage = useMemo(
    () => WEB_PACKAGES.find((p) => p.id === selectedPackageId) ?? WEB_PACKAGES[0],
    [selectedPackageId]
  );

  const totalDays = useMemo(() => {
    const addonDays = ESTIMATOR_OPTIONS.filter((o) =>
      selectedAddons.includes(o.id)
    ).reduce((sum, item) => sum + item.daysImpact, 0);
    return 5 + addonDays;
  }, [selectedAddons]);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopy = async (key: 'email' | 'summary', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const compiledSummary = [
    `Client: ${name || 'Prospective Client'}${company ? ` (${company})` : ''}`,
    `Email: ${email}`,
    `Service: ${serviceType}`,
    `Selected Package: ${activePackage.name} (${activePackage.timeline})`,
    `Target Timeline: ${timeline}`,
    `Estimated Build Window: ${totalDays} business days`,
    notes ? `Notes: ${notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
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
          Direct Production Desk · {CONTACT_INFO.city}
        </span>
      </div>

      <div className="space-y-3 max-w-2xl">
        <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
          Project &amp; Collaboration Desk
        </p>
        <h1 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-tight text-zinc-950 dark:text-zinc-50 [text-wrap:balance]">
          Configure your website build or creator collaboration.
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive Package & Scope Builder */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] p-6 space-y-5">
            <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
              1. Select Base Package
            </h2>
            <div className="grid grid-cols-1 gap-2.5">
              {WEB_PACKAGES.map((pkg) => {
                const active = pkg.id === activePackage.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedPackageId(pkg.id)}
                    className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                      active
                        ? 'border-amber-500 bg-amber-500/10'
                        : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                        {pkg.name}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                        {pkg.timeline}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 space-y-2.5">
              <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                2. Optional Add-Ons
              </div>
              {ESTIMATOR_OPTIONS.map((option) => {
                const checked = selectedAddons.includes(option.id);
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => toggleAddon(option.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-colors flex items-start gap-3 cursor-pointer ${
                      checked
                        ? 'border-amber-500 bg-amber-500/10'
                        : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                        checked
                          ? 'bg-amber-500 border-amber-500 text-zinc-950'
                          : 'border-zinc-300 dark:border-zinc-700'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3" aria-hidden="true" />}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-zinc-950 dark:text-zinc-50">
                        <span>{option.label}</span>
                        <span className="font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                          +{option.daysImpact}d
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                Estimated Delivery
              </span>
              <span className="font-mono text-xl font-semibold tabular-nums text-zinc-950 dark:text-zinc-50">
                {totalDays} business days
              </span>
            </div>
          </div>

          {/* Direct Contact Card */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] p-6 space-y-3">
            <h3 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
              Direct Contact Details
            </h3>
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[42px] flex items-center justify-between px-3.5 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-sm hover:border-amber-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-amber-500" aria-hidden="true" />
                <span className="font-mono tabular-nums">{CONTACT_INFO.whatsappDisplay}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-600 dark:text-amber-400">
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </a>
            <button
              type="button"
              onClick={() => handleCopy('email', CONTACT_INFO.email)}
              className="w-full min-h-[42px] flex items-center justify-between px-3.5 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 truncate">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
                <span className="truncate">{CONTACT_INFO.email}</span>
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400 shrink-0 ml-2">
                {copiedKey === 'email' ? 'Copied' : 'Copy Email'}
              </span>
            </button>
          </div>
        </div>

        {/* Right: Project Brief Form & Confirmation */}
        <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface-glass)] p-6 sm:p-8">
          {submitted ? (
            <div className="space-y-6 py-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                    Project Brief Ready for {company || name}
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Send your brief directly on{' '}
                    <a
                      href={`${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(compiledSummary)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono font-medium text-amber-600 dark:text-amber-400 hover:underline"
                    >
                      {CONTACT_INFO.whatsappDisplay}
                    </a>{' '}
                    or copy the summary below.
                  </p>
                </div>
              </div>

              <pre className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-bg)] font-mono text-xs leading-relaxed text-zinc-800 dark:text-zinc-200 whitespace-pre-wrap">
                {compiledSummary}
              </pre>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(compiledSummary)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Brief on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('summary', compiledSummary)}
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-zinc-300 dark:border-zinc-700 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
                >
                  {copiedKey === 'summary' ? (
                    <>
                      <Check className="w-4 h-4 text-amber-500" />
                      <span>Brief Summary Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Brief Summary</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="min-h-[44px] px-5 py-2.5 text-sm font-medium border border-zinc-300 dark:border-zinc-700 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
                >
                  Edit Brief Details
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1">
                <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                  3. Submit Your Project Brief
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Selected: {activePackage.name} · Estimated {totalDays} business days
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Your Name *
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Adeola Ogunleye"
                    className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-[var(--page-bg)] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Brand / Business
                  </span>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Crestline Digital"
                    className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-[var(--page-bg)] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Email *
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@brand.com"
                    className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-[var(--page-bg)] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Service Category
                  </span>
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-[var(--page-bg)] text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="Website Design">Website Design</option>
                    <option value="Creator Portfolio Website">Creator Portfolio Website</option>
                    <option value="AI Content / @OlamzyAi Collab">AI Content / @OlamzyAi Collab</option>
                    <option value="TikTok Product Promo">TikTok Product Promo</option>
                    <option value="Website Redesign">Website Redesign</option>
                  </select>
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Target Timeline
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {['Urgent (3–5 days)', 'Within 2 weeks', 'Flexible'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setTimeline(opt)}
                      className={`min-h-[40px] px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                        timeline === opt
                          ? 'border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-300'
                          : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Project Scope &amp; Goals
                </span>
                <textarea
                  rows={5}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Describe the website you want built or the AI/tech product you want featured..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-[var(--page-bg)] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </label>

              <button
                type="submit"
                className="w-full min-h-[44px] px-5 py-2.5 text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-lg transition-colors cursor-pointer"
              >
                Generate Project Brief
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
