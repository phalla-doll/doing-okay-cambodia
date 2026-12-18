import React from 'react';

interface BarProps {
  /** 0 to 100 percentile fill */
  percent: number;
  currencySymbol?: '$' | '៛';
}

/**
 * 10 crisp banknote icons filled proportionally (inspired by reference Income card).
 */
export const MoneyBillsBar: React.FC<BarProps> = ({
  percent,
  currencySymbol = '$',
}) => {
  const clamped = Math.max(0, Math.min(100, percent));
  const filledUnits = (clamped / 100) * 10;

  return (
    <div
      className="grid grid-cols-10 gap-1 sm:gap-1.5 w-full max-w-[320px] sm:max-w-[272px]"
      aria-hidden="true"
    >
      {Array.from({ length: 10 }).map((_, idx) => {
        const unitFill = Math.max(0, Math.min(1, filledUnits - idx));
        const pct = Math.round(unitFill * 100);
        return (
          <div
            key={idx}
            className="relative h-[22px] rounded-[4px] overflow-hidden bg-[#2C4B39] border border-[#3E634D]/60"
          >
            <div
              className="absolute inset-0 bg-[#D7F871] motion-bar-fill"
              style={{ transform: `scaleX(${unitFill})` }}
            />
            <div className="relative z-10 flex items-center justify-center h-full text-[11px] font-bold leading-none select-none">
              <span
                className={`transition-colors duration-[var(--duration-quick)] ease-[var(--ease-smooth-out)] ${
                  pct > 50 ? 'text-[#173324]' : 'text-[#89A896]'
                }`}
              >
                {currencySymbol}
              </span>
            </div>
            {/* Corner dots mimicking banknote print */}
            <span
              className={`absolute left-[3px] top-1/2 -translate-y-1/2 w-[2px] h-[2px] rounded-full transition-colors duration-[var(--duration-quick)] ease-[var(--ease-smooth-out)] ${
                pct > 20 ? 'bg-[#173324]/60' : 'bg-[#89A896]/40'
              }`}
            />
            <span
              className={`absolute right-[3px] top-1/2 -translate-y-1/2 w-[2px] h-[2px] rounded-full transition-colors duration-[var(--duration-quick)] ease-[var(--ease-smooth-out)] ${
                pct > 85 ? 'bg-[#173324]/60' : 'bg-[#89A896]/40'
              }`}
            />
          </div>
        );
      })}
    </div>
  );
};

/**
 * Tactile horizontal ruler bar with tick marks filled proportionally (Height card).
 */
export const RulerBar: React.FC<{ percent: number }> = ({ percent }) => {
  const clamped = Math.max(4, Math.min(100, percent));
  const tickCount = 36;

  return (
    <div
      className="relative w-full h-7 rounded-[7px] bg-[#D5CFF8] overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 bg-[#523FA8] motion-bar-fill"
        style={{ transform: `scaleX(${clamped / 100})` }}
      />
      <svg
        viewBox="0 0 360 28"
        preserveAspectRatio="none"
        className="relative z-10 w-full h-full"
      >
        {Array.from({ length: tickCount }).map((_, i) => {
          const x = (i + 0.5) * (360 / tickCount);
          const isMajor = i % 5 === 0;
          const isMid = i % 5 === 2;
          const tickH = isMajor ? 14 : isMid ? 10 : 7;
          return (
            <line
              key={i}
              x1={x}
              y1={0}
              x2={x}
              y2={tickH}
              stroke="#E5E0FF"
              strokeWidth={isMajor ? 2 : 1.3}
              strokeOpacity={0.92}
            />
          );
        })}
      </svg>
    </div>
  );
};

/**
 * Tactile barbell SVG filled proportionally from left to right (Weight / BMI card).
 */
export const BarbellBar: React.FC<{ percent: number }> = ({ percent }) => {
  const clamped = Math.max(6, Math.min(100, percent));
  const clipId = React.useId();

  const BarbellShapes = ({ fill, stripeColor }: { fill: string; stripeColor: string }) => (
    <>
      {/* Left sleeve & plates */}
      <rect x="2" y="15" width="9" height="10" rx="3" fill={fill} />
      <rect x="14" y="10" width="11" height="20" rx="3.5" fill={fill} />
      <rect x="28" y="6" width="16" height="28" rx="4.5" fill={fill} />
      <rect x="47" y="3" width="17" height="34" rx="5" fill={fill} />
      {/* Center bar */}
      <rect x="64" y="14" width="152" height="12" rx="2" fill={fill} />
      {/* Knurling diagonal notches */}
      {Array.from({ length: 14 }).map((_, i) => (
        <line
          key={i}
          x1={76 + i * 9.5}
          y1={24}
          x2={81 + i * 9.5}
          y2={16}
          stroke={stripeColor}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      ))}
      {/* Right plates & sleeve */}
      <rect x="216" y="3" width="17" height="34" rx="5" fill={fill} />
      <rect x="236" y="6" width="16" height="28" rx="4.5" fill={fill} />
      <rect x="255" y="10" width="11" height="20" rx="3.5" fill={fill} />
      <rect x="269" y="15" width="9" height="10" rx="3" fill={fill} />
    </>
  );

  return (
    <svg
      viewBox="0 0 280 40"
      className="w-full h-9"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <rect
            x="0"
            y="0"
            width="280"
            height="40"
            className="motion-bar-fill"
            style={{
              transformOrigin: '0px 0px',
              transform: `scaleX(${clamped / 100})`,
            }}
          />
        </clipPath>
      </defs>
      {/* Background unfilled barbell */}
      <BarbellShapes fill="#B3D4E4" stripeColor="#DCF0F9" />
      {/* Foreground filled barbell */}
      <g clipPath={`url(#${clipId})`}>
        <BarbellShapes fill="#275B7A" stripeColor="#85B6D1" />
      </g>
    </svg>
  );
};

/**
 * 10 warm terracotta heart icons filled proportionally (Relationships card).
 */
export const HeartsBar: React.FC<{ percent: number }> = ({ percent }) => {
  const clamped = Math.max(0, Math.min(100, percent));
  const filledUnits = (clamped / 100) * 10;
  const baseId = React.useId();

  const heartPath =
    'M12 20.6l-1.45-1.32C5.4 14.66 2 11.58 2 7.8 2 4.72 4.42 2.4 7.5 2.4c1.74 0 3.41.81 4.5 2.09C13.09 3.21 14.76 2.4 16.5 2.4 19.58 2.4 22 4.72 22 7.8c0 3.78-3.4 6.86-8.55 11.49L12 20.6z';

  return (
    <div className="grid grid-cols-10 gap-1 sm:gap-1.5 w-full max-w-[280px]" aria-hidden="true">
      {Array.from({ length: 10 }).map((_, idx) => {
        const fill = Math.max(0, Math.min(1, filledUnits - idx));
        const clipId = `${baseId}-h-${idx}`;
        return (
          <svg
            key={idx}
            viewBox="0 0 24 24"
            className="w-full aspect-square max-w-[22px] shrink-0"
          >
            <defs>
              <clipPath id={clipId}>
                <rect
                  x="0"
                  y="0"
                  width="24"
                  height="24"
                  className="motion-bar-fill"
                  style={{
                    transformOrigin: '0px 0px',
                    transform: `scaleX(${fill})`,
                  }}
                />
              </clipPath>
            </defs>
            <path d={heartPath} fill="#E7C3A8" />
            <path
              d={heartPath}
              fill="#C85729"
              clipPath={`url(#${clipId})`}
            />
          </svg>
        );
      })}
    </div>
  );
};

/**
 * Clean 10-segment tactile bar for Education & Assets cards.
 */
export const SegmentedMeter: React.FC<{
  percent: number;
  trackColor: string;
  fillColor: string;
}> = ({ percent, trackColor, fillColor }) => {
  const clamped = Math.max(0, Math.min(100, percent));
  const units = (clamped / 100) * 10;

  return (
    <div className="grid grid-cols-10 gap-1.5 w-full" aria-hidden="true">
      {Array.from({ length: 10 }).map((_, idx) => {
        const fill = Math.max(0, Math.min(1, units - idx));
        return (
          <div
            key={idx}
            className="h-2.5 rounded-[3px] overflow-hidden"
            style={{ backgroundColor: trackColor }}
          >
            <div
              className="h-full w-full motion-bar-fill"
              style={{
                transform: `scaleX(${fill})`,
                backgroundColor: fillColor,
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

/**
 * Distribution bell/skewed curve SVG for the Details modal.
 */
export const DistributionCurveSvg: React.FC<{
  userPercentile: number;
  skewed?: boolean;
  accentColor: string;
  fillTint: string;
  youLabel: string;
  medianLabel: string;
}> = ({
  userPercentile,
  skewed = false,
  accentColor,
  fillTint,
  youLabel,
  medianLabel,
}) => {
  const width = 460;
  const height = 148;
  const padX = 20;
  const padBottom = 26;
  const plotW = width - padX * 2;
  const plotH = height - padBottom - 26;

  // Build curve points (t from 0 to 1)
  const samples = 72;
  const pts: Array<{ x: number; y: number; t: number }> = [];
  let maxDensity = 0;

  const densityAt = (t: number) => {
    if (skewed) {
      // Right-skewed log-normal-like visual curve for income
      const u = Math.max(0.02, t * 3.4);
      const val = (1 / (u * 0.65)) * Math.exp(-Math.pow(Math.log(u) + 0.15, 2) / (2 * 0.42));
      return val;
    }
    // Symmetric normal bell curve
    const z = (t - 0.5) * 6.2;
    return Math.exp(-0.5 * z * z);
  };

  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const d = densityAt(t);
    if (d > maxDensity) maxDensity = d;
    pts.push({ x: padX + t * plotW, y: d, t });
  }

  const mapped = pts.map((p) => ({
    x: p.x,
    y: height - padBottom - (p.y / (maxDensity || 1)) * plotH,
    t: p.t,
  }));

  const lineD = mapped
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaD = `${lineD} L ${(padX + plotW).toFixed(1)} ${height - padBottom} L ${padX} ${
    height - padBottom
  } Z`;

  // Map percentile to x position
  const userT = Math.max(0.03, Math.min(0.97, userPercentile / 100));
  const userX = padX + userT * plotW;
  const userY =
    height - padBottom - (densityAt(userT) / (maxDensity || 1)) * plotH;

  const medianT = skewed ? 0.36 : 0.5;
  const medianX = padX + medianT * plotW;

  const clipId = React.useId();

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-auto overflow-visible"
      role="img"
      aria-label={`${youLabel}: ${userPercentile}%`}
    >
      <defs>
        <clipPath id={clipId}>
          <rect
            x={padX}
            y={0}
            width={plotW}
            height={height - padBottom}
            className="motion-bar-fill"
            style={{
              transformOrigin: `${padX}px 0px`,
              transform: `scaleX(${userT})`,
            }}
          />
        </clipPath>
      </defs>

      {/* Base light area */}
      <path d={areaD} fill="#EFEFE9" />
      {/* Shaded area up to user's percentile */}
      <path d={areaD} fill={fillTint} clipPath={`url(#${clipId})`} />
      {/* Curve stroke */}
      <path
        d={lineD}
        fill="none"
        stroke={accentColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Baseline */}
      <line
        x1={padX}
        y1={height - padBottom}
        x2={padX + plotW}
        y2={height - padBottom}
        stroke="#D4D4CE"
        strokeWidth="1"
      />

      {/* Median dashed guide */}
      <line
        x1={medianX}
        y1={28}
        x2={medianX}
        y2={height - padBottom}
        stroke="#9A9A92"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      <text
        x={medianX}
        y={height - 8}
        textAnchor="middle"
        fontSize="11"
        fill="#6F6F68"
      >
        {medianLabel}
      </text>

      {/* User marker line & dot */}
      <line
        x1={userX}
        y1={20}
        x2={userX}
        y2={height - padBottom}
        stroke={accentColor}
        strokeWidth="2"
      />
      <circle
        cx={userX}
        cy={userY}
        r="5.5"
        fill={accentColor}
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      <text
        x={Math.max(padX + 24, Math.min(width - padX - 24, userX))}
        y={13}
        textAnchor="middle"
        fontSize="12"
        fontWeight="700"
        fill={accentColor}
      >
        {youLabel}
      </text>
    </svg>
  );
};
