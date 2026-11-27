import { useState } from 'react';
import { Shuffle, Copy, Check, RotateCw } from 'lucide-react';
import { DAILY_EDGE_CARDS } from '../data/tacticsData';

export default function DailyEdgeFlipper() {
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [copied, setCopied] = useState(false);

  const currentCard = DAILY_EDGE_CARDS[cardIndex];

  const handleDrawRandom = () => {
    setCopied(false);
    // Pick a different card every time
    let nextIndex = Math.floor(Math.random() * DAILY_EDGE_CARDS.length);
    if (nextIndex === cardIndex) {
      nextIndex = (cardIndex + 1) % DAILY_EDGE_CARDS.length;
    }
    setIsFlipped(true);
    window.setTimeout(() => {
      setCardIndex(nextIndex);
      setIsFlipped(false);
    }, 220);
  };

  const handleCopyCard = async () => {
    const shareText = `${currentCard.title} (${currentCard.code} · ${currentCard.category})\n\nPrinciple: ${currentCard.principle}\nSignal: ${currentCard.signal}\nCounter-Move: ${currentCard.counterMove}\n\n— @darkbrain.tactics`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="daily-draw" className="border-b border-[#26262E] bg-[#0A0A0C] py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#DC2626]">
              01. DAILY MENTAL EDGE
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F3F4F6] sm:text-3xl">
              Draw Today’s Psychological Lever
            </h2>
          </div>
          <p className="font-mono text-xs tabular-nums text-[#9CA3AF]">
            CARD {String(cardIndex + 1).padStart(2, '0')} / {DAILY_EDGE_CARDS.length}
          </p>
        </div>

        {/* Interactive 3D Card */}
        <div className="perspective-1000">
          <div
            className={`transform-style-3d relative transition-transform duration-500 ease-out ${
              isFlipped ? 'rotate-y-180' : ''
            }`}
          >
            {/* Front Active Card */}
            <article className="backface-hidden rounded-2xl border border-[#26262E] bg-[#141418] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-colors hover:border-[#DC2626]/45 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#26262E] pb-4">
                <div className="flex items-center gap-2 font-mono text-xs text-[#9CA3AF]">
                  <span className="text-[#DC2626]">{currentCard.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentCard.category}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsFlipped((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
                >
                  <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Flip Card</span>
                </button>
              </div>

              <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#F3F4F6] sm:text-3xl">
                {currentCard.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#F3F4F6]/90">
                {currentCard.principle}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#26262E] pt-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#9CA3AF]">
                    Spotting Signal
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                    {currentCard.signal}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#DC2626]">
                    Mental Counter-Move
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#F3F4F6]">
                    {currentCard.counterMove}
                  </p>
                </div>
              </div>
            </article>

            {/* Back Card Face (visible during manual flip) */}
            <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#DC2626]/40 bg-[#141418] p-8 text-center">
              <p className="font-mono text-xs tracking-[0.2em] text-[#DC2626]">
                {currentCard.code} · MENTAL DEFENSE BRIEF
              </p>
              <p className="mt-3 max-w-md font-display text-xl font-semibold text-[#F3F4F6]">
                “{currentCard.counterMove}”
              </p>
              <button
                type="button"
                onClick={() => setIsFlipped(false)}
                className="mt-6 inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#26262E] bg-[#0A0A0C] px-4 py-2 text-xs font-medium text-[#F3F4F6] transition-colors hover:border-[#DC2626]/60"
              >
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Return to Card Front</span>
              </button>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={handleDrawRandom}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#DC2626] px-5 py-2.5 text-sm font-semibold text-[#F3F4F6] shadow-[0_0_24px_rgba(220,38,38,0.25)] transition-all duration-150 hover:bg-[#B91C1C] hover:shadow-[0_0_30px_rgba(220,38,38,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
          >
            <Shuffle className="h-4 w-4" aria-hidden="true" />
            <span>Draw a Random Tactic</span>
          </button>

          <button
            type="button"
            onClick={handleCopyCard}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#26262E] bg-[#141418] px-5 py-2.5 text-sm font-medium text-[#F3F4F6] transition-colors duration-150 hover:border-[#DC2626]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                <span>Copied Tactic to Clipboard</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-[#9CA3AF]" aria-hidden="true" />
                <span>Copy Tactic to Share</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
