import React from 'react';
import NumberFlow, { type Format } from '@number-flow/react';
import {
  percentNumberFormat,
  topPctNumberFormat,
  type AnimatedNumberValue,
} from '../lib/stats';

type AnimatedNumberProps = AnimatedNumberValue;

/**
 * Animated digits of a headline percentage (NumberFlow).
 *
 * The locale is pinned to en-US on purpose: the app shows every number with
 * ASCII digits (see formatUsd/formatTopPct), and NumberFlow can't animate
 * non-Latin digits, which a Khmer-locale browser would otherwise produce.
 * Font, weight and color are inherited from the surrounding element.
 *
 * "%" is passed as the suffix rather than written after the component so it
 * follows the digits while their width transitions instead of jumping.
 *
 * NumberFlow renders in a shadow DOM, which text selection and copy skip, so a
 * visually hidden twin of the text sits next to it to keep headlines copyable.
 * It is aria-hidden because NumberFlow already announces the value.
 */
const AnimatedNumber: React.FC<AnimatedNumberProps> = ({ value, format, text }) => (
  <>
    <NumberFlow
      className="animated-number"
      locales="en-US"
      value={value}
      format={format}
      suffix="%"
    />
    <span className="sr-only" aria-hidden="true">
      {text}
    </span>
  </>
);

/** Animated `formatTopPct()` — "8.3%" or "15%". */
export const AnimatedTopPct: React.FC<{ topPct: number }> = ({ topPct }) => (
  <AnimatedNumber {...topPctNumberFormat(topPct)} />
);

/** Animated one-decimal percentage — "34.2%". */
export const AnimatedPercent: React.FC<{ value: number }> = ({ value }) => (
  <AnimatedNumber {...percentNumberFormat(value)} />
);
