import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { RouteState } from '../utils/routes';

interface TopBarProps {
  currentPage: RouteState['page'];
  onNavigate: (route: RouteState) => void;
}

export function TopBar({ currentPage, onNavigate }: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: {
    label: string;
    href: string;
    active: boolean;
    route: RouteState;
  }[] = [
    {
      label: 'Work',
      href: '#fasae/work',
      active: currentPage === 'work' || currentPage === 'case-study',
      route: { page: 'work' },
    },
    {
      label: 'Web Design',
      href: '#fasae/web-design',
      active: currentPage === 'web-design',
      route: { page: 'web-design' },
    },
    {
      label: 'Guides',
      href: '#fasae/guides',
      active: currentPage === 'guides',
      route: { page: 'guides' },
    },
    {
      label: 'Channels',
      href: '#fasae/channels/youtube',
      active: currentPage === 'channels',
      route: { page: 'channels', platform: 'youtube' },
    },
    {
      label: 'Media Kit',
      href: '#fasae/media-kit',
      active: currentPage === 'media-kit',
      route: { page: 'media-kit' },
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-[var(--page-bg)]/95">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#fasae"
          onClick={(e) => {
            e.preventDefault();
            onNavigate({ page: 'home' });
          }}
          className="font-display text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-sm"
        >
          Fasae Olamiposi
        </a>

        {/* Zone 2: 5 concise single-line links, each opening a separate page */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400"
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.route);
              }}
              className={`transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-sm ${
                item.active
                  ? 'text-zinc-950 dark:text-zinc-50 border-amber-500'
                  : 'border-transparent hover:text-zinc-950 dark:hover:text-zinc-50 hover:border-amber-500'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#fasae/book"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'book' });
            }}
            className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-4 py-2 text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--page-bg)]"
          >
            Start a Project
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-zinc-200 dark:border-zinc-800 bg-[var(--page-bg)] px-6 py-4 space-y-1">
          <a
            href="#fasae"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onNavigate({ page: 'home' });
            }}
            className="w-full text-left flex items-center min-h-[44px] text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:text-amber-500 transition-colors"
          >
            Home
          </a>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onNavigate(item.route);
              }}
              className="w-full text-left flex items-center min-h-[44px] text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:text-amber-500 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#fasae/about"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onNavigate({ page: 'about' });
            }}
            className="w-full text-left flex items-center min-h-[44px] text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:text-amber-500 transition-colors"
          >
            About
          </a>
          <a
            href="#fasae/book"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onNavigate({ page: 'book' });
            }}
            className="w-full min-h-[44px] mt-2 px-4 py-2.5 inline-flex items-center justify-center text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-lg transition-colors"
          >
            Start a Project
          </a>
        </div>
      )}
    </header>
  );
}
