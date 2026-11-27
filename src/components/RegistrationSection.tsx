import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Award, Check, Copy, ExternalLink, FileText, Mail, Send } from 'lucide-react';
import { COMMITTEES, CommitteeId, CONFERENCE_INFO } from '../data/apemunData';
import { DelegatePortalTools, PortalToolTab } from './DelegatePortalTools';

interface RegistrationSectionProps {
  preferredFirst?: { committeeId: CommitteeId; portfolio?: string } | null;
}

interface SubmittedApplication {
  fullName: string;
  email: string;
  institution: string;
  experience: string;
  firstCommittee: CommitteeId;
  firstPortfolio: string;
  secondCommittee: CommitteeId;
  secondPortfolio: string;
  notes: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function RegistrationSection({ preferredFirst }: RegistrationSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [institution, setInstitution] = useState('');
  const [experience, setExperience] = useState('1–3 Conferences');
  const [firstCommittee, setFirstCommittee] = useState<CommitteeId>('UNHRC');
  const [firstPortfolio, setFirstPortfolio] = useState<string>(COMMITTEES[0].portfolios[0]);
  const [secondCommittee, setSecondCommittee] = useState<CommitteeId>('UNSC');
  const [secondPortfolio, setSecondPortfolio] = useState<string>(COMMITTEES[1].portfolios[0]);
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<{ fullName?: string; email?: string }>({});
  const [submitted, setSubmitted] = useState<SubmittedApplication | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeToolTab, setActiveToolTab] = useState<PortalToolTab>('badge');

  const firstCommitteeObj = useMemo(
    () => COMMITTEES.find((c) => c.id === firstCommittee) ?? COMMITTEES[0],
    [firstCommittee]
  );

  const secondCommitteeObj = useMemo(
    () => COMMITTEES.find((c) => c.id === secondCommittee) ?? COMMITTEES[1],
    [secondCommittee]
  );

  // Sync external portfolio clicks from Committees or Country Matrix sections
  useEffect(() => {
    if (!preferredFirst) return;
    const committee = COMMITTEES.find((c) => c.id === preferredFirst.committeeId);
    if (!committee) return;
    setFirstCommittee(committee.id);
    if (preferredFirst.portfolio && committee.portfolios.includes(preferredFirst.portfolio)) {
      setFirstPortfolio(preferredFirst.portfolio);
    } else {
      setFirstPortfolio(committee.portfolios[0]);
    }
    setSubmitted(null);
  }, [preferredFirst]);

  const handleFirstCommitteeChange = (newId: CommitteeId) => {
    setFirstCommittee(newId);
    const committee = COMMITTEES.find((c) => c.id === newId);
    if (committee) {
      setFirstPortfolio(committee.portfolios[0]);
    }
  };

  const handleSecondCommitteeChange = (newId: CommitteeId) => {
    setSecondCommittee(newId);
    const committee = COMMITTEES.find((c) => c.id === newId);
    if (committee) {
      setSecondPortfolio(committee.portfolios[0]);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONFERENCE_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { fullName?: string; email?: string } = {};

    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted({
      fullName: fullName.trim(),
      email: email.trim(),
      institution: institution.trim() || 'Independent Delegate',
      experience,
      firstCommittee,
      firstPortfolio,
      secondCommittee,
      secondPortfolio,
      notes: notes.trim(),
    });
  };

  const buildMailtoHref = (app: SubmittedApplication) => {
    const subject = encodeURIComponent(
      `APEMUN 2026 Delegate Portfolio Request — ${app.fullName}`
    );
    const body = encodeURIComponent(
      [
        'Dear APEMUN 2026 Secretariat,',
        '',
        'I would like to submit my delegate registration & portfolio preferences for APEMUN 2026 (Online):',
        '',
        `Full Name: ${app.fullName}`,
        `Email: ${app.email}`,
        `Institution / Delegation: ${app.institution}`,
        `MUN Experience: ${app.experience}`,
        `1st Preference: ${app.firstCommittee} — ${app.firstPortfolio}`,
        `2nd Preference: ${app.secondCommittee} — ${app.secondPortfolio}`,
        app.notes ? `Additional Notes: ${app.notes}` : '',
        '',
        'Thank you!',
      ]
        .filter(Boolean)
        .join('\n')
    );
    return `mailto:${CONFERENCE_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="registration" className="bg-[#F6F4EF] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#DED7CA] pb-8">
          <p className="text-xs font-medium tracking-widest text-[#6D5037] uppercase">
            Delegate Portal &amp; Registration
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#2F2014] sm:text-4xl [text-wrap:balance]">
            Register, Request Portfolio &amp; Prepare Materials
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5E5449] sm:text-base">
            Complete your official conference registration on MyMUN, submit your preferred
            country or FIA portfolio, download your delegate badge, and create PDFs for the
            Secretariat.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: MyMUN Official Portal + Contact Info */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Signature Logo-Gradient MyMUN Card */}
            <div className="rounded-2xl bg-apemun-gradient p-6 text-[#FAF8F4] shadow-sm sm:p-8">
              <p className="text-xs font-medium tracking-widest text-[#DFCBB3] uppercase">
                Official Registration Portal
              </p>
              <h3 className="mt-2 font-serif text-2xl font-bold text-[#FAF8F4]">
                MyMUN — APEMUN 2026
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#EFE6D9]">
                All official delegate applications and conference updates are hosted through our
                verified MyMUN conference listing. APEMUN 2026 is held 100% online, welcoming
                delegates globally.
              </p>

              <dl className="mt-6 space-y-2.5 border-t border-[#FAF8F4]/20 pt-5 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#DFCBB3]">Conference Dates</dt>
                  <dd className="font-semibold text-[#FAF8F4]">25–27 December 2026 (3 Days)</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#DFCBB3]">Online Venue</dt>
                  <dd className="font-semibold text-[#FAF8F4]">Google Meet</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#DFCBB3]">Itinerary Release</dt>
                  <dd className="font-semibold text-[#FAF8F4]">1 week before conference</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#DFCBB3]">Councils</dt>
                  <dd className="font-semibold text-[#FAF8F4]">UNHRC · UNSC · UNODC · FIA</dd>
                </div>
              </dl>

              <a
                href={CONFERENCE_INFO.mymunUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#FAF8F4] px-5 py-3 text-sm font-semibold text-[#2F2014] transition-colors hover:bg-[#EFEAE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F4]"
              >
                <span>Open MyMUN Registration</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Contact & Secretariat Card */}
            <div
              id="contact"
              className="rounded-2xl border border-[#D8CEBE] bg-[#FAF8F4] p-6 sm:p-8"
            >
              <p className="text-xs font-medium tracking-widest text-[#6D5037] uppercase">
                Secretariat &amp; Support
              </p>
              <h3 className="mt-2 font-serif text-xl font-bold text-[#2F2014]">
                Further Information
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5E5449]">
                Have questions regarding committee rules of procedure, group delegations, or online
                session scheduling? Contact our Secretariat directly.
              </p>

              <div className="mt-5 rounded-xl border border-[#E2D9CB] bg-[#F4F0E7] p-4">
                <span className="block text-xs text-[#7A6A58]">Official Email</span>
                <a
                  href={`mailto:${CONFERENCE_INFO.email}`}
                  className="mt-1 block break-all font-mono text-sm font-medium text-[#2F2014] hover:text-[#6D5037] hover:underline"
                >
                  {CONFERENCE_INFO.email}
                </a>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={`mailto:${CONFERENCE_INFO.email}?subject=${encodeURIComponent(
                    'APEMUN 2026 Inquiry'
                  )}`}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#2F2014] px-4 py-2.5 text-xs font-semibold text-[#FAF8F4] transition-colors hover:bg-[#46311F] whitespace-nowrap"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#C7B9A5] bg-transparent px-4 py-2.5 text-xs font-semibold text-[#2F2014] transition-colors hover:bg-[#EFEAE0] whitespace-nowrap cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-[#352518]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Delegate Portfolio Preference Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#D8CEBE] bg-[#FAF8F4] p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-6">
                  <div className="border-b border-[#E2D9CB] pb-5">
                    <p className="text-xs font-semibold tracking-widest text-[#6D5037] uppercase">
                      Preference Dossier Ready
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-bold text-[#2F2014]">
                      Thank you, {submitted.fullName}
                    </h3>
                    <p className="mt-2 text-sm text-[#5E5449]">
                      Your APEMUN 2026 portfolio preferences have been compiled. Send this dossier
                      directly to our Secretariat or finalize your seat on MyMUN.
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 rounded-xl border border-[#E2D9CB] bg-[#F4F0E7] p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#7A6A58]">Delegate Email</dt>
                      <dd className="mt-0.5 font-medium text-[#2F2014] break-all">
                        {submitted.email}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#7A6A58]">Institution / Affiliation</dt>
                      <dd className="mt-0.5 font-medium text-[#2F2014]">
                        {submitted.institution}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#7A6A58]">1st Choice Allocation</dt>
                      <dd className="mt-0.5 font-semibold text-[#352518]">
                        {submitted.firstCommittee} — {submitted.firstPortfolio}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#7A6A58]">2nd Choice Allocation</dt>
                      <dd className="mt-0.5 font-semibold text-[#352518]">
                        {submitted.secondCommittee} — {submitted.secondPortfolio}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildMailtoHref(submitted)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-apemun-gradient px-5 py-2.5 text-xs font-semibold text-[#FAF8F4] transition-opacity hover:opacity-95 whitespace-nowrap"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Email Dossier to Secretariat</span>
                    </a>

                    <a
                      href={CONFERENCE_INFO.mymunUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#352518] px-5 py-2.5 text-xs font-semibold text-[#2F2014] transition-colors hover:bg-[#EFEAE0] whitespace-nowrap"
                    >
                      <span>Proceed to MyMUN</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveToolTab('badge');
                        document
                          .getElementById('delegate-tools')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#C7B9A5] bg-[#F4F0E7] px-4 py-2.5 text-xs font-semibold text-[#2F2014] transition-colors hover:bg-[#EFEAE0] whitespace-nowrap cursor-pointer"
                    >
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Generate Badge</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveToolTab('pdf');
                        document
                          .getElementById('delegate-tools')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#C7B9A5] bg-[#F4F0E7] px-4 py-2.5 text-xs font-semibold text-[#2F2014] transition-colors hover:bg-[#EFEAE0] whitespace-nowrap cursor-pointer"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Create PDF</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg px-4 py-2.5 text-xs font-semibold text-[#6D5037] hover:bg-[#EFEAE0] cursor-pointer"
                    >
                      Edit Preferences
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-[#2F2014]">
                      Delegate Portfolio Request
                    </h3>
                    <p className="mt-1 text-sm text-[#5E5449]">
                      Select your first and second committee preferences to prepare your delegate
                      application.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="delegate-name"
                        className="block text-xs font-semibold text-[#352518]"
                      >
                        Full Name <span className="text-[#8C6F52]">*</span>
                      </label>
                      <input
                        id="delegate-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        placeholder="e.g. Aarav Mehta"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D5CCB9] bg-[#F6F4EF] px-3.5 py-2 text-sm text-[#2F2014] placeholder-[#8A7A68] focus:border-[#6D5037] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1 text-xs font-medium text-[#8A2C17]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="delegate-email"
                        className="block text-xs font-semibold text-[#352518]"
                      >
                        Email Address <span className="text-[#8C6F52]">*</span>
                      </label>
                      <input
                        id="delegate-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="delegate@example.com"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D5CCB9] bg-[#F6F4EF] px-3.5 py-2 text-sm text-[#2F2014] placeholder-[#8A7A68] focus:border-[#6D5037] focus:outline-none"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1 text-xs font-medium text-[#8A2C17]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="delegate-institution"
                        className="block text-xs font-semibold text-[#352518]"
                      >
                        School / University / Delegation
                      </label>
                      <input
                        id="delegate-institution"
                        type="text"
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                        placeholder="Optional (or Independent)"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D5CCB9] bg-[#F6F4EF] px-3.5 py-2 text-sm text-[#2F2014] placeholder-[#8A7A68] focus:border-[#6D5037] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="delegate-experience"
                        className="block text-xs font-semibold text-[#352518]"
                      >
                        MUN Experience
                      </label>
                      <select
                        id="delegate-experience"
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D5CCB9] bg-[#F6F4EF] px-3.5 py-2 text-sm text-[#2F2014] focus:border-[#6D5037] focus:outline-none"
                      >
                        <option value="First-Time Delegate">First-Time Delegate</option>
                        <option value="1–3 Conferences">1–3 Conferences</option>
                        <option value="4–7 Conferences">4–7 Conferences</option>
                        <option value="8+ Conferences">8+ Conferences</option>
                      </select>
                    </div>
                  </div>

                  {/* 1st Preference */}
                  <div className="rounded-xl border border-[#E2D9CB] bg-[#F4F0E7] p-4">
                    <p className="text-xs font-semibold tracking-wider text-[#6D5037] uppercase">
                      1st Preference Allocation
                    </p>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="first-committee"
                          className="block text-xs font-medium text-[#5E5449]"
                        >
                          Committee
                        </label>
                        <select
                          id="first-committee"
                          value={firstCommittee}
                          onChange={(e) =>
                            handleFirstCommitteeChange(e.target.value as CommitteeId)
                          }
                          className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D5CCB9] bg-[#FAF8F4] px-3 py-2 text-sm text-[#2F2014] focus:border-[#6D5037] focus:outline-none"
                        >
                          {COMMITTEES.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.acronym} ({c.portfolios.length})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="first-portfolio"
                          className="block text-xs font-medium text-[#5E5449]"
                        >
                          Country / Portfolio
                        </label>
                        <select
                          id="first-portfolio"
                          value={firstPortfolio}
                          onChange={(e) => setFirstPortfolio(e.target.value)}
                          className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D5CCB9] bg-[#FAF8F4] px-3 py-2 text-sm text-[#2F2014] focus:border-[#6D5037] focus:outline-none"
                        >
                          {firstCommitteeObj.portfolios.map((p) => (
                            <option key={p} value={p}>
                              {p}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* 2nd Preference */}
                  <div className="rounded-xl border border-[#E2D9CB] bg-[#F4F0E7] p-4">
                    <p className="text-xs font-semibold tracking-wider text-[#6D5037] uppercase">
                      2nd Preference Allocation
                    </p>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="second-committee"
                          className="block text-xs font-medium text-[#5E5449]"
                        >
                          Committee
                        </label>
                        <select
                          id="second-committee"
                          value={secondCommittee}
                          onChange={(e) =>
                            handleSecondCommitteeChange(e.target.value as CommitteeId)
                          }
                          className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D5CCB9] bg-[#FAF8F4] px-3 py-2 text-sm text-[#2F2014] focus:border-[#6D5037] focus:outline-none"
                        >
                          {COMMITTEES.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.acronym} ({c.portfolios.length})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="second-portfolio"
                          className="block text-xs font-medium text-[#5E5449]"
                        >
                          Country / Portfolio
                        </label>
                        <select
                          id="second-portfolio"
                          value={secondPortfolio}
                          onChange={(e) => setSecondPortfolio(e.target.value)}
                          className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D5CCB9] bg-[#FAF8F4] px-3 py-2 text-sm text-[#2F2014] focus:border-[#6D5037] focus:outline-none"
                        >
                          {secondCommitteeObj.portfolios.map((p) => (
                            <option key={p} value={p}>
                              {p}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="delegate-notes"
                      className="block text-xs font-semibold text-[#352518]"
                    >
                      Additional Notes (Optional)
                    </label>
                    <textarea
                      id="delegate-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Any timezone considerations, MyMUN username, or delegation remarks..."
                      className="mt-1.5 w-full rounded-lg border border-[#D5CCB9] bg-[#F6F4EF] px-3.5 py-2.5 text-sm text-[#2F2014] placeholder-[#8A7A68] focus:border-[#6D5037] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-apemun-gradient px-6 py-3 text-sm font-semibold text-[#FAF8F4] shadow-sm transition-opacity hover:opacity-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#352518]"
                    >
                      <span>Prepare Registration Dossier</span>
                    </button>

                    <span className="text-xs text-[#6B5D4E]">
                      Direct inquiries: {CONFERENCE_INFO.email}
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Delegate Portal Toolkit: Badge Generator & Secretariat PDF Creator */}
        <DelegatePortalTools
          activeTab={activeToolTab}
          onTabChange={setActiveToolTab}
          delegateName={fullName}
          delegateEmail={email}
          institution={institution}
          committeeId={firstCommittee}
          portfolio={firstPortfolio}
          onDelegateNameChange={setFullName}
          onDelegateEmailChange={setEmail}
          onInstitutionChange={setInstitution}
          onPortfolioChange={(committeeId, portfolio) => {
            setFirstCommittee(committeeId);
            setFirstPortfolio(portfolio);
          }}
        />
      </div>
    </section>
  );
}
