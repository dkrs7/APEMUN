import { ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Download, ImagePlus, Trash2 } from 'lucide-react';
import { COMMITTEES, CommitteeId, CONFERENCE_INFO } from '../data/apemunData';

interface DelegateBadgeToolProps {
  delegateName: string;
  institution: string;
  committeeId: CommitteeId;
  portfolio: string;
  onDelegateNameChange: (name: string) => void;
  onInstitutionChange: (inst: string) => void;
  onPortfolioChange: (committeeId: CommitteeId, portfolio: string) => void;
}

type BadgeTheme = 'alabaster' | 'espresso';

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : [''];
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = src;
  });
}

export function DelegateBadgeTool({
  delegateName,
  institution,
  committeeId,
  portfolio,
  onDelegateNameChange,
  onInstitutionChange,
  onPortfolioChange,
}: DelegateBadgeToolProps) {
  const [theme, setTheme] = useState<BadgeTheme>('espresso');
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState<string | null>(null);
  const [logoFailed, setLogoFailed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const committeeObj = useMemo(
    () => COMMITTEES.find((c) => c.id === committeeId) ?? COMMITTEES[0],
    [committeeId]
  );

  const displayName = delegateName.trim() || 'Delegate Name';
  const displayInstitution = institution.trim() || 'Independent Delegate';

  useEffect(() => {
    setDownloadStatus(null);
  }, [delegateName, institution, committeeId, portfolio, theme, photoDataUrl]);

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleClearPhoto = () => {
    setPhotoDataUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDownloadBadge = async () => {
    setIsDownloading(true);
    setDownloadStatus(null);

    try {
      const width = 960;
      const height = 1320;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');

      const isDark = theme === 'espresso';

      // Background gradient matching APEMUN logo palette
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      if (isDark) {
        bgGrad.addColorStop(0, '#2F2014');
        bgGrad.addColorStop(0.55, '#59402B');
        bgGrad.addColorStop(1, '#8C6F52');
      } else {
        bgGrad.addColorStop(0, '#FAF8F4');
        bgGrad.addColorStop(0.6, '#F2EDE3');
        bgGrad.addColorStop(1, '#E6DDD0');
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Architectural outer frame
      ctx.strokeStyle = isDark ? 'rgba(223, 203, 179, 0.35)' : '#C7B9A5';
      ctx.lineWidth = 3;
      ctx.strokeRect(36, 36, width - 72, height - 72);

      // Top bronze bar
      const topBarGrad = ctx.createLinearGradient(36, 0, width - 36, 0);
      topBarGrad.addColorStop(0, isDark ? '#C5AE91' : '#352518');
      topBarGrad.addColorStop(0.5, isDark ? '#E8D8C3' : '#73573C');
      topBarGrad.addColorStop(1, isDark ? '#A68868' : '#A68868');
      ctx.fillStyle = topBarGrad;
      ctx.fillRect(36, 36, width - 72, 14);

      // Header kicker
      ctx.fillStyle = isDark ? '#DFCBB3' : '#6D5037';
      ctx.font = '600 22px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('APEMUN 2026  ·  OFFICIAL DELEGATE CREDENTIAL', width / 2, 110);

      // Crest or Photo frame
      const centerX = width / 2;
      const emblemY = 280;
      const boxSize = 240;

      // Subtle backing square
      ctx.fillStyle = isDark ? '#FAF8F4' : '#FAF8F4';
      ctx.beginPath();
      ctx.roundRect(centerX - boxSize / 2, emblemY - boxSize / 2, boxSize, boxSize, 24);
      ctx.fill();
      ctx.strokeStyle = isDark ? '#DFCBB3' : '#C7B9A5';
      ctx.lineWidth = 3;
      ctx.stroke();

      if (photoDataUrl) {
        try {
          const userPhoto = await loadImage(photoDataUrl);
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(
            centerX - boxSize / 2 + 8,
            emblemY - boxSize / 2 + 8,
            boxSize - 16,
            boxSize - 16,
            18
          );
          ctx.clip();
          const scale = Math.max(
            (boxSize - 16) / userPhoto.width,
            (boxSize - 16) / userPhoto.height
          );
          const drawW = userPhoto.width * scale;
          const drawH = userPhoto.height * scale;
          ctx.drawImage(
            userPhoto,
            centerX - drawW / 2,
            emblemY - drawH / 2,
            drawW,
            drawH
          );
          ctx.restore();
        } catch {
          // Fallback to conference logo
        }
      } else {
        try {
          const logoImg = await loadImage(CONFERENCE_INFO.logoPath);
          const pad = 16;
          ctx.drawImage(
            logoImg,
            centerX - (boxSize - pad * 2) / 2,
            emblemY - (boxSize - pad * 2) / 2,
            boxSize - pad * 2,
            boxSize - pad * 2
          );
        } catch {
          ctx.fillStyle = '#352518';
          ctx.font = '700 38px Georgia, serif';
          ctx.fillText('APEMUN', centerX, emblemY + 12);
        }
      }

      // Small emblem badge if photo was uploaded
      if (photoDataUrl) {
        try {
          const logoImg = await loadImage(CONFERENCE_INFO.logoPath);
          const miniSize = 68;
          ctx.fillStyle = '#FAF8F4';
          ctx.beginPath();
          ctx.roundRect(
            centerX + boxSize / 2 - miniSize / 2 - 4,
            emblemY + boxSize / 2 - miniSize / 2 - 4,
            miniSize,
            miniSize,
            12
          );
          ctx.fill();
          ctx.strokeStyle = '#8C6F52';
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.drawImage(
            logoImg,
            centerX + boxSize / 2 - miniSize / 2 + 2,
            emblemY + boxSize / 2 - miniSize / 2 + 2,
            miniSize - 12,
            miniSize - 12
          );
        } catch {
          // ignore secondary logo load error
        }
      }

      // Committee label
      ctx.fillStyle = isDark ? '#E8D8C3' : '#6D5037';
      ctx.font = '600 24px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(
        `${committeeObj.acronym}  ·  ${committeeObj.portfolioLabel.toUpperCase()}`,
        centerX,
        472
      );

      // Portfolio / Country / Role (Large Serif Hero)
      ctx.fillStyle = isDark ? '#FAF8F4' : '#2F2014';
      ctx.font = '700 62px "Playfair Display", Georgia, serif';
      const portfolioLines = wrapCanvasText(ctx, portfolio, width - 150);
      let cursorY = 552;
      for (const line of portfolioLines.slice(0, 2)) {
        ctx.fillText(line, centerX, cursorY);
        cursorY += 74;
      }

      // Council Full Name
      ctx.fillStyle = isDark ? '#DFCBB3' : '#5E5449';
      ctx.font = '500 26px "Plus Jakarta Sans", system-ui, sans-serif';
      const councilLines = wrapCanvasText(ctx, committeeObj.name, width - 160);
      cursorY += 6;
      for (const line of councilLines.slice(0, 2)) {
        ctx.fillText(line, centerX, cursorY);
        cursorY += 36;
      }

      // Divider rule
      const dividerY = Math.max(cursorY + 34, 745);
      ctx.strokeStyle = isDark ? 'rgba(223, 203, 179, 0.35)' : '#D5CCB9';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(120, dividerY);
      ctx.lineTo(width - 120, dividerY);
      ctx.stroke();

      // Delegate Name
      ctx.fillStyle = isDark ? '#C5AE91' : '#7A6A58';
      ctx.font = '600 20px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('DELEGATE', centerX, dividerY + 62);

      ctx.fillStyle = isDark ? '#FAF8F4' : '#2F2014';
      ctx.font = '700 44px "Playfair Display", Georgia, serif';
      const nameLines = wrapCanvasText(ctx, displayName, width - 150);
      let nameY = dividerY + 122;
      for (const line of nameLines.slice(0, 2)) {
        ctx.fillText(line, centerX, nameY);
        nameY += 54;
      }

      // Institution
      ctx.fillStyle = isDark ? '#DFCBB3' : '#5E5449';
      ctx.font = '500 26px "Plus Jakarta Sans", system-ui, sans-serif';
      const instLines = wrapCanvasText(ctx, displayInstitution, width - 160);
      ctx.fillText(instLines[0], centerX, nameY + 14);

      // Bottom footer bar inside badge
      ctx.fillStyle = isDark ? 'rgba(23, 15, 9, 0.45)' : '#EBE4D7';
      ctx.fillRect(38, height - 164, width - 76, 126);

      ctx.fillStyle = isDark ? '#FAF8F4' : '#2F2014';
      ctx.font = '600 22px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('25–27 DECEMBER 2026  ·  ONLINE VIA GOOGLE MEET', centerX, height - 106);

      ctx.fillStyle = isDark ? '#DFCBB3' : '#6D5037';
      ctx.font = '400 20px "JetBrains Mono", monospace';
      ctx.fillText(CONFERENCE_INFO.email, centerX, height - 66);

      const safePortfolio = portfolio.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '');
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `APEMUN-2026-Badge-${committeeObj.acronym}-${safePortfolio}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setDownloadStatus('Badge PNG downloaded to your device.');
    } catch {
      setDownloadStatus('Could not export badge image. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  const isDarkTheme = theme === 'espresso';

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Configuration Controls */}
      <div className="space-y-5 lg:col-span-6">
        <div>
          <h3 className="font-serif text-2xl font-bold text-[#2F2014]">
            Delegate Badge Generator
          </h3>
          <p className="mt-1 text-sm text-[#5E5449]">
            Preview and download an official APEMUN 2026 credential badge using your selected
            committee and country or FIA role.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="badge-delegate-name"
              className="block text-xs font-semibold text-[#352518]"
            >
              Delegate Full Name
            </label>
            <input
              id="badge-delegate-name"
              type="text"
              value={delegateName}
              onChange={(e) => onDelegateNameChange(e.target.value)}
              placeholder="e.g. Aarav Mehta"
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D5CCB9] bg-[#F6F4EF] px-3.5 py-2 text-sm text-[#2F2014] placeholder-[#8A7A68] focus:border-[#6D5037] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="badge-institution"
              className="block text-xs font-semibold text-[#352518]"
            >
              School / Delegation
            </label>
            <input
              id="badge-institution"
              type="text"
              value={institution}
              onChange={(e) => onInstitutionChange(e.target.value)}
              placeholder="Independent Delegate"
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D5CCB9] bg-[#F6F4EF] px-3.5 py-2 text-sm text-[#2F2014] placeholder-[#8A7A68] focus:border-[#6D5037] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="badge-committee"
              className="block text-xs font-semibold text-[#352518]"
            >
              Committee
            </label>
            <select
              id="badge-committee"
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
                  {c.acronym} — {c.portfolios.length} seats
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="badge-portfolio"
              className="block text-xs font-semibold text-[#352518]"
            >
              Country / Role
            </label>
            <select
              id="badge-portfolio"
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

        {/* Badge Style & Optional Photo */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <span className="block text-xs font-semibold text-[#352518]">Badge Finish</span>
            <div className="mt-1.5 grid grid-cols-2 gap-2 rounded-lg border border-[#D5CCB9] bg-[#F6F4EF] p-1">
              <button
                type="button"
                onClick={() => setTheme('espresso')}
                className={`min-h-[38px] rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  theme === 'espresso'
                    ? 'bg-apemun-gradient text-[#FAF8F4]'
                    : 'text-[#5E5449] hover:text-[#2F2014]'
                }`}
              >
                Espresso &amp; Bronze
              </button>
              <button
                type="button"
                onClick={() => setTheme('alabaster')}
                className={`min-h-[38px] rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  theme === 'alabaster'
                    ? 'bg-[#2F2014] text-[#FAF8F4]'
                    : 'text-[#5E5449] hover:text-[#2F2014]'
                }`}
              >
                Classic Alabaster
              </button>
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold text-[#352518]">
              Delegate Photo (Optional)
            </span>
            <div className="mt-1.5 flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="sr-only"
                id="badge-photo-upload"
              />
              <label
                htmlFor="badge-photo-upload"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border border-[#C7B9A5] bg-[#F6F4EF] px-3 py-2 text-xs font-semibold text-[#2F2014] transition-colors hover:bg-[#EFEAE0] whitespace-nowrap cursor-pointer"
              >
                <ImagePlus className="h-4 w-4" aria-hidden="true" />
                <span>{photoDataUrl ? 'Change Photo' : 'Upload Photo'}</span>
              </label>

              {photoDataUrl && (
                <button
                  type="button"
                  onClick={handleClearPhoto}
                  aria-label="Remove delegate photo"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#D5CCB9] text-[#6D5037] transition-colors hover:bg-[#EFEAE0] cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            disabled={isDownloading}
            onClick={handleDownloadBadge}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-apemun-gradient px-6 py-3 text-sm font-semibold text-[#FAF8F4] shadow-sm transition-opacity hover:opacity-95 disabled:opacity-60 sm:w-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#352518]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{isDownloading ? 'Rendering Badge...' : 'Download Badge Preview (PNG)'}</span>
          </button>

          {downloadStatus && (
            <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#352518]">
              <Check className="h-3.5 w-3.5 text-[#6D5037]" aria-hidden="true" />
              <span>{downloadStatus}</span>
            </p>
          )}
        </div>
      </div>

      {/* Live Badge Visual Preview */}
      <div className="flex flex-col items-center justify-center rounded-2xl border border-[#DFD7CA] bg-[#EFEBE2] p-6 sm:p-8 lg:col-span-6">
        <p className="mb-4 text-xs font-medium tracking-widest text-[#6D5037] uppercase">
          Live Credential Preview
        </p>

        <div
          className={`relative flex w-full max-w-[340px] flex-col justify-between overflow-hidden rounded-2xl border p-6 text-center shadow-sm transition-colors duration-200 ${
            isDarkTheme
              ? 'border-[#8C6F52]/60 bg-apemun-gradient text-[#FAF8F4]'
              : 'border-[#C7B9A5] bg-apemun-gradient-soft text-[#2F2014]'
          }`}
        >
          {/* Top Accent Rule */}
          <div
            className={`h-1.5 w-full rounded-full ${
              isDarkTheme ? 'bg-[#DFCBB3]' : 'bg-apemun-gradient'
            }`}
          />

          <p
            className={`mt-4 text-[10px] font-semibold tracking-[0.16em] uppercase ${
              isDarkTheme ? 'text-[#DFCBB3]' : 'text-[#6D5037]'
            }`}
          >
            APEMUN 2026 · Delegate Credential
          </p>

          {/* Emblem or Photo Box */}
          <div className="relative mx-auto mt-5 h-28 w-28 overflow-hidden rounded-xl border border-[#C7B9A5] bg-[#FAF8F4] p-2 shadow-xs">
            {photoDataUrl ? (
              <img
                src={photoDataUrl}
                alt={displayName}
                className="h-full w-full rounded-lg object-cover"
              />
            ) : !logoFailed ? (
              <img
                src={CONFERENCE_INFO.logoPath}
                alt="APEMUN 2026 Emblem"
                referrerPolicy="no-referrer"
                onError={() => setLogoFailed(true)}
                className="h-full w-full object-contain"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center font-serif text-sm font-bold text-[#2F2014]">
                APEMUN
              </div>
            )}
          </div>

          <div className="mt-5">
            <p
              className={`text-[11px] font-semibold tracking-wider uppercase ${
                isDarkTheme ? 'text-[#E8D8C3]' : 'text-[#6D5037]'
              }`}
            >
              {committeeObj.acronym} · {committeeObj.portfolioLabel}
            </p>
            <h4 className="mt-1 font-serif text-2xl font-bold leading-tight [text-wrap:balance]">
              {portfolio}
            </h4>
            <p
              className={`mt-1 text-xs ${
                isDarkTheme ? 'text-[#DFCBB3]' : 'text-[#5E5449]'
              }`}
            >
              {committeeObj.name}
            </p>
          </div>

          <div
            className={`my-5 border-t ${
              isDarkTheme ? 'border-[#FAF8F4]/20' : 'border-[#D5CCB9]'
            }`}
          />

          <div>
            <span
              className={`text-[10px] font-semibold tracking-widest uppercase ${
                isDarkTheme ? 'text-[#C5AE91]' : 'text-[#7A6A58]'
              }`}
            >
              Delegate
            </span>
            <p className="mt-0.5 font-serif text-xl font-bold leading-snug">{displayName}</p>
            <p
              className={`mt-1 text-xs ${
                isDarkTheme ? 'text-[#DFCBB3]' : 'text-[#5E5449]'
              }`}
            >
              {displayInstitution}
            </p>
          </div>

          <div
            className={`mt-6 rounded-xl px-3 py-3 text-[10px] ${
              isDarkTheme
                ? 'bg-[#1D130B]/45 text-[#FAF8F4]'
                : 'bg-[#E9E2D4] text-[#2F2014]'
            }`}
          >
            <p className="font-semibold tracking-wider uppercase">
              25–27 Dec 2026 · Google Meet
            </p>
            <p
              className={`mt-0.5 font-mono ${
                isDarkTheme ? 'text-[#DFCBB3]' : 'text-[#6D5037]'
              }`}
            >
              {CONFERENCE_INFO.email}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
