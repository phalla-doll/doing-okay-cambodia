import React, { useState } from 'react';

export type CountryCode = 'kh' | 'vn' | 'my' | 'jp' | 'sg';

export function getFlagSvgUrl(code: string): string {
  return `https://flagcdn.com/${code.toLowerCase()}.svg`;
}

export function getFlagPngUrl(code: string, width: 40 | 80 | 160 | 320 = 80): string {
  return `https://flagcdn.com/w${width}/${code.toLowerCase()}.png`;
}

interface CountryFlagProps {
  code: string;
  label?: string;
  size?: 'sm' | 'md';
  className?: string;
}

export const CountryFlag: React.FC<CountryFlagProps> = React.memo(({
  code,
  label,
  size = 'sm',
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  const dims = size === 'md' ? { w: 22, h: 15, cls: 'w-[22px] h-[15px]' } : { w: 18, h: 13, cls: 'w-[18px] h-[13px]' };

  if (failed) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-[3px] bg-black/10 text-[9px] font-bold uppercase leading-none shrink-0 ${dims.cls} ${className}`}
        aria-hidden={!label}
      >
        {code}
      </span>
    );
  }

  return (
    <img
      src={getFlagSvgUrl(code)}
      alt={label || ''}
      width={dims.w}
      height={dims.h}
      aria-hidden={!label}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      crossOrigin="anonymous"
      onError={() => setFailed(true)}
      className={`inline-block rounded-[3px] object-cover ring-1 ring-black/12 shrink-0 ${dims.cls} ${className}`}
    />
  );
});
