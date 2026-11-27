import { useState } from 'react';
import { MEDIA_BREAKDOWNS } from '../data/tacticsData';

type BreakdownTab = 'principle' | 'move' | 'defense';

const TAB_LABELS: { key: BreakdownTab; label: string }[] = [
  { key: 'principle', label: 'Core Law' },
  { key: 'move', label: 'Signature Move' },
  { key: 'defense', label: 'Defense' },
];

export default function MediaBreakdowns() {
  const [activeTabs, setActiveTabs] = useState<Record<string, BreakdownTab>>({
    'media-shelby': 'principle',
    'media-greene': 'principle',
    'media-specter': 'principle',
  });

  const setCardTab = (id: string, tab: BreakdownTab) => {
    setActiveTabs((prev) => ({
      ...prev,
      [id]: tab,
    }));
  };

  return (
    <section
      id="media-breakdowns"
      className="border-b border-[#26262E] bg-[#0A0A0C] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="font-mono text-xs tracking-[0.16em] text-[#DC2626]">
            04. MEDIA & LITERATURE BREAKDOWNS
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F3F4F6] sm:text-3xl">
            Strategist & Classic Power Studies
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9CA3AF]">
            Dissecting the real psychological mechanics behind iconic strategists and power
            literature—stripped of cinematic theatrics.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {MEDIA_BREAKDOWNS.map((item) => {
            const activeTab = activeTabs[item.id] ?? 'principle';
            const detailText =
              activeTab === 'principle'
                ? item.corePrinciple
                : activeTab === 'move'
                  ? item.signatureMove
                  : item.realLifeDefense;

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-[#26262E] bg-[#141418] p-6 transition-all duration-150 hover:border-[#DC2626]/45 hover:shadow-[0_0_30px_rgba(220,38,38,0.08)]"
              >
                <div>
                  <p className="font-mono text-xs text-[#9CA3AF]">{item.source}</p>
                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#F3F4F6]">
                    {item.subject}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#DC2626]">
                    {item.tacticTitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF]">
                    {item.summary}
                  </p>
                </div>

                {/* Interactive Field Notes Tabs */}
                <div className="mt-6 border-t border-[#26262E] pt-5">
                  <div
                    role="tablist"
                    aria-label={`${item.subject} analysis notes`}
                    className="grid grid-cols-3 gap-1 rounded-lg bg-[#0A0A0C] p-1"
                  >
                    {TAB_LABELS.map((tab) => {
                      const isActive = activeTab === tab.key;
                      return (
                        <button
                          key={tab.key}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setCardTab(item.id, tab.key)}
                          className={`min-h-[34px] whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                            isActive
                              ? 'bg-[#141418] text-[#F3F4F6] shadow-sm'
                              : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-4 min-h-[60px] text-sm leading-relaxed text-[#F3F4F6]/90">
                    {detailText}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
