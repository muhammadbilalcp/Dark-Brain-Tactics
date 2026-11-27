import { useMemo, useState } from 'react';
import { Search, X, ChevronDown, ChevronUp, Copy, Check } from 'lucide-react';
import { TACTICS_VAULT, TacticCategory } from '../data/tacticsData';

type FilterOption = 'All' | TacticCategory;

const CATEGORIES: FilterOption[] = [
  'All',
  'Persuasion',
  'Body Language',
  'Cognitive Biases',
  'Defense Moves',
];

export default function TacticsVault() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'tactic-01': true,
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredTactics = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return TACTICS_VAULT.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.howItWorks.toLowerCase().includes(query) ||
        item.realWorldExample.toLowerCase().includes(query) ||
        item.howToCounter.toLowerCase().includes(query)
      );
    });
  }, [selectedCategory, searchQuery]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleCopyTactic = async (
    id: string,
    name: string,
    howItWorks: string,
    howToCounter: string,
  ) => {
    const text = `${name}\n\nHow It Works: ${howItWorks}\nHow to Counter It: ${howToCounter}\n\n— @darkbrain.tactics`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === id ? null : curr));
      }, 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section
      id="tactics-vault"
      className="border-b border-[#26262E] bg-[#0A0A0C] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#DC2626]">
              02. TACTICS & TRAPS LIBRARY
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F3F4F6] sm:text-3xl">
              The Tactics Vault
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9CA3AF]">
              Search and filter psychological maneuvers by category. Open any card to inspect the
              real-world trigger and exact verbal or behavioral counter.
            </p>
          </div>
          <p className="font-mono text-xs tabular-nums text-[#9CA3AF]">
            SHOWING {filteredTactics.length} OF {TACTICS_VAULT.length} ENTRIES
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter tactics by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              const count =
                category === 'All'
                  ? TACTICS_VAULT.length
                  : TACTICS_VAULT.filter((t) => t.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] ${
                    isActive
                      ? 'border-[#DC2626] bg-[#991B1B]/25 text-[#F3F4F6] shadow-[0_0_16px_rgba(220,38,38,0.2)]'
                      : 'border-[#26262E] bg-[#141418] text-[#9CA3AF] hover:border-[#3A3A46] hover:text-[#F3F4F6]'
                  }`}
                >
                  <span>{category}</span>
                  <span className="font-mono text-[11px] tabular-nums opacity-70">{count}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tactic, trigger, or counter..."
              aria-label="Search tactics vault"
              className="min-h-[42px] w-full rounded-lg border border-[#26262E] bg-[#141418] pl-10 pr-9 text-sm text-[#F3F4F6] placeholder-[#9CA3AF]/60 transition-colors focus:border-[#DC2626] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#9CA3AF] hover:text-[#F3F4F6]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Vault Grid */}
        {filteredTactics.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#26262E] bg-[#141418] p-10 text-center">
            <p className="font-display text-lg font-semibold text-[#F3F4F6]">
              No tactics matched “{searchQuery}”
            </p>
            <p className="mt-2 text-sm text-[#9CA3AF]">
              Try resetting your category filter or searching a broader keyword like “silence” or
              “flattery”.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex min-h-[40px] items-center rounded-lg border border-[#26262E] bg-[#0A0A0C] px-4 py-2 text-xs font-medium text-[#F3F4F6] transition-colors hover:border-[#DC2626]"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredTactics.map((tactic) => {
              const isExpanded = Boolean(expandedIds[tactic.id]);
              return (
                <article
                  key={tactic.id}
                  className="flex flex-col justify-between rounded-xl border border-[#26262E] bg-[#141418] p-6 transition-all duration-150 hover:border-[#DC2626]/45 hover:shadow-[0_0_28px_rgba(220,38,38,0.08)]"
                >
                  <div>
                    {/* Quiet unboxed metadata line */}
                    <div className="flex items-center justify-between gap-2 font-mono text-xs text-[#9CA3AF]">
                      <div className="flex items-center gap-2">
                        <span className="text-[#DC2626]">{tactic.code}</span>
                        <span aria-hidden="true">·</span>
                        <span>{tactic.category}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyTactic(
                            tactic.id,
                            tactic.name,
                            tactic.howItWorks,
                            tactic.howToCounter,
                          )
                        }
                        aria-label={`Copy ${tactic.name}`}
                        className="inline-flex items-center gap-1 rounded px-1.5 py-1 text-[11px] text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
                      >
                        {copiedId === tactic.id ? (
                          <>
                            <Check className="h-3 w-3 text-[#DC2626]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#F3F4F6]">
                      {tactic.name}
                    </h3>

                    <div className="mt-3">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                        How It Works
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#9CA3AF]">
                        {tactic.howItWorks}
                      </p>
                    </div>

                    {isExpanded && (
                      <div className="mt-5 space-y-4 border-t border-[#26262E] pt-4">
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                            Real-World Example
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-[#F3F4F6]/90">
                            {tactic.realWorldExample}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-wider text-[#DC2626]">
                            How to Counter It
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-[#F3F4F6]">
                            {tactic.howToCounter}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 border-t border-[#26262E]/70 pt-4">
                    <button
                      type="button"
                      onClick={() => toggleExpand(tactic.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-[#F3F4F6] transition-colors hover:text-[#DC2626]"
                    >
                      <span>{isExpanded ? 'Hide Field Breakdown' : 'Reveal Example & Counter'}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4 text-[#9CA3AF]" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
