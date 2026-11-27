import { ArrowUpRight, Mail, MessageSquare } from 'lucide-react';
import { BRAND_INFO } from '../data/tacticsData';

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0C] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-8 border-b border-[#26262E] pb-10 md:flex-row md:items-start md:justify-between">
          {/* Brand Block */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <img
                src={BRAND_INFO.logoSrc}
                alt="Dark Brain Tactics logo"
                referrerPolicy="no-referrer"
                className="h-8 w-8 rounded-full border border-[#26262E] object-cover"
              />
              <span className="font-display text-sm font-bold tracking-[0.14em] text-[#F3F4F6]">
                {BRAND_INFO.name}
              </span>
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-[#DC2626]"
              />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
              Decoding persuasion, behavioral tells, and social power dynamics for everyday clarity
              and self-defense.
            </p>
          </div>

          {/* Direct Channels */}
          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-wider text-[#9CA3AF]">
              Connect & Review
            </p>
            <a
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F3F4F6] transition-colors hover:text-[#DC2626]"
            >
              <span>Instagram ({BRAND_INFO.handle})</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${BRAND_INFO.email}`}
              className="inline-flex items-center gap-2 text-sm text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
            >
              <Mail className="h-3.5 w-3.5 text-[#DC2626]" aria-hidden="true" />
              <span>{BRAND_INFO.email}</span>
            </a>
            <a
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
            >
              <MessageSquare className="h-3.5 w-3.5 text-[#DC2626]" aria-hidden="true" />
              <span>WhatsApp Review: {BRAND_INFO.whatsappDisplay}</span>
            </a>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-2.5 text-sm text-[#9CA3AF]">
            <p className="font-mono text-xs uppercase tracking-wider text-[#9CA3AF]">
              Sections
            </p>
            <a href="#daily-draw" className="transition-colors hover:text-[#F3F4F6]">
              Daily Draw
            </a>
            <a href="#tactics-vault" className="transition-colors hover:text-[#F3F4F6]">
              Tactics Vault
            </a>
            <a href="#defense-quiz" className="transition-colors hover:text-[#F3F4F6]">
              Defense Quiz
            </a>
            <a href="#media-breakdowns" className="transition-colors hover:text-[#F3F4F6]">
              Media Breakdowns
            </a>
            <a href="#submit-scenario" className="transition-colors hover:text-[#F3F4F6]">
              Submit Scenario
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-xs leading-relaxed text-[#9CA3AF] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Educational &amp; Mental Self-Defense Disclaimer: All content is provided strictly for
            psychological literacy, boundary awareness, and recognizing covert influence—never for
            coercion or harm.
          </p>
          <p className="shrink-0 font-mono text-[#9CA3AF]">
            © {new Date().getFullYear()} {BRAND_INFO.handle}
          </p>
        </div>
      </div>
    </footer>
  );
}
