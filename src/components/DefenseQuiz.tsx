import { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Copy,
  Check,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';
import { QUIZ_ARCHETYPES, QUIZ_QUESTIONS } from '../data/tacticsData';

export default function DefenseQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [copiedResult, setCopiedResult] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentStep];
  const selectedOptionId = answers[currentQuestion.id];
  const selectedOption = currentQuestion.options.find(
    (opt) => opt.id === selectedOptionId,
  );

  const totalScore = Math.round(
    QUIZ_QUESTIONS.reduce((sum, q) => {
      const opt = q.options.find((o) => o.id === answers[q.id]);
      return sum + (opt ? opt.points : 0);
    }, 0) / QUIZ_QUESTIONS.length,
  );

  const archetype =
    QUIZ_ARCHETYPES.find(
      (a) => totalScore >= a.minScore && totalScore <= a.maxScore,
    ) ?? QUIZ_ARCHETYPES[QUIZ_ARCHETYPES.length - 1];

  const handleSelectOption = (optionId: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionId,
    }));
  };

  const handleNext = () => {
    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleRetake = () => {
    setAnswers({});
    setCurrentStep(0);
    setShowResults(false);
    setCopiedResult(false);
  };

  const handleCopyResult = async () => {
    const shareText = `My Manipulation Defense Score: ${totalScore}% — ${archetype.title}\n(${archetype.tagline})\n\nTest your awareness at @darkbrain.tactics`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopiedResult(true);
      window.setTimeout(() => setCopiedResult(false), 2400);
    } catch {
      setCopiedResult(false);
    }
  };

  const progressPercentage = ((currentStep + 1) / QUIZ_QUESTIONS.length) * 100;

  return (
    <section
      id="defense-quiz"
      className="border-b border-[#26262E] bg-[#0A0A0C] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="font-mono text-xs tracking-[0.16em] text-[#DC2626]">
            03. MANIPULATION DEFENSE AUDIT
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F3F4F6] sm:text-3xl">
            How Fast Do You Spot Psychological Traps?
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9CA3AF]">
            Walk through 6 real-world power and persuasion scenarios. Pick how you would respond
            to calculate your Manipulation Defense Score.
          </p>
        </div>

        <div className="rounded-2xl border border-[#26262E] bg-[#141418] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:p-8">
          {!showResults ? (
            <div>
              {/* Quiz Progress Header */}
              <div className="flex items-center justify-between gap-4 border-b border-[#26262E] pb-4">
                <span className="font-mono text-xs text-[#9CA3AF]">
                  {currentQuestion.context}
                </span>
                <span className="font-mono text-xs tabular-nums text-[#F3F4F6]">
                  SCENARIO {String(currentStep + 1).padStart(2, '0')} /{' '}
                  {String(QUIZ_QUESTIONS.length).padStart(2, '0')}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-[#26262E]">
                <div
                  className="h-full bg-[#DC2626] transition-all duration-300 ease-out"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>

              {/* Scenario Prompt */}
              <h3 className="mt-6 font-display text-lg font-semibold leading-snug text-[#F3F4F6] sm:text-xl">
                {currentQuestion.scenario}
              </h3>

              {/* Options */}
              <div className="mt-6 space-y-3" role="radiogroup" aria-label="Scenario response options">
                {currentQuestion.options.map((option) => {
                  const isSelected = selectedOptionId === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => handleSelectOption(option.id)}
                      className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] ${
                        isSelected
                          ? 'border-[#DC2626] bg-[#991B1B]/15 text-[#F3F4F6]'
                          : 'border-[#26262E] bg-[#0A0A0C]/60 text-[#9CA3AF] hover:border-[#3E3E4B] hover:text-[#F3F4F6]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-semibold ${
                          isSelected
                            ? 'border-[#DC2626] bg-[#DC2626] text-[#F3F4F6]'
                            : 'border-[#26262E] bg-[#141418] text-[#9CA3AF]'
                        }`}
                      >
                        {option.label}
                      </span>
                      <span className="text-sm leading-relaxed">{option.text}</span>
                    </button>
                  );
                })}
              </div>

              {/* Instant Tactical Feedback */}
              {selectedOption && (
                <div className="mt-5 rounded-xl border border-[#26262E] bg-[#0A0A0C] p-4">
                  <div className="flex items-center gap-2 font-mono text-xs">
                    {selectedOption.isOptimal ? (
                      <>
                        <ShieldCheck className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                        <span className="text-[#F3F4F6]">OPTIMAL DEFENSE MOVE</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="h-4 w-4 text-[#9CA3AF]" aria-hidden="true" />
                        <span className="text-[#9CA3AF]">VULNERABILITY EXPOSED</span>
                      </>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                    {selectedOption.feedback}
                  </p>
                </div>
              )}

              {/* Navigation Footer */}
              <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#26262E] pt-5">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={currentStep === 0}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#26262E] bg-[#0A0A0C] px-4 py-2 text-xs font-medium text-[#9CA3AF] transition-colors hover:text-[#F3F4F6] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!selectedOptionId}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#DC2626] px-5 py-2 text-xs font-semibold text-[#F3F4F6] shadow-[0_0_20px_rgba(220,38,38,0.22)] transition-all hover:bg-[#B91C1C] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span>
                    {currentStep === QUIZ_QUESTIONS.length - 1
                      ? 'View Defense Score'
                      : 'Next Scenario'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            /* Results Screen */
            <div>
              <div className="flex flex-col gap-6 border-b border-[#26262E] pb-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-xs tracking-[0.18em] text-[#DC2626]">
                    STRATEGIC ARCHETYPE ASSIGNED
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#F3F4F6] sm:text-3xl">
                    {archetype.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#9CA3AF]">
                    {archetype.tagline}
                  </p>
                </div>

                <div className="shrink-0 rounded-xl border border-[#DC2626]/40 bg-[#0A0A0C] px-6 py-4 text-left sm:text-right">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                    Defense Score
                  </p>
                  <p className="mt-1 font-mono text-4xl font-bold tabular-nums text-[#F3F4F6]">
                    {totalScore}%
                  </p>
                </div>
              </div>

              <p className="mt-6 text-base leading-relaxed text-[#F3F4F6]/90">
                {archetype.summary}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 border-t border-[#26262E] pt-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#F3F4F6]">
                    Defensive Strengths
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                    {archetype.strengths}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#DC2626]">
                    Primary Blind Spot
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                    {archetype.blindSpot}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 border-t border-[#26262E] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={handleCopyResult}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-5 py-2.5 text-sm font-semibold text-[#F3F4F6] shadow-[0_0_24px_rgba(220,38,38,0.28)] transition-all hover:bg-[#B91C1C]"
                >
                  {copiedResult ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Result Copied for Sharing</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy My Result</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleRetake}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#26262E] bg-[#0A0A0C] px-5 py-2.5 text-sm font-medium text-[#F3F4F6] transition-colors hover:border-[#DC2626]/60"
                >
                  <RotateCcw className="h-4 w-4 text-[#9CA3AF]" aria-hidden="true" />
                  <span>Retake Defense Test</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
