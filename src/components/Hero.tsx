import { useState } from 'react';
import { ArrowRight, ExternalLink, Globe } from 'lucide-react';
import { CONFERENCE_INFO, TOTAL_ALLOCATIONS } from '../data/apemunData';

interface HeroProps {
  onRegisterClick: () => void;
  onExploreCommittees: () => void;
}

export function Hero({ onRegisterClick, onExploreCommittees }: HeroProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-[#DED7CA] bg-apemun-gradient-soft"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* 2-Column Editorial Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Diplomatic Proposition & Primary Action */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium tracking-widest text-[#6D5037] uppercase">
              25–27 December 2026 <span aria-hidden="true" className="mx-1.5 text-[#A68868]">·</span>{' '}
              Online via Google Meet <span aria-hidden="true" className="mx-1.5 text-[#A68868]">·</span>{' '}
              3-Day Conference
            </p>

            <h1 className="mt-4 font-serif text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[1.1] tracking-tight text-[#2F2014] [text-wrap:balance]">
              Global Diplomacy &amp; Executive Governance,{' '}
              <span className="text-apemun-gradient italic font-semibold">
                Convened Online
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#52483E] sm:text-lg">
              APEMUN 2026 unites delegates worldwide across three days of live Google Meet
              sessions in four specialized councils: UNHRC, UNSC, UNODC, and FIA (Formula 1).
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRegisterClick}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-apemun-gradient px-6 py-3 text-sm font-semibold text-[#FAF8F4] shadow-sm transition-transform duration-150 hover:opacity-95 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#352518]"
              >
                <span>Register as Delegate</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreCommittees}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#C7B9A5] bg-[#FAF8F4] px-5 py-3 text-sm font-semibold text-[#2F2014] transition-colors duration-150 hover:border-[#8C6F52] hover:bg-[#EFEAE0] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D5037]"
              >
                Browse Committees
              </button>

              <a
                href={CONFERENCE_INFO.mymunUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-sm font-medium text-[#6D5037] underline decoration-[#C5AE91] underline-offset-4 transition-colors hover:text-[#2F2014] hover:decoration-[#2F2014] whitespace-nowrap shrink-0"
              >
                <span>MyMUN Listing</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Official APEMUN 2026 Emblem Showcase */}
          <div className="flex lg:col-span-5">
            <div className="relative flex w-full flex-col justify-between rounded-2xl border border-[#D8CEBE] bg-[#F4F2ED] p-6 shadow-sm sm:p-8">
              {/* Subtle geometric accent frame inspired by the logo's bronze gradient */}
              <div
                aria-hidden="true"
                className="h-1.5 w-full rounded-full bg-apemun-gradient"
              />

              <div className="my-6 flex flex-1 items-center justify-center">
                {!logoError ? (
                  <img
                    src={CONFERENCE_INFO.logoPath}
                    alt="APEMUN 2026 Model United Nations Official Emblem"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="h-auto w-full max-w-[300px] rounded-xl object-contain sm:max-w-[340px]"
                  />
                ) : (
                  <div className="flex h-64 w-64 flex-col items-center justify-center rounded-xl border border-[#D8CEBE] bg-apemun-gradient p-6 text-center text-[#FAF8F4]">
                    <Globe className="h-12 w-12 opacity-90" />
                    <span className="mt-3 font-serif text-2xl font-bold">APEMUN 2026</span>
                    <span className="mt-1 text-xs tracking-wider uppercase opacity-80">
                      Model United Nations
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-[#DED7CA] pt-4 text-xs text-[#6B5D4E]">
                <span>Official Conference Crest</span>
                <span aria-hidden="true">·</span>
                <a
                  href={`mailto:${CONFERENCE_INFO.email}`}
                  className="font-medium text-[#352518] hover:underline truncate max-w-[200px]"
                >
                  {CONFERENCE_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Operational Utility Strip */}
        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#D8CEBE] bg-[#D8CEBE] lg:mt-14 lg:grid-cols-4">
          <div className="bg-[#FAF8F4] px-5 py-4 sm:px-6">
            <dt className="text-xs font-medium tracking-wider text-[#7A6A58] uppercase">
              01 · Dates
            </dt>
            <dd className="mt-1 font-serif text-lg font-semibold text-[#2F2014] sm:text-xl">
              25–27 Dec 2026
            </dd>
          </div>

          <div className="bg-[#FAF8F4] px-5 py-4 sm:px-6">
            <dt className="text-xs font-medium tracking-wider text-[#7A6A58] uppercase">
              02 · Live Venue
            </dt>
            <dd className="mt-1 font-serif text-lg font-semibold text-[#2F2014] sm:text-xl">
              Google Meet
            </dd>
          </div>

          <div className="bg-[#FAF8F4] px-5 py-4 sm:px-6">
            <dt className="text-xs font-medium tracking-wider text-[#7A6A58] uppercase">
              03 · Matrix Size
            </dt>
            <dd className="mt-1 font-serif text-lg font-semibold text-[#2F2014] sm:text-xl tabular-nums">
              04 Councils · {TOTAL_ALLOCATIONS} Seats
            </dd>
          </div>

          <div className="bg-[#FAF8F4] px-5 py-4 sm:px-6">
            <dt className="text-xs font-medium tracking-wider text-[#7A6A58] uppercase">
              04 · Itinerary
            </dt>
            <dd className="mt-1 font-serif text-lg font-semibold text-[#2F2014] sm:text-xl">
              Sent 1 Week Prior
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
