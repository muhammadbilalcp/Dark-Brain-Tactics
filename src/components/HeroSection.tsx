import { useState } from 'react';
import { ArrowDown, Shield } from 'lucide-react';
import { BRAND_INFO } from '../data/tacticsData';

const HERO_METRICS = [
  { value: '12', label: 'Daily Edge Cards' },
  { value: '10', label: 'Indexed Vault Tactics' },
  { value: '06', label: 'Defense Audit Scenarios' },
  { value: '04', label: 'Behavioral Domains' },
];

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#26262E] bg-[#0A0A0C]"
    >
      {/* Subtle tactical crimson ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#991B1B]/15 blur-[120px]"
      />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-7">
            <p className="mb-4 font-mono text-xs tracking-[0.18em] text-[#9CA3AF]">
              PSYCHOLOGICAL AWARENESS · MENTAL DEFENSE · {BRAND_INFO.handle.toUpperCase()}
            </p>

            <h1 className="max-w-2xl text-balance font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#F3F4F6] sm:text-5xl lg:text-[3.65rem]">
              Master the Human Mind Before It Masters You.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
              Decode hidden persuasion, cognitive biases, and everyday power dynamics. Built for
              awareness, strategy, and mental defense.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#defense-quiz"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#DC2626] px-6 py-3 text-sm font-semibold text-[#F3F4F6] shadow-[0_0_28px_rgba(220,38,38,0.28)] transition-all duration-150 hover:bg-[#B91C1C] hover:shadow-[0_0_36px_rgba(220,38,38,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
              >
                <Shield className="h-4 w-4" aria-hidden="true" />
                <span>Take the Manipulation Defense Test</span>
              </a>

              <a
                href="#tactics-vault"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#26262E] bg-[#141418] px-6 py-3 text-sm font-semibold text-[#F3F4F6] transition-colors duration-150 hover:border-[#DC2626]/60 hover:bg-[#19191F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
              >
                <span>Explore the Tactics Vault</span>
                <ArrowDown className="h-4 w-4 text-[#9CA3AF]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Crest Emblem Column */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative flex w-full max-w-[340px] flex-col items-center rounded-2xl border border-[#26262E] bg-[#141418] p-8 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
              <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-[#26262E] bg-[#0A0A0C] p-2 shadow-[0_0_50px_rgba(153,27,27,0.24)] sm:h-56 sm:w-56">
                {!imgError ? (
                  <img
                    src={BRAND_INFO.logoSrc}
                    alt="Dark Brain Tactics official crest"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-gradient-to-b from-[#141418] to-[#0A0A0C] text-center">
                    <span className="font-display text-4xl font-bold tracking-wider text-[#DC2626]">
                      DBT
                    </span>
                    <span className="mt-1 font-mono text-[10px] tracking-[0.2em] text-[#9CA3AF]">
                      DARK BRAIN TACTICS
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-6 w-full border-t border-[#26262E] pt-4 text-center">
                <p className="font-mono text-xs tracking-widest text-[#9CA3AF]">
                  FIELD MANUAL · EDITION 2026
                </p>
                <p className="mt-1 text-sm font-medium text-[#F3F4F6]">
                  Awareness before reaction.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Overview Strip */}
        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#26262E] bg-[#26262E] sm:grid-cols-4">
          {HERO_METRICS.map((item) => (
            <div key={item.label} className="bg-[#141418] px-5 py-4">
              <div className="font-mono text-2xl font-semibold tabular-nums text-[#F3F4F6]">
                {item.value}
              </div>
              <div className="mt-1 text-xs font-medium text-[#9CA3AF]">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
