import { FormEvent, useState } from 'react';
import { Send, CheckCircle2, Mail, MessageSquare } from 'lucide-react';
import { BRAND_INFO } from '../data/tacticsData';

type ScenarioCategory = 'Workplace' | 'Dating' | 'Social' | 'Family';

const SCENARIO_CATEGORIES: ScenarioCategory[] = [
  'Workplace',
  'Dating',
  'Social',
  'Family',
];

export default function SubmitScenario() {
  const [category, setCategory] = useState<ScenarioCategory>('Workplace');
  const [alias, setAlias] = useState('');
  const [scenario, setScenario] = useState('');
  const [allowReel, setAllowReel] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedPayload, setSubmittedPayload] = useState<{
    category: ScenarioCategory;
    scenario: string;
  } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = scenario.trim();
    if (trimmed.length < 20) {
      setErrorMsg('Please share at least 20 characters so the dynamic can be analyzed clearly.');
      return;
    }

    setErrorMsg('');
    const refId = `DBT-${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      const existingRaw = localStorage.getItem('dbt_submitted_scenarios');
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      existing.unshift({
        refId,
        category,
        alias: alias.trim() || 'Anonymous',
        scenario: trimmed,
        allowReel,
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('dbt_submitted_scenarios', JSON.stringify(existing.slice(0, 20)));
    } catch {
      // Ignore storage quota errors in restricted browsers
    }

    setSubmittedPayload({ category, scenario: trimmed });
    setSubmittedRef(refId);
  };

  const handleReset = () => {
    setScenario('');
    setAlias('');
    setSubmittedRef(null);
    setSubmittedPayload(null);
    setErrorMsg('');
  };

  const mailtoHref = submittedPayload
    ? `mailto:${BRAND_INFO.email}?subject=${encodeURIComponent(
        `[${submittedPayload.category}] Scenario Submission (${submittedRef})`,
      )}&body=${encodeURIComponent(submittedPayload.scenario)}`
    : `mailto:${BRAND_INFO.email}`;

  const whatsappHref = submittedPayload
    ? `${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(
        `Dark Brain Tactics Scenario (${submittedPayload.category} · ${submittedRef}): ${submittedPayload.scenario}`,
      )}`
    : BRAND_INFO.whatsappUrl;

  return (
    <section
      id="submit-scenario"
      className="border-b border-[#26262E] bg-[#0A0A0C] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="font-mono text-xs tracking-[0.16em] text-[#DC2626]">
            05. ANONYMOUS CASE SUBMISSION
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F3F4F6] sm:text-3xl">
            Submit a Real-Life Mind Game
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9CA3AF]">
            Facing subtle guilt-tripping, power plays, or mixed signals? Drop your situation
            anonymously for a tactical breakdown on upcoming {BRAND_INFO.handle} Reels.
          </p>
        </div>

        <div className="rounded-2xl border border-[#26262E] bg-[#141418] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:p-8">
          {submittedRef ? (
            <div className="py-4">
              <div className="flex items-center gap-2.5 text-[#F3F4F6]">
                <CheckCircle2 className="h-5 w-5 text-[#DC2626]" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold">
                  Scenario Logged Anonymously
                </h3>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                Reference <span className="font-mono text-[#F3F4F6]">{submittedRef}</span> has been
                queued under <span className="text-[#F3F4F6]">{submittedPayload?.category}</span>.
                Keep an eye on Instagram Reels for upcoming breakdowns.
              </p>

              <div className="mt-6 rounded-xl border border-[#26262E] bg-[#0A0A0C] p-4">
                <p className="font-mono text-xs text-[#9CA3AF]">
                  NEED DIRECT REVIEW OR FAST FEEDBACK?
                </p>
                <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#26262E] bg-[#141418] px-4 py-2 text-xs font-medium text-[#F3F4F6] transition-colors hover:border-[#DC2626]/60"
                  >
                    <MessageSquare className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                    <span>Send via WhatsApp ({BRAND_INFO.whatsappDisplay})</span>
                  </a>
                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#26262E] bg-[#141418] px-4 py-2 text-xs font-medium text-[#F3F4F6] transition-colors hover:border-[#DC2626]/60"
                  >
                    <Mail className="h-4 w-4 text-[#9CA3AF]" aria-hidden="true" />
                    <span>Email {BRAND_INFO.email}</span>
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#DC2626] px-5 py-2.5 text-xs font-semibold text-[#F3F4F6] transition-colors hover:bg-[#B91C1C]"
              >
                Submit Another Scenario
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="scenario-category"
                    className="block font-mono text-xs uppercase tracking-wider text-[#9CA3AF]"
                  >
                    Situation Category
                  </label>
                  <select
                    id="scenario-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ScenarioCategory)}
                    className="mt-2 min-h-[44px] w-full rounded-lg border border-[#26262E] bg-[#0A0A0C] px-3.5 text-sm text-[#F3F4F6] focus:border-[#DC2626] focus:outline-none"
                  >
                    {SCENARIO_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="scenario-alias"
                    className="block font-mono text-xs uppercase tracking-wider text-[#9CA3AF]"
                  >
                    Optional Alias (Leave Blank for Anonymous)
                  </label>
                  <input
                    id="scenario-alias"
                    type="text"
                    value={alias}
                    onChange={(e) => setAlias(e.target.value)}
                    placeholder="Anonymous"
                    className="mt-2 min-h-[44px] w-full rounded-lg border border-[#26262E] bg-[#0A0A0C] px-3.5 text-sm text-[#F3F4F6] placeholder-[#9CA3AF]/50 focus:border-[#DC2626] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="scenario-details"
                    className="block font-mono text-xs uppercase tracking-wider text-[#9CA3AF]"
                  >
                    Describe What Happened
                  </label>
                  <span className="font-mono text-[11px] tabular-nums text-[#9CA3AF]">
                    {scenario.length} / 800
                  </span>
                </div>
                <textarea
                  id="scenario-details"
                  rows={5}
                  maxLength={800}
                  value={scenario}
                  onChange={(e) => {
                    setScenario(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Example: A coworker constantly compliments me publicly while privately taking credit for my sprint deliverables..."
                  className="mt-2 w-full rounded-lg border border-[#26262E] bg-[#0A0A0C] p-3.5 text-sm leading-relaxed text-[#F3F4F6] placeholder-[#9CA3AF]/50 focus:border-[#DC2626] focus:outline-none"
                />
                {errorMsg && (
                  <p role="alert" className="mt-2 text-xs font-medium text-[#DC2626]">
                    {errorMsg}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-4 border-t border-[#26262E] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <label className="flex cursor-pointer items-center gap-2.5 text-xs text-[#9CA3AF]">
                  <input
                    type="checkbox"
                    checked={allowReel}
                    onChange={(e) => setAllowReel(e.target.checked)}
                    className="h-4 w-4 rounded border-[#26262E] bg-[#0A0A0C] accent-[#DC2626]"
                  />
                  <span>Okay to feature anonymously on @darkbrain.tactics Reels</span>
                </label>

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#DC2626] px-6 py-2.5 text-sm font-semibold text-[#F3F4F6] shadow-[0_0_24px_rgba(220,38,38,0.28)] transition-all hover:bg-[#B91C1C] hover:shadow-[0_0_32px_rgba(220,38,38,0.42)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Submit Anonymously</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
