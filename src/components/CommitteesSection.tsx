import { ArrowUpRight, Award } from 'lucide-react';
import { COMMITTEE_AWARDS, COMMITTEES, CommitteeId } from '../data/apemunData';

interface CommitteesSectionProps {
  onExploreMatrix: (committeeId: CommitteeId) => void;
  onSelectForRegistration: (committeeId: CommitteeId) => void;
}

export function CommitteesSection({
  onExploreMatrix,
  onSelectForRegistration,
}: CommitteesSectionProps) {
  return (
    <section id="committees" className="border-b border-[#DED7CA] bg-[#F6F4EF] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#DED7CA] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-widest text-[#6D5037] uppercase">
              Conference Councils
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#2F2014] sm:text-4xl [text-wrap:balance]">
              Four Specialized Committees
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[#5E5449] sm:text-base">
            From classical United Nations organs to high-velocity Formula 1 executive governance,
            each committee runs online with dedicated chairs and full delegate portfolios.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {COMMITTEES.map((committee) => {
            const previewList = committee.portfolios.slice(0, 6);
            const remainingCount = committee.portfolios.length - previewList.length;

            return (
              <article
                key={committee.id}
                className="flex flex-col justify-between rounded-xl border border-[#D8CEBE] bg-[#FAF8F4] p-6 transition-colors duration-150 hover:border-[#9E7F5E] sm:p-8"
              >
                <div>
                  {/* Quiet 1-line unboxed editorial metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6D5037]">
                    <span className="font-mono font-medium tabular-nums">{committee.index}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium">{committee.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {committee.portfolios.length} {committee.portfolioLabel}
                    </span>
                  </div>

                  <div className="mt-3 flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-2xl font-bold text-[#2F2014]">
                      {committee.acronym}
                    </h3>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#5A432E]">{committee.name}</p>

                  <p className="mt-4 text-sm leading-relaxed text-[#4E443A]">
                    {committee.summary}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#6B5E50]">
                    {committee.mandate}
                  </p>

                  {/* Sample delegations preview */}
                  <div className="mt-5 border-t border-[#E6DFD3] pt-4">
                    <p className="text-xs font-medium text-[#7A6A58]">
                      Sample Portfolios:
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#3D2F22]">
                      {previewList.join(' · ')}
                      {remainingCount > 0 && (
                        <span className="text-[#7A6A58]">
                          {' '}
                          · +{remainingCount} more in matrix
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E6DFD3] pt-5">
                  <button
                    type="button"
                    onClick={() => onExploreMatrix(committee.id)}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-apemun-gradient px-4 py-2 text-xs font-semibold text-[#FAF8F4] transition-opacity hover:opacity-95 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#352518]"
                  >
                    <span>Explore {committee.acronym} Matrix</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectForRegistration(committee.id)}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-[#C7B9A5] bg-transparent px-4 py-2 text-xs font-semibold text-[#2F2014] transition-colors hover:bg-[#EFEAE0] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D5037]"
                  >
                    Apply for {committee.acronym}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Official Awards Across Committees */}
        <div className="mt-10 overflow-hidden rounded-xl border border-[#D8CEBE] bg-[#FAF8F4]">
          <div className="flex flex-col justify-between gap-2 border-b border-[#E5DEC9] bg-[#F4F0E7] px-6 py-5 sm:flex-row sm:items-center sm:px-8">
            <div className="flex items-center gap-3">
              <Award className="h-5 w-5 shrink-0 text-[#6D5037]" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-xl font-bold text-[#2F2014]">
                  Official Committee Awards
                </h3>
                <p className="text-xs text-[#6B5E50]">
                  UNHRC, UNSC &amp; UNODC confer all 4 distinctions; FIA confers the 3 delegate
                  distinctions.
                </p>
              </div>
            </div>
            <span className="font-mono text-xs font-medium text-[#5A432E] tabular-nums">
              UN Councils: 4 · FIA: 3
            </span>
          </div>

          <dl className="grid grid-cols-1 gap-px bg-[#E5DEC9] sm:grid-cols-2 lg:grid-cols-4">
            {COMMITTEE_AWARDS.map((award) => (
              <div key={award.title} className="bg-[#FAF8F4] p-6">
                <dt className="flex items-baseline gap-2">
                  <span className="font-mono text-xs font-medium text-[#8C6F52] tabular-nums">
                    {award.index}
                  </span>
                  <span className="font-serif text-lg font-bold text-[#2F2014]">
                    {award.title}
                  </span>
                </dt>
                <dd className="mt-1.5 text-xs font-medium text-[#6D5037]">
                  {award.eligibility}
                </dd>
                <dd className="mt-2 text-xs leading-relaxed text-[#5E5449]">
                  {award.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
