import { useMemo, useState } from 'react';
import { jsPDF } from 'jspdf';
import { Check, Copy, FileDown, Mail, Plus, Trash2 } from 'lucide-react';
import { COMMITTEES, CommitteeId, CONFERENCE_INFO } from '../data/apemunData';

interface SecretariatPdfToolProps {
  delegateName: string;
  delegateEmail: string;
  institution: string;
  committeeId: CommitteeId;
  portfolio: string;
  onDelegateNameChange: (name: string) => void;
  onDelegateEmailChange: (email: string) => void;
  onPortfolioChange: (committeeId: CommitteeId, portfolio: string) => void;
}

type DocumentType =
  | 'Position Paper'
  | 'Delegate Dossier'
  | 'Opening Speech'
  | 'Working Paper'
  | 'Custom Document';

interface PdfSection {
  id: string;
  heading: string;
  body: string;
}

const DOC_TYPES: DocumentType[] = [
  'Position Paper',
  'Delegate Dossier',
  'Opening Speech',
  'Working Paper',
  'Custom Document',
];

function getStarterSections(docType: DocumentType): PdfSection[] {
  if (docType === 'Position Paper') {
    return [
      {
        id: 'sec-1',
        heading: 'I. Background & National Policy Stance',
        body: '',
      },
      {
        id: 'sec-2',
        heading: 'II. Past International Actions & Frameworks',
        body: '',
      },
      {
        id: 'sec-3',
        heading: 'III. Proposed Solutions & Recommendations',
        body: '',
      },
    ];
  }

  if (docType === 'Opening Speech') {
    return [
      {
        id: 'sec-1',
        heading: 'Opening Address to the Committee',
        body: '',
      },
    ];
  }

  if (docType === 'Working Paper') {
    return [
      {
        id: 'sec-1',
        heading: 'Preambulatory Context & Objectives',
        body: '',
      },
      {
        id: 'sec-2',
        heading: 'Operative Clauses & Implementation',
        body: '',
      },
    ];
  }

  return [
    {
      id: 'sec-1',
      heading: 'Document Body',
      body: '',
    },
  ];
}

async function loadLogoPngDataUrl(src: string): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || 256;
        canvas.height = img.naturalHeight || 256;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0);
        resolve(canvas.toDataURL('image/png'));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export function SecretariatPdfTool({
  delegateName,
  delegateEmail,
  institution,
  committeeId,
  portfolio,
  onDelegateNameChange,
  onDelegateEmailChange,
  onPortfolioChange,
}: SecretariatPdfToolProps) {
  const [docType, setDocType] = useState<DocumentType>('Position Paper');
  const [docTitle, setDocTitle] = useState('');
  const [agendaTopic, setAgendaTopic] = useState('');
  const [sections, setSections] = useState<PdfSection[]>(() =>
    getStarterSections('Position Paper')
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [pdfReadyMsg, setPdfReadyMsg] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const committeeObj = useMemo(
    () => COMMITTEES.find((c) => c.id === committeeId) ?? COMMITTEES[0],
    [committeeId]
  );

  const resolvedTitle = docTitle.trim() || `${docType} — ${portfolio}`;

  const totalWords = useMemo(() => {
    const text = sections
      .map((s) => `${s.heading} ${s.body}`)
      .join(' ')
      .trim();
    return text ? text.split(/\s+/).length : 0;
  }, [sections]);

  const handleDocTypeChange = (nextType: DocumentType) => {
    setDocType(nextType);
    const hasWrittenBody = sections.some((s) => s.body.trim().length > 0);
    if (!hasWrittenBody) {
      setSections(getStarterSections(nextType));
    }
    setPdfReadyMsg(null);
  };

  const handleSectionChange = (
    id: string,
    field: 'heading' | 'body',
    value: string
  ) => {
    setSections((prev) =>
      prev.map((sec) => (sec.id === id ? { ...sec, [field]: value } : sec))
    );
    if (errorMsg) setErrorMsg(null);
    if (pdfReadyMsg) setPdfReadyMsg(null);
  };

  const handleAddSection = () => {
    setSections((prev) => [
      ...prev,
      {
        id: `sec-${Date.now()}`,
        heading: `Section ${prev.length + 1}`,
        body: '',
      },
    ]);
  };

  const handleRemoveSection = (id: string) => {
    if (sections.length <= 1) return;
    setSections((prev) => prev.filter((sec) => sec.id !== id));
  };

  const handleDownloadPdf = async () => {
    const hasContent = sections.some((s) => s.body.trim().length > 0);
    if (!hasContent) {
      setErrorMsg('Please write content in at least one section before generating your PDF.');
      return;
    }

    setErrorMsg(null);
    setIsGenerating(true);
    setPdfReadyMsg(null);

    try {
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'pt',
        format: 'a4',
      });

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 52;
      const contentWidth = pageWidth - margin * 2;
      let y = 52;

      // Top bronze accent bar
      doc.setFillColor(53, 37, 24);
      doc.rect(margin, y, contentWidth, 4, 'F');
      y += 22;

      // Optional Logo on top right
      const logoPng = await loadLogoPngDataUrl(CONFERENCE_INFO.logoPath);
      if (logoPng) {
        doc.addImage(logoPng, 'PNG', pageWidth - margin - 52, y - 8, 52, 52);
      }

      // Institutional Header
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(109, 80, 55);
      doc.text('APEMUN 2026  ·  MODEL UNITED NATIONS', margin, y + 6);

      doc.setFont('times', 'bold');
      doc.setFontSize(20);
      doc.setTextColor(47, 32, 20);
      const titleLines = doc.splitTextToSize(resolvedTitle, contentWidth - 68);
      y += 26;
      for (const line of titleLines) {
        doc.text(line, margin, y);
        y += 24;
      }

      if (agendaTopic.trim()) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10.5);
        doc.setTextColor(94, 84, 73);
        const topicLines = doc.splitTextToSize(agendaTopic.trim(), contentWidth - 68);
        for (const line of topicLines) {
          doc.text(line, margin, y);
          y += 15;
        }
      }

      y = Math.max(y + 10, 146);

      // Metadata Block
      doc.setFillColor(244, 240, 231);
      doc.setDrawColor(216, 206, 190);
      doc.roundedRect(margin, y, contentWidth, 68, 4, 4, 'FD');

      const colMid = margin + contentWidth / 2;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(122, 106, 88);
      doc.text('COMMITTEE & PORTFOLIO', margin + 14, y + 18);
      doc.text('DOCUMENT TYPE', colMid + 10, y + 18);
      doc.text('DELEGATE', margin + 14, y + 46);
      doc.text('CONFERENCE SCHEDULE', colMid + 10, y + 46);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(47, 32, 20);
      doc.text(`${committeeObj.acronym} — ${portfolio}`, margin + 14, y + 32);
      doc.text(docType, colMid + 10, y + 32);
      const authorLabel = [
        delegateName.trim() || 'APEMUN Delegate',
        institution.trim() ? `(${institution.trim()})` : '',
      ]
        .filter(Boolean)
        .join(' ');
      doc.text(authorLabel.slice(0, 44), margin + 14, y + 60);
      doc.text('25–27 Dec 2026 · Google Meet', colMid + 10, y + 60);

      y += 92;

      const ensureSpace = (needed: number) => {
        if (y + needed > pageHeight - 64) {
          doc.addPage();
          y = 56;
        }
      };

      // Render Document Sections
      for (const sec of sections) {
        if (!sec.heading.trim() && !sec.body.trim()) continue;

        if (sec.heading.trim()) {
          ensureSpace(34);
          doc.setFont('times', 'bold');
          doc.setFontSize(13);
          doc.setTextColor(53, 37, 24);
          const headingLines = doc.splitTextToSize(sec.heading.trim(), contentWidth);
          for (const hLine of headingLines) {
            ensureSpace(20);
            doc.text(hLine, margin, y);
            y += 18;
          }
          doc.setDrawColor(222, 215, 202);
          doc.line(margin, y - 8, margin + contentWidth, y - 8);
          y += 6;
        }

        if (sec.body.trim()) {
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(10.5);
          doc.setTextColor(47, 42, 37);

          const paragraphs = sec.body.split(/\n+/);
          for (const para of paragraphs) {
            const trimmed = para.trim();
            if (!trimmed) {
              y += 8;
              continue;
            }
            const wrapped = doc.splitTextToSize(trimmed, contentWidth);
            for (const line of wrapped) {
              ensureSpace(16);
              doc.text(line, margin, y);
              y += 15;
            }
            y += 8;
          }
        }
        y += 10;
      }

      // Page footers across all pages
      const pageCount = doc.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setDrawColor(222, 215, 202);
        doc.line(margin, pageHeight - 44, pageWidth - margin, pageHeight - 44);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(122, 106, 88);
        doc.text(
          `APEMUN 2026 Secretariat · ${CONFERENCE_INFO.email}`,
          margin,
          pageHeight - 28
        );
        doc.text(`Page ${i} of ${pageCount}`, pageWidth - margin, pageHeight - 28, {
          align: 'right',
        });
      }

      const safeType = docType.replace(/[^a-zA-Z0-9]+/g, '-');
      const safePort = portfolio.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '');
      const filename = `APEMUN-2026-${safeType}-${committeeObj.acronym}-${safePort}.pdf`;
      doc.save(filename);

      setPdfReadyMsg(
        `Downloaded ${filename}. Attach this PDF when emailing ${CONFERENCE_INFO.email}.`
      );
    } catch {
      setErrorMsg('Unable to generate PDF. Please check your content and try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const buildSecretariatMailto = () => {
    const subject = encodeURIComponent(
      `APEMUN 2026 ${docType} Submission — ${committeeObj.acronym} (${portfolio})`
    );
    const bodyText = sections
      .filter((s) => s.heading.trim() || s.body.trim())
      .map((s) => `${s.heading.trim()}\n${s.body.trim()}`)
      .join('\n\n');

    const body = encodeURIComponent(
      [
        'Dear APEMUN 2026 Secretariat,',
        '',
        `Please find attached my ${docType} PDF for APEMUN 2026.`,
        '',
        `Delegate Name: ${delegateName.trim() || 'Not specified'}`,
        `Delegate Email: ${delegateEmail.trim() || 'Not specified'}`,
        `Institution: ${institution.trim() || 'Independent Delegate'}`,
        `Committee: ${committeeObj.acronym}`,
        `Portfolio / Role: ${portfolio}`,
        `Document Title: ${resolvedTitle}`,
        '',
        '[Please attach your downloaded PDF file before sending]',
        '',
        bodyText ? `--- Document Text Copy ---\n${bodyText.slice(0, 1200)}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    );

    return `mailto:${CONFERENCE_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyText = async () => {
    const formatted = [
      `APEMUN 2026 — ${resolvedTitle}`,
      `Committee: ${committeeObj.acronym} (${portfolio})`,
      `Author: ${delegateName.trim() || 'APEMUN Delegate'}`,
      '',
      ...sections
        .filter((s) => s.heading.trim() || s.body.trim())
        .map((s) => `${s.heading.trim()}\n${s.body.trim()}`),
    ].join('\n\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Editor Column */}
      <div className="space-y-5 lg:col-span-7">
        <div>
          <h3 className="font-serif text-2xl font-bold text-[#2F2014]">
            Secretariat PDF Creator
          </h3>
          <p className="mt-1 text-sm text-[#5E5449]">
            Compose a Position Paper, Delegate Dossier, Opening Speech, or any custom PDF of your
            choice, export it as a formatted A4 PDF, and send it to{' '}
            <span className="font-medium text-[#2F2014]">{CONFERENCE_INFO.email}</span>.
          </p>
        </div>

        {/* Document Type Selector */}
        <div>
          <span className="block text-xs font-semibold text-[#352518]">Document Type</span>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {DOC_TYPES.map((type) => {
              const active = docType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => handleDocTypeChange(type)}
                  className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'border-[#352518] bg-apemun-gradient text-[#FAF8F4]'
                      : 'border-[#D5CCB9] bg-[#F6F4EF] text-[#5E5449] hover:bg-[#EFEAE0] hover:text-[#2F2014]'
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
          {committeeId === 'FIA' && docType === 'Position Paper' && (
            <p className="mt-2 text-xs text-[#6D5037]">
              Note: FIA (Formula 1) does not award Best Position Paper, though you may still
              create and send any custom PDF to the Secretariat.
            </p>
          )}
        </div>

        {/* Author & Allocation Row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="pdf-author-name" className="block text-xs font-semibold text-[#352518]">
              Author Name
            </label>
            <input
              id="pdf-author-name"
              type="text"
              value={delegateName}
              onChange={(e) => onDelegateNameChange(e.target.value)}
              placeholder="e.g. Aarav Mehta"
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D5CCB9] bg-[#F6F4EF] px-3.5 py-2 text-sm text-[#2F2014] placeholder-[#8A7A68] focus:border-[#6D5037] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="pdf-author-email" className="block text-xs font-semibold text-[#352518]">
              Author Email
            </label>
            <input
              id="pdf-author-email"
              type="email"
              value={delegateEmail}
              onChange={(e) => onDelegateEmailChange(e.target.value)}
              placeholder="delegate@example.com"
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D5CCB9] bg-[#F6F4EF] px-3.5 py-2 text-sm text-[#2F2014] placeholder-[#8A7A68] focus:border-[#6D5037] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="pdf-committee" className="block text-xs font-semibold text-[#352518]">
              Committee
            </label>
            <select
              id="pdf-committee"
              value={committeeId}
              onChange={(e) => {
                const nextId = e.target.value as CommitteeId;
                const nextComm = COMMITTEES.find((c) => c.id === nextId);
                if (nextComm) {
                  onPortfolioChange(nextId, nextComm.portfolios[0]);
                }
              }}
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D5CCB9] bg-[#F6F4EF] px-3 py-2 text-sm text-[#2F2014] focus:border-[#6D5037] focus:outline-none"
            >
              {COMMITTEES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.acronym}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pdf-portfolio" className="block text-xs font-semibold text-[#352518]">
              Country / Role
            </label>
            <select
              id="pdf-portfolio"
              value={portfolio}
              onChange={(e) => onPortfolioChange(committeeId, e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D5CCB9] bg-[#F6F4EF] px-3 py-2 text-sm text-[#2F2014] focus:border-[#6D5037] focus:outline-none"
            >
              {committeeObj.portfolios.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Title & Agenda */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="pdf-doc-title" className="block text-xs font-semibold text-[#352518]">
              Document Title
            </label>
            <input
              id="pdf-doc-title"
              type="text"
              value={docTitle}
              onChange={(e) => setDocTitle(e.target.value)}
              placeholder={`${docType} — ${portfolio}`}
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D5CCB9] bg-[#F6F4EF] px-3.5 py-2 text-sm text-[#2F2014] placeholder-[#8A7A68] focus:border-[#6D5037] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="pdf-agenda" className="block text-xs font-semibold text-[#352518]">
              Agenda / Topic (Optional)
            </label>
            <input
              id="pdf-agenda"
              type="text"
              value={agendaTopic}
              onChange={(e) => setAgendaTopic(e.target.value)}
              placeholder="e.g. Strengthening Cross-Border Oversight"
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D5CCB9] bg-[#F6F4EF] px-3.5 py-2 text-sm text-[#2F2014] placeholder-[#8A7A68] focus:border-[#6D5037] focus:outline-none"
            />
          </div>
        </div>

        {/* Editable Sections */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#352518]">
              Document Sections <span className="font-mono text-[#7A6A58]">({totalWords} words)</span>
            </span>
            <button
              type="button"
              onClick={handleAddSection}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#C7B9A5] bg-[#F6F4EF] px-3 py-1.5 text-xs font-semibold text-[#2F2014] transition-colors hover:bg-[#EFEAE0] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Section</span>
            </button>
          </div>

          {sections.map((section, idx) => (
            <div
              key={section.id}
              className="rounded-xl border border-[#DFD7CA] bg-[#F4F0E7] p-4"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={section.heading}
                  onChange={(e) =>
                    handleSectionChange(section.id, 'heading', e.target.value)
                  }
                  aria-label={`Section ${idx + 1} heading`}
                  placeholder={`Section ${idx + 1} Heading`}
                  className="min-h-[40px] flex-1 rounded-lg border border-[#D5CCB9] bg-[#FAF8F4] px-3 py-1.5 text-sm font-semibold text-[#2F2014] focus:border-[#6D5037] focus:outline-none"
                />
                {sections.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveSection(section.id)}
                    aria-label={`Remove section ${idx + 1}`}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D5CCB9] bg-[#FAF8F4] text-[#6D5037] hover:bg-[#EFEAE0] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
              <textarea
                rows={4}
                value={section.body}
                onChange={(e) =>
                  handleSectionChange(section.id, 'body', e.target.value)
                }
                aria-label={`Section ${idx + 1} content`}
                placeholder="Write your policy points, speech text, or custom notes here..."
                className="mt-3 w-full rounded-lg border border-[#D5CCB9] bg-[#FAF8F4] px-3.5 py-2.5 text-sm leading-relaxed text-[#2F2014] placeholder-[#8A7A68] focus:border-[#6D5037] focus:outline-none"
              />
            </div>
          ))}
        </div>

        {errorMsg && (
          <p role="alert" className="text-xs font-medium text-[#8A2C17]">
            {errorMsg}
          </p>
        )}

        {pdfReadyMsg && (
          <p className="flex items-start gap-2 rounded-lg border border-[#C7B9A5] bg-[#EFEAE0] px-4 py-3 text-xs font-medium text-[#2F2014]">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#352518]" aria-hidden="true" />
            <span>{pdfReadyMsg}</span>
          </p>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            disabled={isGenerating}
            onClick={handleDownloadPdf}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-apemun-gradient px-5 py-2.5 text-xs font-semibold text-[#FAF8F4] shadow-sm transition-opacity hover:opacity-95 disabled:opacity-60 whitespace-nowrap cursor-pointer"
          >
            <FileDown className="h-4 w-4" aria-hidden="true" />
            <span>{isGenerating ? 'Generating PDF...' : 'Download PDF'}</span>
          </button>

          <a
            href={buildSecretariatMailto()}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#352518] bg-transparent px-4 py-2.5 text-xs font-semibold text-[#2F2014] transition-colors hover:bg-[#EFEAE0] whitespace-nowrap"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email Secretariat</span>
          </a>

          <button
            type="button"
            onClick={handleCopyText}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#C7B9A5] bg-transparent px-4 py-2.5 text-xs font-semibold text-[#2F2014] transition-colors hover:bg-[#EFEAE0] whitespace-nowrap cursor-pointer"
          >
            {copiedSummary ? (
              <>
                <Check className="h-4 w-4 text-[#352518]" aria-hidden="true" />
                <span>Copied Text</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Text</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Live PDF Sheet Preview Column */}
      <div className="flex flex-col rounded-2xl border border-[#DFD7CA] bg-[#EFEBE2] p-5 sm:p-6 lg:col-span-5">
        <div className="mb-3 flex items-center justify-between text-xs text-[#6D5037]">
          <span className="font-medium tracking-widest uppercase">Live A4 PDF Preview</span>
          <span className="font-mono">25–27 Dec 2026</span>
        </div>

        <div className="flex flex-1 flex-col justify-between rounded-xl border border-[#D5CCB9] bg-[#FFFFFF] p-6 text-[#2F2014] shadow-xs">
          <div>
            <div className="h-1 w-full bg-apemun-gradient" />

            <div className="mt-4 flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold tracking-widest text-[#6D5037] uppercase">
                  APEMUN 2026 · Secretariat Submission
                </p>
                <h4 className="mt-1 font-serif text-lg font-bold leading-snug text-[#2F2014]">
                  {resolvedTitle}
                </h4>
                {agendaTopic.trim() && (
                  <p className="mt-1 text-xs text-[#5E5449]">{agendaTopic.trim()}</p>
                )}
              </div>
              <img
                src={CONFERENCE_INFO.logoPath}
                alt="APEMUN 2026"
                referrerPolicy="no-referrer"
                className="h-11 w-11 shrink-0 rounded object-contain"
              />
            </div>

            {/* Metadata Grid */}
            <dl className="mt-4 grid grid-cols-2 gap-2 rounded-lg border border-[#E5DEC9] bg-[#F8F6F1] p-3 text-[11px]">
              <div>
                <dt className="text-[9px] font-semibold text-[#7A6A58] uppercase">Committee</dt>
                <dd className="font-semibold text-[#2F2014]">
                  {committeeObj.acronym} — {portfolio}
                </dd>
              </div>
              <div>
                <dt className="text-[9px] font-semibold text-[#7A6A58] uppercase">Document</dt>
                <dd className="font-semibold text-[#2F2014]">{docType}</dd>
              </div>
              <div>
                <dt className="text-[9px] font-semibold text-[#7A6A58] uppercase">Author</dt>
                <dd className="truncate text-[#2F2014]">
                  {delegateName.trim() || 'APEMUN Delegate'}
                </dd>
              </div>
              <div>
                <dt className="text-[9px] font-semibold text-[#7A6A58] uppercase">Format</dt>
                <dd className="text-[#2F2014]">Online · Google Meet</dd>
              </div>
            </dl>

            {/* Preview Content */}
            <div className="mt-5 space-y-4">
              {sections.map((sec) => (
                <div key={sec.id}>
                  {sec.heading.trim() && (
                    <h5 className="border-b border-[#EAE3D5] pb-1 font-serif text-sm font-bold text-[#352518]">
                      {sec.heading}
                    </h5>
                  )}
                  <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-[#4A4036]">
                    {sec.body.trim() ||
                      'Your written section text will appear here in clean A4 formatting...'}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#EAE3D5] pt-3 text-[10px] text-[#7A6A58]">
            <span>{CONFERENCE_INFO.email}</span>
            <span>Page 1</span>
          </div>
        </div>
      </div>
    </div>
  );
}
