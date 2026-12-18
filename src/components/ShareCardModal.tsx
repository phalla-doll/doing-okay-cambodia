import React, { useEffect, useMemo, useRef, useState } from 'react';
import { X, Download, Share2, Copy, Check } from 'lucide-react';
import {
  type ComputedPerspective,
  type UserProfile,
  formatKhr,
  formatTopPct,
  formatUsd,
} from '../lib/stats';
import { km as t } from '../lib/i18n';
import { useModalTransition } from '../lib/useModalTransition';
import { getFlagPngUrl } from './CountryFlag';

interface ShareCardModalProps {
  open: boolean;
  onClose: () => void;
  profile: UserProfile;
  stats: ComputedPerspective;
}

type SectionKey = 'income' | 'height' | 'weight' | 'relationships' | 'education';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawMoneyBills(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  percent: number,
  symbol: string
) {
  const count = 7;
  const gap = 8;
  const billW = (w - gap * (count - 1)) / count;
  const billH = 28;
  const filledUnits = (Math.max(0, Math.min(100, percent)) / 100) * count;

  for (let i = 0; i < count; i++) {
    const bx = x + i * (billW + gap);
    const fill = Math.max(0, Math.min(1, filledUnits - i));

    ctx.save();
    drawRoundedRect(ctx, bx, y, billW, billH, 5);
    ctx.fillStyle = '#294937';
    ctx.fill();
    ctx.clip();

    if (fill > 0) {
      ctx.fillStyle = '#D7F871';
      ctx.fillRect(bx, y, billW * fill, billH);
    }

    // Corner decorative dots
    ctx.fillStyle = fill > 0.2 ? 'rgba(19, 52, 36, 0.55)' : 'rgba(137, 168, 150, 0.4)';
    ctx.beginPath();
    ctx.arc(bx + 6, y + billH / 2, 1.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = fill > 0.85 ? 'rgba(19, 52, 36, 0.55)' : 'rgba(137, 168, 150, 0.4)';
    ctx.beginPath();
    ctx.arc(bx + billW - 6, y + billH / 2, 1.8, 0, Math.PI * 2);
    ctx.fill();

    // Symbol
    ctx.fillStyle = fill > 0.5 ? '#133424' : '#85A794';
    ctx.font = '700 15px "Google Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(symbol, bx + billW / 2, y + billH / 2 + 0.5);
    ctx.restore();

    // Subtle border
    drawRoundedRect(ctx, bx, y, billW, billH, 5);
    ctx.strokeStyle = fill > 0.5 ? 'rgba(215, 248, 113, 0.4)' : 'rgba(104, 141, 120, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

function drawRuler(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  percent: number
) {
  const h = 28;
  const clamped = Math.max(5, Math.min(100, percent));

  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, 7);
  ctx.fillStyle = '#CFC7F5';
  ctx.fill();
  ctx.clip();

  ctx.fillStyle = '#4B39A2';
  ctx.fillRect(x, y, (clamped / 100) * w, h);

  const ticks = 28;
  for (let i = 0; i < ticks; i++) {
    const tx = x + ((i + 0.5) / ticks) * w;
    const isMajor = i % 5 === 0;
    const isMid = i % 5 === 2;
    const th = isMajor ? 15 : isMid ? 11 : 7;
    ctx.strokeStyle = 'rgba(234, 229, 255, 0.92)';
    ctx.lineWidth = isMajor ? 2.2 : 1.4;
    ctx.beginPath();
    ctx.moveTo(tx, y);
    ctx.lineTo(tx, y + th);
    ctx.stroke();
  }
  ctx.restore();
}

function drawBarbell(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  percent: number
) {
  const h = 36;
  const clamped = Math.max(6, Math.min(100, percent));
  const scaleX = w / 280;
  const scaleY = h / 40;

  const paintShape = (fill: string, stripe: string) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scaleX, scaleY);
    ctx.fillStyle = fill;

    const rects: Array<[number, number, number, number, number]> = [
      [2, 15, 9, 10, 3],
      [14, 10, 11, 20, 3.5],
      [28, 6, 16, 28, 4.5],
      [47, 3, 17, 34, 5],
      [64, 14, 152, 12, 2],
      [216, 3, 17, 34, 5],
      [236, 6, 16, 28, 4.5],
      [255, 10, 11, 20, 3.5],
      [269, 15, 9, 10, 3],
    ];
    for (const [rx, ry, rw, rh, rr] of rects) {
      drawRoundedRect(ctx, rx, ry, rw, rh, rr);
      ctx.fill();
    }

    ctx.strokeStyle = stripe;
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    for (let i = 0; i < 14; i++) {
      ctx.beginPath();
      ctx.moveTo(76 + i * 9.5, 24);
      ctx.lineTo(81 + i * 9.5, 16);
      ctx.stroke();
    }
    ctx.restore();
  };

  paintShape('#AED1E2', '#DAF0F9');
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, (clamped / 100) * w, h);
  ctx.clip();
  paintShape('#17597B', '#7FB3CE');
  ctx.restore();
}

function drawHeartPath(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number
) {
  const s = size / 24;
  ctx.save();
  ctx.translate(cx - size / 2, cy - size / 2);
  ctx.scale(s, s);
  ctx.beginPath();
  ctx.moveTo(12, 20.6);
  ctx.bezierCurveTo(5.4, 15.1, 2, 11.7, 2, 7.8);
  ctx.bezierCurveTo(2, 4.7, 4.4, 2.4, 7.5, 2.4);
  ctx.bezierCurveTo(9.3, 2.4, 10.9, 3.2, 12, 4.5);
  ctx.bezierCurveTo(13.1, 3.2, 14.7, 2.4, 16.5, 2.4);
  ctx.bezierCurveTo(19.6, 2.4, 22, 4.7, 22, 7.8);
  ctx.bezierCurveTo(22, 11.7, 18.6, 15.1, 12, 20.6);
  ctx.closePath();
  ctx.restore();
}

function drawHeartsRow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  percent: number
) {
  const count = 18;
  const heartSize = 26;
  const spacing = (w - heartSize) / (count - 1);
  const filledUnits = (Math.max(0, Math.min(100, percent)) / 100) * count;

  for (let i = 0; i < count; i++) {
    const cx = x + heartSize / 2 + i * spacing;
    const cy = y + heartSize / 2;
    const fill = Math.max(0, Math.min(1, filledUnits - i));

    drawHeartPath(ctx, cx, cy, heartSize);
    ctx.fillStyle = '#E6BFA3';
    ctx.fill();

    if (fill > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(cx - heartSize / 2, y, heartSize * fill, heartSize);
      ctx.clip();
      drawHeartPath(ctx, cx, cy, heartSize);
      ctx.fillStyle = '#C44E21';
      ctx.fill();
      ctx.restore();
    }
  }
}

function drawEducationSegments(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  percent: number
) {
  const count = 12;
  const gap = 8;
  const segW = (w - gap * (count - 1)) / count;
  const segH = 14;
  const units = (Math.max(0, Math.min(100, percent)) / 100) * count;

  for (let i = 0; i < count; i++) {
    const sx = x + i * (segW + gap);
    const fill = Math.max(0, Math.min(1, units - i));
    ctx.save();
    drawRoundedRect(ctx, sx, y, segW, segH, 4);
    ctx.fillStyle = '#C2DFC9';
    ctx.fill();
    ctx.clip();
    if (fill > 0) {
      ctx.fillStyle = '#21663A';
      ctx.fillRect(sx, y, segW * fill, segH);
    }
    ctx.restore();
  }
}

export const ShareCardModal: React.FC<ShareCardModalProps> = ({
  open,
  onClose,
  profile,
  stats,
}) => {
  const [selected, setSelected] = useState<Record<SectionKey, boolean>>({
    income: true,
    height: true,
    weight: true,
    relationships: true,
    education: false,
  });
  const [showAnswers, setShowAnswers] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState<'idle' | 'copied' | 'error'>('idle');
  const [shareFeedback, setShareFeedback] = useState<'idle' | 'copied' | 'shared'>('idle');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { mounted, backdropState, modalState } = useModalTransition(open);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const activeSections = useMemo(
    () =>
      (['income', 'height', 'weight', 'relationships', 'education'] as SectionKey[]).filter(
        (k) => selected[k]
      ),
    [selected]
  );

  const toggleSection = (key: SectionKey) => {
    setSelected((prev) => {
      const nextVal = !prev[key];
      const nextCount = Object.values({ ...prev, [key]: nextVal }).filter(Boolean).length;
      if (nextCount === 0) return prev; // Keep at least 1 section visible
      return { ...prev, [key]: nextVal };
    });
  };

  // Render crisp Retina 2x PNG preview on canvas
  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const W = 880;
    const padX = 36;
    const headerH = 82;
    const footerH = 74;
    const cardGap = 18;
    const cardHeights: Record<SectionKey, number> = {
      income: 204,
      height: 204,
      weight: 210,
      relationships: 194,
      education: 158,
    };

    const totalCardsH = activeSections.reduce(
      (acc, key, idx) => acc + cardHeights[key] + (idx > 0 ? cardGap : 0),
      0
    );
    const H = headerH + totalCardsH + footerH + 20;

    const SCALE = 3;
    const render = (flagImg?: HTMLImageElement) => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = Math.round(W * SCALE);
      canvas.height = Math.round(H * SCALE);
      ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      // Soft warm canvas background matching reference
      ctx.fillStyle = '#F6F7F1';
      ctx.fillRect(0, 0, W, H);

      // Header: Flag + Country/Area + optional age/sex
      let titleX = padX;
      if (flagImg && flagImg.complete && flagImg.naturalWidth > 0) {
        const fw = 36;
        const fh = 24;
        const fy = 30;
        ctx.save();
        drawRoundedRect(ctx, padX, fy, fw, fh, 4);
        ctx.clip();
        ctx.drawImage(flagImg, padX, fy, fw, fh);
        ctx.restore();
        drawRoundedRect(ctx, padX, fy, fw, fh, 4);
        ctx.strokeStyle = 'rgba(0,0,0,0.14)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        titleX = padX + fw + 14;
      }

      const headerLocation =
        profile.area === 'national'
          ? 'កម្ពុជា'
          : `កម្ពុជា · ${t.areaShort[profile.area]}`;

      ctx.fillStyle = '#181816';
      ctx.font = '700 28px "Google Sans", sans-serif';
      ctx.fillText(headerLocation, titleX, 51);

      if (showAnswers) {
        const metaText = `${t.sexOptions[profile.sex]} · ${profile.age} ${t.years}`;
        ctx.fillStyle = '#5F635B';
        ctx.font = '500 20px "Google Sans", sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(metaText, W - padX, 50);
        ctx.textAlign = 'left';
      }

      const cardW = W - padX * 2;
      const colGap = 36;
      const colW = (cardW - 56 - colGap) / 2;
      const leftColX = padX + 28;
      const dividerX = padX + cardW / 2;
      const rightColX = dividerX + colGap / 2;

      const sexWord = t.sexPlural[profile.sex];
      const exactIncomeStr =
        profile.currency === 'KHR'
          ? `${formatKhr(stats.monthlyKhr)}/${t.monthUnit}`
          : `${formatUsd(stats.monthlyUsd)}/${t.monthUnit}`;

      let curY = headerH;

      for (const key of activeSections) {
        const ch = cardHeights[key];

        if (key === 'income') {
          drawRoundedRect(ctx, padX, curY, cardW, ch, 22);
          ctx.fillStyle = '#133424';
          ctx.fill();

          // Card title
          ctx.fillStyle = '#E8F2EC';
          ctx.font = '600 20px "Google Sans", sans-serif';
          ctx.fillText(t.incomeTitle, leftColX, curY + 38);

          if (showAnswers) {
            ctx.fillStyle = '#B2D1BD';
            ctx.font = '500 18px "Google Sans", sans-serif';
            ctx.textAlign = 'right';
            ctx.fillText(exactIncomeStr, padX + cardW - 28, curY + 38);
            ctx.textAlign = 'left';
          }

          // Vertical divider
          ctx.strokeStyle = 'rgba(255,255,255,0.14)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(dividerX, curY + 54);
          ctx.lineTo(dividerX, curY + ch - 26);
          ctx.stroke();

          // Left column: Cambodia
          ctx.fillStyle = '#D8F871';
          ctx.font = '700 44px "Google Sans", sans-serif';
          ctx.fillText(
            `${t.topPrefix} ${formatTopPct(stats.income.areaTopPct)}`,
            leftColX,
            curY + 98
          );
          ctx.fillStyle = 'rgba(255,255,255,0.88)';
          ctx.font = '500 18px "Google Sans", sans-serif';
          const localIncomeSub =
            profile.incomeScope === 'household'
              ? `គ្រួសារនៅ${t.areaShort[profile.area]}`
              : `មនុស្សពេញវ័យ · ${t.areaShort[profile.area]}`;
          ctx.fillText(localIncomeSub, leftColX, curY + 130, colW);
          drawMoneyBills(
            ctx,
            leftColX,
            curY + 148,
            colW - 6,
            stats.income.areaPercentile,
            profile.currency === 'KHR' ? '៛' : '$'
          );

          // Right column: Worldwide PPP
          ctx.fillStyle = '#D8F871';
          ctx.font = '700 44px "Google Sans", sans-serif';
          ctx.fillText(
            `${t.topPrefix} ${formatTopPct(stats.income.worldPppTopPct)}`,
            rightColX,
            curY + 98
          );
          ctx.fillStyle = 'rgba(255,255,255,0.88)';
          ctx.font = '500 18px "Google Sans", sans-serif';
          ctx.fillText(`${t.worldwide} · ${t.priceAdjusted}`, rightColX, curY + 130, colW);
          drawMoneyBills(
            ctx,
            rightColX,
            curY + 148,
            colW - 6,
            stats.income.worldPppPercentile,
            '$'
          );
        } else if (key === 'height') {
          drawRoundedRect(ctx, padX, curY, cardW, ch, 22);
          ctx.fillStyle = '#EAE5FF';
          ctx.fill();

          ctx.fillStyle = '#2A2060';
          ctx.font = '600 20px "Google Sans", sans-serif';
          ctx.fillText(t.heightTitle, leftColX, curY + 38);

          if (showAnswers) {
            ctx.fillStyle = '#534599';
            ctx.font = '500 18px "Google Sans", sans-serif';
            ctx.textAlign = 'right';
            ctx.fillText(
              `${profile.heightCm} ${t.heightUnitCm}`,
              padX + cardW - 28,
              curY + 38
            );
            ctx.textAlign = 'left';
          }

          ctx.strokeStyle = 'rgba(61, 47, 143, 0.16)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(dividerX, curY + 54);
          ctx.lineTo(dividerX, curY + ch - 26);
          ctx.stroke();

          // Left: Cambodia
          ctx.fillStyle = '#3B2C8E';
          ctx.font = '700 44px "Google Sans", sans-serif';
          ctx.fillText(
            `${t.topPrefix} ${formatTopPct(stats.height.localTopPct)}`,
            leftColX,
            curY + 98
          );
          ctx.fillStyle = '#40347A';
          ctx.font = '500 18px "Google Sans", sans-serif';
          ctx.fillText(`${sexWord}កម្ពុជា`, leftColX, curY + 130);
          drawRuler(ctx, leftColX, curY + 148, colW - 6, stats.height.localPercentile);

          // Right: Worldwide
          ctx.fillStyle = '#3B2C8E';
          ctx.font = '700 44px "Google Sans", sans-serif';
          ctx.fillText(
            `${t.topPrefix} ${formatTopPct(stats.height.worldTopPct)}`,
            rightColX,
            curY + 98
          );
          ctx.fillStyle = '#40347A';
          ctx.font = '500 18px "Google Sans", sans-serif';
          ctx.fillText(`${sexWord}ពិភពលោក`, rightColX, curY + 130);
          drawRuler(ctx, rightColX, curY + 148, colW - 6, stats.height.worldPercentile);
        } else if (key === 'weight') {
          drawRoundedRect(ctx, padX, curY, cardW, ch, 22);
          ctx.fillStyle = '#DAF0F9';
          ctx.fill();

          ctx.fillStyle = '#173A4F';
          ctx.font = '600 20px "Google Sans", sans-serif';
          ctx.fillText(t.weightTitle, leftColX, curY + 38);

          if (showAnswers) {
            ctx.fillStyle = '#2B5B78';
            ctx.font = '500 18px "Google Sans", sans-serif';
            ctx.textAlign = 'right';
            ctx.fillText(
              `${profile.weightKg} ${t.weightUnitKg} · ${t.bmiCategories[stats.bmi.category]}`,
              padX + cardW - 28,
              curY + 38
            );
            ctx.textAlign = 'left';
          }

          ctx.strokeStyle = 'rgba(23, 89, 123, 0.16)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(dividerX, curY + 54);
          ctx.lineTo(dividerX, curY + ch - 26);
          ctx.stroke();

          // Left: Cambodia
          ctx.fillStyle = '#155475';
          ctx.font = '700 44px "Google Sans", sans-serif';
          ctx.fillText(
            `${t.topPrefix} ${formatTopPct(stats.bmi.localTopPct)}`,
            leftColX,
            curY + 98
          );
          ctx.fillStyle = '#23516C';
          ctx.font = '500 18px "Google Sans", sans-serif';
          ctx.fillText(`${sexWord}កម្ពុជា`, leftColX, curY + 130);
          drawBarbell(ctx, leftColX, curY + 146, colW - 6, stats.bmi.localPercentile);

          // Right: Worldwide
          ctx.fillStyle = '#155475';
          ctx.font = '700 44px "Google Sans", sans-serif';
          ctx.fillText(
            `${t.topPrefix} ${formatTopPct(stats.bmi.worldTopPct)}`,
            rightColX,
            curY + 98
          );
          ctx.fillStyle = '#23516C';
          ctx.font = '500 18px "Google Sans", sans-serif';
          ctx.fillText(`${sexWord}ពិភពលោក`, rightColX, curY + 130);
          drawBarbell(ctx, rightColX, curY + 146, colW - 6, stats.bmi.worldPercentile);
        } else if (key === 'relationships') {
          drawRoundedRect(ctx, padX, curY, cardW, ch, 22);
          ctx.fillStyle = '#FCE6D1';
          ctx.fill();

          ctx.fillStyle = '#4B2310';
          ctx.font = '600 20px "Google Sans", sans-serif';
          ctx.fillText(t.relationshipsTitle, leftColX, curY + 38);

          if (showAnswers) {
            ctx.fillStyle = '#874828';
            ctx.font = '500 18px "Google Sans", sans-serif';
            ctx.textAlign = 'right';
            ctx.fillText(
              t.marriageFull[profile.marriage],
              padX + cardW - 28,
              curY + 38
            );
            ctx.textAlign = 'left';
          }

          // Big percentage on left + concise 2-line description on right aligned with grid
          ctx.fillStyle = '#BC4A1E';
          ctx.font = '700 46px "Google Sans", sans-serif';
          ctx.fillText(
            `${stats.relationships.selectedPct.toFixed(1)}%`,
            leftColX,
            curY + 104
          );

          ctx.fillStyle = '#4B2310';
          ctx.font = '500 19px "Google Sans", sans-serif';
          ctx.fillText(
            `នៃ${sexWord}អាយុ ${stats.ageBucket} ឆ្នាំ`,
            rightColX,
            curY + 84,
            colW
          );
          ctx.fillStyle = '#6E3C22';
          ctx.fillText(
            showAnswers
              ? t.marriageFull[profile.marriage]
              : 'មានស្ថានភាពដូចគ្នា',
            rightColX,
            curY + 114,
            colW
          );

          // Full-width row of 18 hearts
          drawHeartsRow(
            ctx,
            leftColX,
            curY + 138,
            cardW - 56,
            stats.relationships.selectedPct
          );
        } else if (key === 'education') {
          drawRoundedRect(ctx, padX, curY, cardW, ch, 22);
          ctx.fillStyle = '#E2F1E5';
          ctx.fill();

          ctx.fillStyle = '#173E25';
          ctx.font = '600 20px "Google Sans", sans-serif';
          ctx.fillText(t.educationTitle, leftColX, curY + 38);

          if (showAnswers) {
            ctx.fillStyle = '#2A5E3C';
            ctx.font = '500 18px "Google Sans", sans-serif';
            ctx.textAlign = 'right';
            ctx.fillText(
              t.educationOptions[profile.education],
              padX + cardW - 28,
              curY + 38
            );
            ctx.textAlign = 'left';
          }

          ctx.fillStyle = '#173E25';
          ctx.font = '700 38px "Google Sans", sans-serif';
          const eduHero =
            profile.education === 'primary_or_less'
              ? `${stats.education.selectedPct.toFixed(1)}%`
              : `${t.topPrefix} ${formatTopPct(stats.education.atOrAbovePct)}`;
          ctx.fillText(eduHero, leftColX, curY + 94);

          ctx.fillStyle = '#2B5B3C';
          ctx.font = '500 19px "Google Sans", sans-serif';
          ctx.fillText(
            t.educationRankSub(profile.education, profile.area),
            rightColX,
            curY + 90,
            colW
          );

          drawEducationSegments(
            ctx,
            leftColX,
            curY + 118,
            cardW - 56,
            profile.education === 'primary_or_less'
              ? stats.education.selectedPct
              : 100 - stats.education.atOrAbovePct
          );
        }

        curY += ch + cardGap;
      }

      // Footer Brand Emblem + Brand Name centered cleanly
      const footerCenterY = curY + 28;
      ctx.font = '700 22px "Google Sans", sans-serif';
      const brandWidth = ctx.measureText(t.brand).width;
      const badgeSize = 32;
      const totalFooterW = badgeSize + 12 + brandWidth;
      const footerStartX = (W - totalFooterW) / 2;

      // Circular dark forest green emblem with lime bell curve icon
      const emblemCx = footerStartX + badgeSize / 2;
      const emblemCy = footerCenterY;
      ctx.beginPath();
      ctx.arc(emblemCx, emblemCy, badgeSize / 2, 0, Math.PI * 2);
      ctx.fillStyle = '#133424';
      ctx.fill();

      ctx.strokeStyle = '#D8F871';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(emblemCx - 9, emblemCy + 5);
      ctx.bezierCurveTo(
        emblemCx - 4,
        emblemCy + 5,
        emblemCx - 3,
        emblemCy - 6,
        emblemCx,
        emblemCy - 6
      );
      ctx.bezierCurveTo(
        emblemCx + 3,
        emblemCy - 6,
        emblemCx + 4,
        emblemCy + 5,
        emblemCx + 9,
        emblemCy + 5
      );
      ctx.stroke();

      ctx.fillStyle = '#181816';
      ctx.textBaseline = 'middle';
      ctx.fillText(t.brand, footerStartX + badgeSize + 12, footerCenterY + 1);
      ctx.textBaseline = 'alphabetic';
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
      img.src = getFlagPngUrl('kh', 320);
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
  }, [open, mounted, activeSections, showAnswers, profile, stats]);

  if (!mounted) return null;

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cambodia-results.png';
    a.click();
  };

  const handleCopyImage = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      if (!navigator.clipboard || !('ClipboardItem' in window)) {
        throw new Error('Clipboard image unsupported');
      }
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, 'image/png')
      );
      if (!blob) throw new Error('Blob failed');
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob }),
      ]);
      setCopyFeedback('copied');
      setTimeout(() => setCopyFeedback('idle'), 2200);
    } catch {
      setCopyFeedback('error');
      setTimeout(() => setCopyFeedback('idle'), 2500);
    }
  };

  const handleShare = async () => {
    const canvas = canvasRef.current;
    const summaryLines: string[] = [t.brand];
    if (selected.income) {
      summaryLines.push(
        `• ${t.incomeTitle}៖ ${t.topPrefix} ${formatTopPct(stats.income.areaTopPct)} (${t.areaShort[profile.area]})`
      );
    }
    if (selected.height) {
      summaryLines.push(
        `• ${t.heightTitle}៖ ${t.topPrefix} ${formatTopPct(stats.height.localTopPct)}`
      );
    }
    if (selected.weight) {
      summaryLines.push(
        `• ${t.weightTitle}៖ ${t.topPrefix} ${formatTopPct(stats.bmi.localTopPct)}`
      );
    }
    if (selected.relationships) {
      summaryLines.push(
        `• ${t.relationshipsTitle}៖ ${stats.relationships.selectedPct.toFixed(1)}%`
      );
    }
    if (selected.education) {
      summaryLines.push(
        `• ${t.educationTitle}៖ ${
          profile.education === 'primary_or_less'
            ? `${stats.education.selectedPct.toFixed(1)}%`
            : `${t.topPrefix} ${formatTopPct(stats.education.atOrAbovePct)}`
        }`
      );
    }
    const textSummary = summaryLines.join('\n');

    // Prefer native Web Share API with PNG file when supported
    if (canvas && navigator.share) {
      try {
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, 'image/png')
        );
        if (blob) {
          const file = new File([blob], 'cambodia-results.png', {
            type: 'image/png',
          });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: t.brand,
              text: textSummary,
              files: [file],
            });
            setShareFeedback('shared');
            setTimeout(() => setShareFeedback('idle'), 2200);
            return;
          }
        }
        await navigator.share({ title: t.brand, text: textSummary });
        setShareFeedback('shared');
        setTimeout(() => setShareFeedback('idle'), 2200);
        return;
      } catch {
        // User cancelled or share unsupported in iframe -> fall back to clipboard
      }
    }

    // Try copying PNG image to clipboard, fallback to copying text
    try {
      if (canvas && navigator.clipboard && 'ClipboardItem' in window) {
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, 'image/png')
        );
        if (blob) {
          await navigator.clipboard.write([
            new ClipboardItem({ 'image/png': blob }),
          ]);
          setShareFeedback('copied');
          setTimeout(() => setShareFeedback('idle'), 2200);
          return;
        }
      }
    } catch {
      // Fallback to text copy below
    }

    try {
      await navigator.clipboard.writeText(textSummary);
      setShareFeedback('copied');
      setTimeout(() => setShareFeedback('idle'), 2200);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  const sectionOptions: Array<{ key: SectionKey; label: string }> = [
    { key: 'income', label: t.incomeTitle },
    { key: 'height', label: t.heightTitle },
    { key: 'weight', label: t.weightTitle },
    { key: 'relationships', label: t.relationshipsTitle },
    { key: 'education', label: t.educationTitle },
  ];

  return (
    <div
      data-state={backdropState}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-[3px] p-0 sm:p-4 motion-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        data-state={modalState}
        className="w-full sm:max-w-[820px] max-h-[92dvh] sm:max-h-[92vh] overflow-y-auto overscroll-contain bg-white rounded-t-[24px] rounded-b-none sm:rounded-[24px] border-t sm:border border-[#E5E5DF] px-5 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-7 shadow-2xl flex flex-col gap-4 sm:gap-5 motion-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 rounded-full bg-[#D8D8D0] mx-auto sm:hidden shrink-0" aria-hidden="true" />
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-[19px] sm:text-[22px] font-bold tracking-[-0.015em] text-[#181816]">
            ចែករំលែកលទ្ធផល
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 flex items-center justify-center p-2 -mr-2 rounded-full text-[#5E5E56] hover:text-[#181816] hover:bg-[#F2F2EE] motion-control cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2-Column Body matching reference screenshot */}
        <div className="grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-5 sm:gap-6 items-stretch">
          {/* Left: Crisp Live Preview of Generated Card */}
          <div className="flex items-center justify-center">
            <div className="w-full max-w-[340px] md:max-w-none rounded-[16px] sm:rounded-[20px] overflow-hidden border border-[#DFE0D8] bg-[#F6F7F1] shadow-xs">
              <canvas
                ref={canvasRef}
                className="w-full h-auto block"
              />
            </div>
          </div>

          {/* Right: Checkboxes + Privacy toggle + Bottom Action Buttons */}
          <div className="flex flex-col justify-between gap-5 sm:gap-6 py-0.5 sm:py-1">
            <div className="flex flex-col gap-4 sm:gap-5">
              <div className="flex flex-col gap-2 sm:gap-3">
                <span className="text-[13px] font-medium text-[#64645C]">
                  បញ្ចូលក្នុងរូបភាព
                </span>

                <div className="grid grid-cols-2 sm:grid-cols-1 gap-x-3 gap-y-1.5 sm:gap-y-3">
                  {sectionOptions.map(({ key, label }) => {
                    const checked = selected[key];
                    return (
                      <button
                        key={key}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleSection(key)}
                        className="flex items-center gap-2.5 sm:gap-3 min-h-[38px] sm:min-h-0 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#133424] rounded-md"
                      >
                        <span
                          className={`w-[20px] h-[20px] rounded-[5px] flex items-center justify-center motion-control shrink-0 ${
                            checked
                              ? 'bg-[#133424] text-white'
                              : 'bg-white border-[1.5px] border-[#C5C5BC] group-hover:border-[#133424]'
                          }`}
                        >
                          {checked && (
                            <Check className="w-3.5 h-3.5 stroke-[2.8] animate-check-pop" />
                          )}
                        </span>
                        <span className="text-[14.5px] sm:text-[15px] font-medium text-[#181816]">
                          {label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <hr className="border-[#E9E9E2]" />

              {/* Show my answers toggle */}
              <button
                type="button"
                role="checkbox"
                aria-checked={showAnswers}
                onClick={() => setShowAnswers((prev) => !prev)}
                className="flex items-start gap-3 min-h-[44px] sm:min-h-0 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#133424] rounded-md"
              >
                <span
                  className={`mt-0.5 w-[20px] h-[20px] rounded-[5px] flex items-center justify-center motion-control shrink-0 ${
                    showAnswers
                      ? 'bg-[#133424] text-white'
                      : 'bg-white border-[1.5px] border-[#C5C5BC] group-hover:border-[#133424]'
                  }`}
                >
                  {showAnswers && (
                    <Check className="w-3.5 h-3.5 stroke-[2.8] animate-check-pop" />
                  )}
                </span>
                <span className="flex flex-col gap-1">
                  <span className="text-[14.5px] sm:text-[15px] font-medium text-[#181816]">
                    បង្ហាញចម្លើយរបស់ខ្ញុំ
                  </span>
                  <span className="text-[12.5px] sm:text-[13px] text-[#66665E] leading-relaxed">
                    បន្ថែមអាយុ និងតួលេខជាក់ស្តែងរបស់អ្នកលើលទ្ធផលដែលបានជ្រើស។
                  </span>
                </span>
              </button>
            </div>

            {/* Bottom Buttons: Save PNG + Copy Image + Share */}
            <div className="flex flex-col gap-2.5 pt-1 sm:pt-2">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-2 py-2.5 px-3 sm:px-3.5 rounded-full bg-[#ECEEE8] hover:bg-[#E1E5DC] text-[#173324] text-[13.5px] sm:text-[14px] font-semibold motion-control cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>រក្សាទុករូប</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyImage}
                  className="min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-2 py-2.5 px-3 sm:px-3.5 rounded-full bg-[#ECEEE8] hover:bg-[#E1E5DC] text-[#173324] text-[13.5px] sm:text-[14px] font-semibold motion-control cursor-pointer whitespace-nowrap"
                >
                  {copyFeedback === 'copied' ? (
                    <>
                      <Check
                        key="copy-ok-icon"
                        className="w-4 h-4 text-[#1E6B3A] shrink-0 animate-icon-swap"
                      />
                      <span key="copy-ok-text" className="animate-text-swap">
                        បានចម្លងរូប
                      </span>
                    </>
                  ) : copyFeedback === 'error' ? (
                    <span key="copy-err-text" className="animate-text-swap">
                      មិនគាំទ្រ
                    </span>
                  ) : (
                    <>
                      <Copy
                        key="copy-idle-icon"
                        className="w-4 h-4 shrink-0 animate-icon-swap"
                      />
                      <span key="copy-idle-text" className="animate-text-swap">
                        ចម្លងរូប
                      </span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={handleShare}
                className="w-full min-h-[48px] sm:min-h-0 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#133424] hover:bg-[#1E4733] text-white text-[14px] font-semibold motion-control cursor-pointer whitespace-nowrap"
              >
                {shareFeedback === 'copied' ? (
                  <>
                    <Check
                      key="share-copied-icon"
                      className="w-4 h-4 text-[#D8F871] shrink-0 animate-icon-swap"
                    />
                    <span key="share-copied-text" className="animate-text-swap">
                      បានចម្លង
                    </span>
                  </>
                ) : shareFeedback === 'shared' ? (
                  <>
                    <Check
                      key="share-done-icon"
                      className="w-4 h-4 text-[#D8F871] shrink-0 animate-icon-swap"
                    />
                    <span key="share-done-text" className="animate-text-swap">
                      បានចែករំលែក
                    </span>
                  </>
                ) : (
                  <>
                    <Share2
                      key="share-idle-icon"
                      className="w-4 h-4 shrink-0 animate-icon-swap"
                    />
                    <span key="share-idle-text" className="animate-text-swap">
                      ចែករំលែក
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
