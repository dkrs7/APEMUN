import { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { COMMITTEES, CommitteeId, TOTAL_ALLOCATIONS } from '../data/apemunData';

interface CountryMatrixSectionProps {
  activeFilter: 'ALL' | CommitteeId;
  onFilterChange: (filter: 'ALL' | CommitteeId) => void;
  selectedPortfolio?: { committeeId: CommitteeId; portfolio: string } | null;
  onSelectPortfolio: (committeeId: CommitteeId, portfolio: string) => void;
}

export function CountryMatrixSection({
  activeFilter,
  onFilterChange,
  selectedPortfolio,
  onSelectPortfolio,
}: CountryMatrixSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCommittees = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return COMMITTEES.filter((c) => activeFilter === 'ALL' || c.id === activeFilter)
      .map((committee) => {
        const items = committee.portfolios
          .map((name, idx) => ({
            index: idx + 1,
            name,
          }))
          .filter((item) =>
            query ? item.name.toLowerCase().includes(query) : true
          );

        return {
          ...committee,
          filteredItems: items,
        };
      })
      .filter((c) => c.filteredItems.length > 0);
  }, [activeFilter, searchQuery]);

  const totalMatching = useMemo(
    () =>
      filteredCommittees.reduce(
        (acc, committee) => acc + committee.filteredItems.length,
        0
      ),
    [filteredCommittees]
  );

  return (
    <section id="matrix" className="border-b border-[#DED7CA] bg-[#EFEBE2] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#D5CCB9] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-widest text-[#6D5037] uppercase">
              Official Allocations
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#2F2014] sm:text-4xl [text-wrap:balance]">
              Country &amp; Portfolio Matrix
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[#52483E]">
            Browse all {TOTAL_ALLOCATIONS} official country delegations and FIA Formula 1
            personalities. Select any allocation below to pre-fill your registration preference.
          </p>
        </div>

        {/* Controls Bar: Filter Tabs + Search Input */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Segmented Filter Control */}
          <div
            role="tablist"
            aria-label="Filter matrix by committee"
            className="flex items-center gap-1.5 overflow-x-auto rounded-xl border border-[#D5CCB9] bg-[#FAF8F4] p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'ALL'}
              onClick={() => onFilterChange('ALL')}
              className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D5037] ${
                activeFilter === 'ALL'
                  ? 'bg-apemun-gradient text-[#FAF8F4] shadow-sm'
                  : 'text-[#5E5449] hover:bg-[#EFEAE0] hover:text-[#2F2014]'
              }`}
            >
              All ({TOTAL_ALLOCATIONS})
            </button>

            {COMMITTEES.map((committee) => {
              const isActive = activeFilter === committee.id;
              return (
                <button
                  key={committee.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onFilterChange(committee.id)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D5037] ${
                    isActive
                      ? 'bg-apemun-gradient text-[#FAF8F4] shadow-sm'
                      : 'text-[#5E5449] hover:bg-[#EFEAE0] hover:text-[#2F2014]'
                  }`}
                >
                  {committee.acronym} ({committee.portfolios.length})
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7A6A58]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search country or F1 name..."
              aria-label="Search country or FIA personality"
              className="min-h-[44px] w-full rounded-xl border border-[#D5CCB9] bg-[#FAF8F4] py-2.5 pr-10 pl-10 text-sm text-[#2F2014] placeholder-[#8A7A68] transition-colors focus:border-[#6D5037] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#6B5D4E] hover:bg-[#EFEAE0] hover:text-[#2F2014] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Status Summary Line (Unboxed text) */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B5D4E]">
          <p className="tabular-nums">
            Showing <span className="font-semibold text-[#2F2014]">{totalMatching}</span>{' '}
            {totalMatching === 1 ? 'portfolio' : 'portfolios'}
            {activeFilter !== 'ALL' ? ` in ${activeFilter}` : ' across all 4 committees'}
            {searchQuery.trim() ? ` matching “${searchQuery.trim()}”` : ''}
          </p>
          {selectedPortfolio && (
            <p className="font-medium text-[#352518]">
              Selected for preference: {selectedPortfolio.committeeId} — {selectedPortfolio.portfolio}
            </p>
          )}
        </div>

        {/* Matrix Results */}
        {filteredCommittees.length === 0 ? (
          <div className="mt-8 rounded-xl border border-[#D5CCB9] bg-[#FAF8F4] px-6 py-12 text-center">
            <p className="font-serif text-xl font-semibold text-[#2F2014]">
              No matching delegations found
            </p>
            <p className="mt-2 text-sm text-[#6B5D4E]">
              Try adjusting your search query or switching back to all committees.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onFilterChange('ALL');
              }}
              className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-lg bg-apemun-gradient px-5 py-2 text-xs font-semibold text-[#FAF8F4] cursor-pointer"
            >
              Reset Matrix Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-8">
            {filteredCommittees.map((committee) => (
              <div
                key={committee.id}
                className="overflow-hidden rounded-xl border border-[#D5CCB9] bg-[#FAF8F4]"
              >
                {/* Committee Header Bar */}
                <div className="flex flex-col justify-between gap-2 border-b border-[#E5DEC9] bg-[#F4F0E7] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#6D5037]">
                      <span className="font-mono font-medium tabular-nums">
                        {committee.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{committee.category}</span>
                    </div>
                    <h3 className="mt-0.5 font-serif text-xl font-bold text-[#2F2014]">
                      {committee.acronym} — {committee.name}
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-medium text-[#5A432E] tabular-nums">
                    {committee.filteredItems.length} of {committee.portfolios.length} listed
                  </span>
                </div>

                {/* Responsive Multi-Column Allocation Roster */}
                <div className="grid grid-cols-1 divide-y divide-[#ECE6DA] sm:grid-cols-2 sm:divide-y-0 sm:gap-px sm:bg-[#ECE6DA] lg:grid-cols-3">
                  {committee.filteredItems.map((item) => {
                    const isSelected =
                      selectedPortfolio?.committeeId === committee.id &&
                      selectedPortfolio?.portfolio === item.name;

                    return (
                      <button
                        key={`${committee.id}-${item.name}`}
                        type="button"
                        onClick={() => onSelectPortfolio(committee.id, item.name)}
                        className={`group flex min-h-[52px] w-full items-center justify-between gap-3 px-5 py-3 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#6D5037] ${
                          isSelected
                            ? 'bg-[#352518] text-[#FAF8F4]'
                            : 'bg-[#FAF8F4] text-[#2F2014] hover:bg-[#F1ECE2]'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`font-mono text-xs tabular-nums shrink-0 ${
                              isSelected ? 'text-[#C5AE91]' : 'text-[#8C6F52]'
                            }`}
                          >
                            {String(item.index).padStart(2, '0')}
                          </span>
                          <span className="truncate text-sm font-medium">
                            {item.name}
                          </span>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1 text-xs font-medium shrink-0 transition-opacity ${
                            isSelected
                              ? 'text-[#E8D8C3]'
                              : 'text-[#6D5037] opacity-80 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100'
                          }`}
                        >
                          <span>{isSelected ? 'Selected' : 'Select'}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
