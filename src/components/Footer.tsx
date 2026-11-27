import { ExternalLink, Mail } from 'lucide-react';
import { CONFERENCE_INFO } from '../data/apemunData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#D8CEBE] bg-[#2F2014] text-[#F6F4EF]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <span className="font-serif text-2xl font-bold tracking-tight text-[#FAF8F4]">
              APEMUN 2026
            </span>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#D6C5AE]">
              Model United Nations · 25–27 December 2026 · Online via Google Meet. Convening
              UNHRC, UNSC, UNODC, and FIA (Formula 1) delegates worldwide.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#C5AE91] uppercase">
              Navigation
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#EDE8DF]">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'committees', label: 'Committees' },
                { id: 'matrix', label: 'Country Matrix' },
                { id: 'faq', label: 'FAQ' },
                { id: 'registration', label: 'Registration' },
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="transition-colors hover:text-[#C5AE91]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#C5AE91] uppercase">
              Official Links &amp; Inquiries
            </h3>
            <div className="mt-3 space-y-3 text-sm">
              <a
                href={`mailto:${CONFERENCE_INFO.email}`}
                className="flex items-center gap-2 text-[#FAF8F4] transition-colors hover:text-[#C5AE91]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#C5AE91]" aria-hidden="true" />
                <span className="break-all">{CONFERENCE_INFO.email}</span>
              </a>

              <a
                href={CONFERENCE_INFO.mymunUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#FAF8F4] transition-colors hover:text-[#C5AE91]"
              >
                <ExternalLink className="h-4 w-4 shrink-0 text-[#C5AE91]" aria-hidden="true" />
                <span>mymun.com/conferences/apemun-2026</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#4B3726] pt-6 text-xs text-[#C5AE91] sm:flex-row sm:items-center">
          <p>© 2026 APEMUN Secretariat. All rights reserved.</p>
          <p>25–27 Dec 2026 · 100% Online via Google Meet</p>
        </div>
      </div>
    </footer>
  );
}
