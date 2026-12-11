import { useEffect, useRef, useState } from 'react';
import { Check, Moon, Palette, RotateCcw, Sun, X } from 'lucide-react';
import {
  DEFAULT_PAGE_BG_HEX,
  isDarkBackground,
  PAGE_THEMES,
} from '../utils/colorThemes';

interface ColorPickerControlProps {
  pageBgHex: string;
  accentHex: string;
  onSelectTheme: (bgHex: string, accentHex?: string | null) => void;
  isDark: boolean;
  onToggleDark: () => void;
  variant?: 'floating' | 'inline';
}

export function ColorPickerControl({
  pageBgHex,
  accentHex,
  onSelectTheme,
  isDark,
  onToggleDark,
  variant = 'floating',
}: ColorPickerControlProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const activePreset = PAGE_THEMES.find(
    (theme) => theme.bgHex.toLowerCase() === pageBgHex.toLowerCase()
  );

  const panelClasses =
    variant === 'floating'
      ? 'fixed bottom-20 right-5 z-50 w-80 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface)] p-4 shadow-2xl space-y-4'
      : 'absolute right-0 bottom-full mb-2 z-50 w-80 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[var(--page-surface)] p-4 shadow-2xl space-y-4';

  return (
    <div
      ref={containerRef}
      className={variant === 'floating' ? 'fixed bottom-5 right-5 z-40' : 'relative'}
    >
      {open && (
        <div
          role="dialog"
          aria-label="Choose page color"
          className={panelClasses}
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                Choose Page Color
              </div>
              <div className="text-xs text-zinc-600 dark:text-zinc-400">
                {activePreset
                  ? activePreset.name
                  : `Custom Page (${pageBgHex.toUpperCase()})`}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close color panel"
              className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {PAGE_THEMES.map((theme) => {
              const selected =
                theme.bgHex.toLowerCase() === pageBgHex.toLowerCase();
              const checkColor = isDarkBackground(theme.bgHex)
                ? '#FFFFFF'
                : '#09090B';
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => onSelectTheme(theme.bgHex, theme.accentHex)}
                  aria-pressed={selected}
                  className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
                    selected
                      ? 'border-amber-500 bg-amber-500/15'
                      : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600'
                  }`}
                >
                  <span
                    className="w-5 h-5 rounded-md shrink-0 border border-black/20 dark:border-white/15 flex items-center justify-center relative overflow-hidden"
                    style={{ backgroundColor: theme.bgHex }}
                  >
                    <span
                      className="absolute bottom-0 right-0 w-2 h-2 rounded-tl-sm"
                      style={{ backgroundColor: theme.accentHex }}
                    />
                    {selected && (
                      <Check
                        className="w-3 h-3 relative z-10"
                        style={{ color: checkColor }}
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                    )}
                  </span>
                  <span className="text-xs font-medium text-zinc-900 dark:text-zinc-100 truncate">
                    {theme.name}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-2">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 cursor-pointer">
              <input
                type="color"
                value={pageBgHex}
                onChange={(e) => onSelectTheme(e.target.value, null)}
                aria-label="Pick any custom page color"
                className="w-8 h-8 rounded-md border border-zinc-300 dark:border-zinc-700 bg-transparent p-0.5 cursor-pointer"
              />
              <span>Any Page Color</span>
            </label>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onToggleDark}
                className="min-h-[34px] inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                {isDark ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
                    <span>Dark</span>
                  </>
                )}
              </button>

              {pageBgHex.toLowerCase() !== DEFAULT_PAGE_BG_HEX.toLowerCase() && (
                <button
                  type="button"
                  onClick={() => onSelectTheme(DEFAULT_PAGE_BG_HEX, PAGE_THEMES[0].accentHex)}
                  title="Reset page color"
                  aria-label="Reset to default color"
                  className="min-h-[34px] w-8 inline-flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Choose page color"
        className={
          variant === 'floating'
            ? 'min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[var(--page-surface)] text-zinc-950 dark:text-zinc-50 shadow-lg hover:border-amber-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500'
            : 'min-h-[36px] inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500'
        }
      >
        <span
          className="w-3.5 h-3.5 rounded-sm border border-black/20 dark:border-white/25 shrink-0"
          style={{
            background: `linear-gradient(135deg, ${pageBgHex} 55%, ${accentHex} 55%)`,
          }}
          aria-hidden="true"
        />
        <Palette className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
        <span>Page Colors</span>
      </button>
    </div>
  );
}
