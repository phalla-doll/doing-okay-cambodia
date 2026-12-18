import React, { useEffect, useRef, useState } from 'react';
import { X, Download, Copy, Check } from 'lucide-react';
import {
  type ComputedPerspective,
  type UserProfile,
  formatKhr,
  formatTopPct,
  formatUsd,
} from '../lib/stats';
import { type Lang, translations } from '../lib/i18n';

interface ShareCardModalProps {
  open: boolean;
  onClose: () => void;
  profile: UserProfile;
  stats: ComputedPerspective;
  lang: Lang;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export const ShareCardModal: React.FC<ShareCardModalProps> = ({
  open,
  onClose,
  profile,
  stats,
  lang,
}) => {
  const [hideSalary, setHideSalary] = useState(true);
  const [cardLang, setCardLang] = useState<Lang>(lang);
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setCardLang(lang);
  }, [lang]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const tUi = translations[lang];
  const tCard = translations[cardLang];

  const exactSalaryStr = hideSalary
    ? undefined
    : profile.currency === 'KHR'
      ? `${formatKhr(stats.monthlyKhr)}/${cardLang === 'km' ? 'ខែ' : 'mo'}`
      : `${formatUsd(stats.monthlyUsd)}/${cardLang === 'km' ? 'ខែ' : 'mo'}`;

  const lines = [
    {
      bg: '#173324',
      fg: '#D8F871',
      sub: '#E6F1EA',
      metric: `${tCard.topPrefix} ${formatTopPct(stats.income.areaTopPct)}`,
      label: tCard.shareModal.cardIncomeLine(
        formatTopPct(stats.income.areaTopPct),
        profile.area,
        exactSalaryStr
      ),
    },
    {
      bg: '#E5E0FF',
      fg: '#221A4E',
      sub: '#3A306F',
      metric: `${stats.height.localPercentile.toFixed(0)}%`,
      label: tCard.shareModal.cardHeightLine(
        Math.round(stats.height.localPercentile),
        profile.sex
      ),
    },
    {
      bg: '#E3F1E6',
      fg: '#173B23',
      sub: '#2A593A',
      metric:
        profile.education === 'primary_or_less'
          ? `${stats.education.selectedPct.toFixed(0)}%`
          : `${tCard.topPrefix} ${formatTopPct(stats.education.atOrAbovePct)}`,
      label: tCard.shareModal.cardEduLine(
        Math.round(stats.education.higherThanPct),
        profile.education
      ),
    },
    {
      bg: '#FCE7D2',
      fg: '#431F0D',
      sub: '#6B3B22',
      metric: `${stats.relationships.selectedPct.toFixed(0)}%`,
      label: tCard.shareModal.cardMarriageLine(
        Math.round(stats.relationships.selectedPct),
        profile.marriage,
        stats.ageBucket
      ),
    },
  ];

  // Render crisp 1080x1080 canvas card using Google Sans
  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const render = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const W = 1080;
      const H = 1080;
      canvas.width = W;
      canvas.height = H;

      // Soft warm canvas background
      ctx.fillStyle = '#F6F6F2';
      ctx.fillRect(0, 0, W, H);

      // Subtle outer card frame
      drawRoundedRect(ctx, 44, 44, W - 88, H - 88, 42);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#E6E6DF';
      ctx.stroke();

      // Header tagline
      ctx.fillStyle = '#5F6D63';
      ctx.font = '600 24px "Google Sans", sans-serif';
      ctx.fillText(`🇰🇭  ${tCard.shareModal.cardTagline}`, 104, 134);

      // Big headline
      ctx.fillStyle = '#173324';
      ctx.font = '700 58px "Google Sans", sans-serif';
      ctx.fillText(tCard.shareModal.cardHeader, 104, 212);

      // 4 color-coded perspective rows
      const startY = 264;
      const rowH = 148;
      const gap = 22;

      lines.forEach((item, idx) => {
        const y = startY + idx * (rowH + gap);
        drawRoundedRect(ctx, 104, y, W - 208, rowH, 28);
        ctx.fillStyle = item.bg;
        ctx.fill();

        // Big metric
        ctx.fillStyle = item.fg;
        ctx.font = '700 44px "Google Sans", sans-serif';
        ctx.fillText(item.metric, 140, y + 66);

        // Descriptive sentence
        ctx.fillStyle = item.sub;
        ctx.font = '500 25px "Google Sans", sans-serif';
        ctx.fillText(item.label, 140, y + 114, W - 280);
      });

      // Closing reassurance
      ctx.fillStyle = '#2B2B27';
      ctx.font = '600 25px "Google Sans", sans-serif';
      ctx.fillText(tCard.shareModal.cardClosing, 104, 966);

      // Footer
      ctx.fillStyle = '#7C7C73';
      ctx.font = '400 20px "Google Sans", sans-serif';
      ctx.fillText(tCard.shareModal.cardFooter, 104, 1004);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(render);
    } else {
      render();
    }
  }, [open, cardLang, hideSalary, profile, stats, tCard]);

  if (!open) return null;

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `doing-okay-cambodia-${cardLang}.png`;
    a.click();
  };

  const handleCopyText = async () => {
    const summary = [
      `🇰🇭 ${tCard.shareModal.cardHeader}`,
      ...lines.map((l) => `• ${l.label}`),
      '',
      tCard.shareModal.cardClosing,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-[600px] max-h-[92vh] overflow-y-auto bg-white rounded-[24px] border border-[#E5E5DF] p-6 sm:p-7 shadow-xl flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-[20px] font-bold text-[#181816]">
              {tUi.shareModal.title}
            </h3>
            <p className="text-[13px] text-[#606058] mt-1">
              {tUi.shareModal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={tUi.close}
            className="p-2 rounded-full text-[#5E5E56] hover:text-[#181816] hover:bg-[#F2F2EE] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Canvas Preview */}
        <div className="rounded-[20px] overflow-hidden border border-[#E6E6DF] bg-[#F6F6F2]">
          <canvas
            ref={canvasRef}
            className="w-full h-auto block aspect-square max-h-[420px] object-contain mx-auto"
          />
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F7F7F4] rounded-[16px] p-4 border border-[#EAEAE3]">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={hideSalary}
              onChange={(e) => setHideSalary(e.target.checked)}
              className="mt-1 w-4 h-4 accent-[#173324] rounded cursor-pointer"
            />
            <span className="flex flex-col">
              <span className="text-[13px] font-semibold text-[#181816]">
                {tUi.shareModal.hideExactSalary}
              </span>
              <span className="text-[12px] text-[#64645C]">
                {tUi.shareModal.hideExactSalaryDesc}
              </span>
            </span>
          </label>

          <div className="inline-flex items-center p-0.5 bg-[#EAEAE4] rounded-[9px] shrink-0 self-start sm:self-center">
            {(['en', 'km'] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCardLang(code)}
                className={`px-3 py-1.5 text-[12px] font-semibold rounded-[7px] transition-all cursor-pointer whitespace-nowrap ${
                  cardLang === code
                    ? 'bg-white text-[#181816] shadow-xs'
                    : 'text-[#5E5E57] hover:text-[#181816]'
                }`}
              >
                {code === 'en' ? 'English' : 'ភាសាខ្មែរ'}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-[12px] bg-[#173324] hover:bg-[#1F4430] text-[#D8F871] text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>{tUi.shareModal.downloadPng}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyText}
            className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-[12px] bg-[#F2F2EE] hover:bg-[#E7E7E0] text-[#181816] text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#1E6B3A] shrink-0" />
                <span>{tUi.shareModal.copied}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 shrink-0" />
                <span>{tUi.shareModal.copyText}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
