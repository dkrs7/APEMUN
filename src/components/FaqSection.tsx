import { useState } from 'react';
import { ChevronDown, Mail } from 'lucide-react';
import { CONFERENCE_INFO, FAQ_ITEMS } from '../data/apemunData';

export function FaqSection() {
  const [openIds, setOpenIds] = useState<string[]>([FAQ_ITEMS[0].id]);

  const allExpanded = openIds.length === FAQ_ITEMS.length;

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenIds([]);
    } else {
      setOpenIds(FAQ_ITEMS.map((item) => item.id));
    }
  };

  return (
    <section id="faq" className="border-b border-[#DED7CA] bg-[#F6F4EF] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#DED7CA] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-widest text-[#6D5037] uppercase">
              Delegate Handbook &amp; Logistics
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#2F2014] sm:text-4xl [text-wrap:balance]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 md:justify-end">
            <p className="max-w-md text-sm leading-relaxed text-[#5E5449]">
              Essential guidelines on conference rules, formal dress code, Google Meet setup, and
              the 25–27 December schedule.
            </p>
            <button
              type="button"
              onClick={handleToggleAll}
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-[#C7B9A5] bg-[#FAF8F4] px-3.5 py-2 text-xs font-semibold text-[#2F2014] transition-colors hover:bg-[#EFEAE0] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D5037]"
            >
              {allExpanded ? 'Collapse All' : 'Expand All'}
            </button>
          </div>
        </div>

        {/* Collapsible Accordion List */}
        <div className="mt-10 divide-y divide-[#DED7CA] overflow-hidden rounded-2xl border border-[#D8CEBE] bg-[#FAF8F4]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openIds.includes(item.id);
            const buttonId = `faq-btn-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div key={item.id} className="transition-colors duration-150">
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F3EFE6] sm:px-7 sm:py-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#6D5037]"
                  >
                    <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                      <span className="font-mono text-xs font-medium text-[#8C6F52] tabular-nums shrink-0">
                        {item.index} <span aria-hidden="true">·</span> {item.topic}
                      </span>
                      <span className="font-serif text-base font-semibold text-[#2F2014] sm:text-lg">
                        {item.question}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150 ${
                        isOpen
                          ? 'border-[#352518] bg-apemun-gradient text-[#FAF8F4]'
                          : 'border-[#D8CEBE] bg-[#F6F4EF] text-[#5E5449]'
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="border-t border-[#ECE6DA] bg-[#F6F4EF]/70 px-5 py-4 sm:px-7 sm:py-5"
                  >
                    <p className="max-w-3xl text-sm leading-relaxed text-[#4A4036] sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct Secretariat Prompt */}
        <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-[#D8CEBE] bg-[#EFEBE2] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <p className="text-sm text-[#4A4036]">
            Need clarification on committee rules, timezone timings, or Google Meet access?
          </p>
          <a
            href={`mailto:${CONFERENCE_INFO.email}?subject=${encodeURIComponent(
              'APEMUN 2026 Delegate Question'
            )}`}
            className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold text-[#2F2014] underline decoration-[#9E7F5E] underline-offset-4 transition-colors hover:text-[#6D5037] whitespace-nowrap shrink-0"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ask {CONFERENCE_INFO.email}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
