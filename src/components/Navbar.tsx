import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BRAND_INFO } from '../data/tacticsData';

const NAV_LINKS = [
  { label: 'Tactics Vault', href: '#tactics-vault' },
  { label: 'Defense Quiz', href: '#defense-quiz' },
  { label: 'Daily Draw', href: '#daily-draw' },
  { label: 'Media Breakdowns', href: '#media-breakdowns' },
  { label: 'Submit Scenario', href: '#submit-scenario' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#26262E] bg-[#0A0A0C]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626]"
        >
          <img
            src={BRAND_INFO.logoSrc}
            alt="Dark Brain Tactics emblem"
            referrerPolicy="no-referrer"
            className="h-7 w-7 rounded-full border border-[#26262E] object-cover"
          />
          <span className="font-display text-sm font-bold tracking-[0.14em] text-[#F3F4F6] sm:text-base">
            DARK BRAIN TACTICS
          </span>
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-[#DC2626]"
          />
        </a>

        {/* Zone 2: Desktop Jump Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-xs font-medium tracking-wide text-[#9CA3AF] transition-colors duration-150 hover:text-[#F3F4F6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Instagram Primary Action + Mobile Drawer Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={BRAND_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#DC2626]/70 bg-[#991B1B]/25 px-3.5 py-2 text-xs font-semibold text-[#F3F4F6] shadow-[0_0_20px_rgba(220,38,38,0.22)] transition-all duration-150 hover:border-[#DC2626] hover:bg-[#DC2626] hover:shadow-[0_0_26px_rgba(220,38,38,0.42)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
          >
            <span>@darkbrain.tactics</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#26262E] bg-[#141418] text-[#F3F4F6] transition-colors hover:border-[#DC2626]/60 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#26262E] bg-[#0A0A0C] px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-[#9CA3AF] transition-colors hover:bg-[#141418] hover:text-[#F3F4F6]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
