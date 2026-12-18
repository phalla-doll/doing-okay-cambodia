import React, { useEffect, useRef, useState } from 'react';
import { X, Download, Copy, Check } from 'lucide-react';
import {
  type ComputedPerspective,
  type UserProfile,
  formatKhr,
  formatTopPct,
  formatUsd,
} from '../lib/stats';
import { km as t } from '../lib/i18n';
import { getFlagPngUrl } from './CountryFlag';

interface ShareCardModalProps {
  open: boolean;
  onClose: () => void;
  profile: UserProfile;
  stats: ComputedPerspective;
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
}) => {
  const [hideSalary, setHideSalary] = useState(true);
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const exactSalaryStr = hideSalary
    ? undefined
    : profile.currency === 'KHR'
      ? `${formatKhr(stats.monthlyKhr)}/${t.monthUnit}`
      : `${formatUsd(stats.monthlyUsd)}/${t.monthUnit}`;

  const lines = [
    {
      bg: '#173324',
      fg: '#D8F871',
      sub: '#E6F1EA',
      metric: `${t.topPrefix} ${formatTopPct(stats.income.areaTopPct)}`,
      label: t.shareModal.cardIncomeLine(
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
      label: t.shareModal.cardHeightLine(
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
          : `${t.topPrefix} ${formatTopPct(stats.education.atOrAbovePct)}`,
      label: t.shareModal.cardEduLine(
        Math.round(stats.education.higherThanPct),
        profile.education
      ),
    },
    {
      bg: '#FCE7D2',
      fg: '#431F0D',
      sub: '#6B3B22',
      metric: `${stats.relationships.selectedPct.toFixed(0)}%`,
      label: t.shareModal.cardMarriageLine(
        Math.round(stats.relationships.selectedPct),
        profile.marriage,
        stats.ageBucket
      ),
    },
  ];

  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const render = (flagImg?: HTMLImageElement) => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const W = 1080;
      const H = 1080;
      canvas.width = W;
      canvas.height = H;

      ctx.fillStyle = '#F6F6F2';
      ctx.fillRect(0, 0, W, H);

      drawRoundedRect(ctx, 44, 44, W - 88, H - 88, 42);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#E6E6DF';
      ctx.stroke();

      // Draw crisp Cambodia flag from FlagCDN API next to tagline
      let textStartX = 104;
      if (flagImg && flagImg.complete && flagImg.naturalWidth > 0) {
        const fw = 38;
        const fh = 26;
        const fx = 104;
        const fy = 112;
        ctx.save();
        drawRoundedRect(ctx, fx, fy, fw, fh, 5);
        ctx.clip();
        ctx.drawImage(flagImg, fx, fy, fw, fh);
        ctx.restore();
        drawRoundedRect(ctx, fx, fy, fw, fh, 5);
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = 'rgba(0,0,0,0.12)';
        ctx.stroke();
        textStartX = 156;
      }

      ctx.fillStyle = '#5F6D63';
      ctx.font = '600 24px "Google Sans", sans-serif';
      ctx.fillText(t.shareModal.cardTagline, textStartX, 134);

      ctx.fillStyle = '#173324';
      ctx.font = '700 54px "Google Sans", sans-serif';
      ctx.fillText(t.shareModal.cardHeader, 104, 212);

      const startY = 264;
      const rowH = 148;
      const gap = 22;

      lines.forEach((item, idx) => {
        const y = startY + idx * (rowH + gap);
        drawRoundedRect(ctx, 104, y, W - 208, rowH, 28);
        ctx.fillStyle = item.bg;
        ctx.fill();

        ctx.fillStyle = item.fg;
        ctx.font = '700 42px "Google Sans", sans-serif';
        ctx.fillText(item.metric, 140, y + 66);

        ctx.fillStyle = item.sub;
        ctx.font = '500 24px "Google Sans", sans-serif';
        ctx.fillText(item.label, 140, y + 114, W - 280);
      });

      ctx.fillStyle = '#2B2B27';
      ctx.font = '600 24px "Google Sans", sans-serif';
      ctx.fillText(t.shareModal.cardClosing, 104, 966);

      ctx.fillStyle = '#7C7C73';
      ctx.font = '400 20px "Google Sans", sans-serif';
      ctx.fillText(t.shareModal.cardFooter, 104, 1004);
    };

    let cancelled = false;
    const drawAll = () => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.referrerPolicy = 'no-referrer';
      img.onload = () => {
        if (!cancelled) render(img);
      };
      img.onerror = () => {
        if (!cancelled) render();
      };
      img.src = getFlagPngUrl('kh', 80);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) drawAll();
      });
    } else {
      drawAll();
    }

    return () => {
      cancelled = true;
    };
  }, [open, hideSalary, profile, stats]);

  if (!open) return null;

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = 'doing-okay-cambodia-km.png';
    a.click();
  };

  const handleCopyText = async () => {
    const summary = [
      t.shareModal.cardHeader,
      ...lines.map((l) => `• ${l.label}`),
      '',
      t.shareModal.cardClosing,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard unavailable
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
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-[20px] font-bold text-[#181816]">
              {t.shareModal.title}
            </h3>
            <p className="text-[13px] text-[#606058] mt-1">
              {t.shareModal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="p-2 rounded-full text-[#5E5E56] hover:text-[#181816] hover:bg-[#F2F2EE] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="rounded-[20px] overflow-hidden border border-[#E6E6DF] bg-[#F6F6F2]">
          <canvas
            ref={canvasRef}
            className="w-full h-auto block aspect-square max-h-[420px] object-contain mx-auto"
          />
        </div>

        <div className="flex items-center justify-between gap-4 bg-[#F7F7F4] rounded-[16px] p-4 border border-[#EAEAE3]">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={hideSalary}
              onChange={(e) => setHideSalary(e.target.checked)}
              className="mt-1 w-4 h-4 accent-[#173324] rounded cursor-pointer"
            />
            <span className="flex flex-col">
              <span className="text-[13px] font-semibold text-[#181816]">
                {t.shareModal.hideExactSalary}
              </span>
              <span className="text-[12px] text-[#64645C]">
                {t.shareModal.hideExactSalaryDesc}
              </span>
            </span>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-[12px] bg-[#173324] hover:bg-[#1F4430] text-[#D8F871] text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>{t.shareModal.downloadPng}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyText}
            className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-[12px] bg-[#F2F2EE] hover:bg-[#E7E7E0] text-[#181816] text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#1E6B3A] shrink-0" />
                <span>{t.shareModal.copied}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 shrink-0" />
                <span>{t.shareModal.copyText}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
