import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

interface SlidingSegmentedControlProps<T extends string> {
  options: Array<SegmentedOption<T>>;
  value: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
  layout?: 'inline' | 'grid-3';
  containerClassName?: string;
  thumbClassName?: string;
  buttonClassName?: string;
}

/**
 * Symmetric sliding segmented control backed by --duration-fast (250ms) and --ease-smooth-out.
 * Measures the active button once before enabling transitions to prevent mount flicker.
 */
export function SlidingSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  layout = 'inline',
  containerClassName = 'p-0.5 bg-[#F2F2EE] rounded-[8px]',
  thumbClassName = 'rounded-[6px]',
  buttonClassName = 'px-2.5 py-1 text-[12px] font-medium rounded-[6px] whitespace-nowrap shrink-0',
}: SlidingSegmentedControlProps<T>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [thumb, setThumb] = useState<{ left: number; width: number } | null>(null);
  const [animate, setAnimate] = useState(false);

  const optionsKey = options.map((opt) => `${opt.value}:${opt.label}`).join('|');

  const measure = useCallback(() => {
    const container = containerRef.current;
    const activeBtn = buttonRefs.current[value];
    if (!container || !activeBtn) return;

    const left = activeBtn.offsetLeft;
    const width = activeBtn.offsetWidth;
    setThumb((prev) => {
      if (prev && prev.left === left && prev.width === width) return prev;
      return { left, width };
    });
  }, [value]);

  useLayoutEffect(() => {
    measure();
  }, [measure, optionsKey]);

  useEffect(() => {
    if (thumb && !animate) {
      const raf = requestAnimationFrame(() => setAnimate(true));
      return () => cancelAnimationFrame(raf);
    }
  }, [thumb, animate]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => measure());
      observer.observe(container);
    }

    let cancelled = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measure();
      });
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [measure]);

  const layoutClass =
    layout === 'grid-3'
      ? 'grid grid-cols-3 gap-1 w-full'
      : 'inline-flex items-center';

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label={ariaLabel}
      className={`relative ${layoutClass} ${containerClassName}`}
    >
      {thumb && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-[2px] bottom-[2px] left-0 bg-white shadow-xs ${thumbClassName} ${
            animate ? 'motion-tab-thumb' : ''
          }`}
          style={{
            top: layout === 'grid-3' && containerClassName.includes('p-1') ? '4px' : '2px',
            bottom: layout === 'grid-3' && containerClassName.includes('p-1') ? '4px' : '2px',
            width: `${thumb.width}px`,
            transform: `translateX(${thumb.left}px)`,
          }}
        />
      )}
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              buttonRefs.current[opt.value] = el;
            }}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            className={`relative z-10 inline-grid place-items-center cursor-pointer transition-colors duration-[var(--duration-quick)] ease-[var(--ease-smooth-out)] focus-visible:outline-2 focus-visible:outline-[#133424] ${buttonClassName} ${
              active
                ? 'text-[#181816] font-semibold'
                : 'text-[#62625B] hover:text-[#181816]'
            }`}
          >
            <span
              aria-hidden="true"
              className="col-start-1 row-start-1 invisible font-semibold pointer-events-none select-none truncate max-w-full"
            >
              {opt.label}
            </span>
            <span className="col-start-1 row-start-1 truncate max-w-full">
              {opt.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
