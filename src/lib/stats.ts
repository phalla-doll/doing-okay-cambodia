import statsData from '../data/cambodia-stats.json';
import type { Format } from '@number-flow/react';

export type Area = 'national' | 'urban' | 'rural';
export type Sex = 'male' | 'female';
export type Currency = 'USD' | 'KHR';
export type IncomePeriod = 'monthly' | 'yearly';
export type IncomeScope = 'individual' | 'household';
export type MarriageStatus = 'never' | 'before' | 'now';
export type ChildrenCount = 'none' | 'one_two' | 'three_plus';
export type EducationLevel = 'primary_or_less' | 'secondary' | 'bachelor_plus';
export type AssetKey = 'smartphone' | 'motorbike' | 'laptop' | 'car' | 'land';
export type GlobalIncomeMode = 'ppp' | 'nominal';
export type AgeBucket = '18-24' | '25-29' | '30-34' | '35-49' | '50+';

export type Breakpoint = [number, number];

export interface UserProfile {
  area: Area;
  age: number;
  sex: Sex;
  incomeAmount: number;
  currency: Currency;
  period: IncomePeriod;
  incomeScope: IncomeScope;
  heightCm: number;
  weightKg: number;
  marriage: MarriageStatus;
  children: ChildrenCount;
  education: EducationLevel;
  assets: AssetKey[];
}

export interface ComputedPerspective {
  ageBucket: AgeBucket;
  monthlyUsd: number;
  monthlyKhr: number;
  exceedsTaxExempt: boolean;
  exceedsMinWage: boolean;
  income: {
    areaPercentile: number;
    areaTopPct: number;
    nationalPercentile: number;
    nationalTopPct: number;
    urbanTopPct: number;
    ruralTopPct: number;
    areaMedianUsd: number;
    areaMedianKhr: number;
    multipleOfMedian: number;
    worldPppPercentile: number;
    worldPppTopPct: number;
    worldNominalPercentile: number;
    worldNominalTopPct: number;
    regionalPeers: Array<{
      id: string;
      code: string;
      equivalentLocalUsd: number;
      percentile: number;
      topPct: number;
      medianUsd: number;
    }>;
  };
  height: {
    localPercentile: number;
    localTopPct: number;
    worldPercentile: number;
    worldTopPct: number;
    localMeanCm: number;
    localSdCm: number;
    diffFromMeanCm: number;
  };
  bmi: {
    value: number;
    category: 'underweight' | 'normal' | 'overweight' | 'obese';
    localPercentile: number;
    localTopPct: number;
    worldPercentile: number;
    worldTopPct: number;
    localMean: number;
    localSd: number;
  };
  relationships: {
    breakdown: {
      never: number;
      now: number;
      before: number;
    };
    selectedPct: number;
    medianFirstMarriageAge: number;
    childrenBreakdown: {
      none: number;
      one_two: number;
      three_plus: number;
    };
    selectedChildrenPct: number;
  };
  education: {
    breakdown: {
      primary_or_less: number;
      secondary: number;
      bachelor_plus: number;
    };
    selectedPct: number;
    atOrAbovePct: number;
    higherThanPct: number;
  };
  assets: {
    areaRates: Record<AssetKey, number>;
    rarestOwned: { key: AssetKey; pct: number } | null;
    ownedCount: number;
  };
}

export const KHR_PER_USD = statsData.meta.currency.khrPerUsd;
export const TAX_EXEMPT_KHR = statsData.meta.currency.taxExemptKhr;
export const MIN_WAGE_USD = statsData.meta.currency.minWageUsd;

function clampPercentile(p: number): number {
  return Math.max(0.1, Math.min(99.9, Math.round(p * 10) / 10));
}

/**
 * Abramowitz & Stegun normal CDF approximation (~1e-7 accuracy).
 */
export function normalPercentile(value: number, mean: number, sd: number): number {
  if (sd <= 0) return 50;
  const z = (value - mean) / sd;
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989422804014327 * Math.exp(-0.5 * z * z);
  const prob =
    d *
    t *
    (0.31938153 +
      t *
        (-0.356563782 +
          t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  const cdf = z > 0 ? 1 - prob : prob;
  return clampPercentile(cdf * 100);
}

/**
 * Log-space interpolation across right-skewed income quantile breakpoints.
 */
export function incomePercentile(monthlyUsd: number, rawPoints: Breakpoint[]): number {
  if (monthlyUsd <= 0) return 0.1;
  const sorted = [...rawPoints].sort((a, b) => a[1] - b[1]);
  const [minP, minVal] = sorted[0];
  const [maxP, maxVal] = sorted[sorted.length - 1];

  if (monthlyUsd <= minVal) {
    return clampPercentile((monthlyUsd / minVal) * minP);
  }

  if (monthlyUsd >= maxVal) {
    const ratio = monthlyUsd / maxVal;
    const bonus = (99.9 - maxP) * (1 - 1 / Math.sqrt(ratio));
    return clampPercentile(maxP + bonus);
  }

  for (let i = 0; i < sorted.length - 1; i++) {
    const [p0, v0] = sorted[i];
    const [p1, v1] = sorted[i + 1];
    if (monthlyUsd >= v0 && monthlyUsd <= v1) {
      const logPos =
        (Math.log(monthlyUsd) - Math.log(v0)) / (Math.log(v1) - Math.log(v0));
      return clampPercentile(p0 + logPos * (p1 - p0));
    }
  }
  return 50;
}

export function percentileToTop(percentile: number): number {
  const top = Math.max(0.1, Math.min(99.9, 100 - percentile));
  return Math.round(top * 10) / 10;
}

export function formatTopPct(topPct: number): string {
  if (topPct < 10) return `${topPct.toFixed(1)}%`;
  return `${Math.round(topPct)}%`;
}

/*
 * Animated headline numbers (NumberFlow) format through Intl.NumberFormat, which
 * can round differently from toFixed()/Math.round(). These return the value
 * pre-rounded with the same calls as the format helpers above, the matching Intl
 * options, and the exact static text, so the animated digits always match it.
 */
const WHOLE_NUMBER_FORMAT: Format = { maximumFractionDigits: 0 };
const ONE_DECIMAL_FORMAT: Format = {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
};

export interface AnimatedNumberValue {
  value: number;
  format: Format;
  /** The static text the number must read as, e.g. "8.3%". */
  text: string;
}

/** Animated counterpart of `formatTopPct()`. */
export function topPctNumberFormat(topPct: number): AnimatedNumberValue {
  const whole = topPct >= 10;
  return {
    value: whole ? Math.round(topPct) : Number(topPct.toFixed(1)),
    format: whole ? WHOLE_NUMBER_FORMAT : ONE_DECIMAL_FORMAT,
    text: formatTopPct(topPct),
  };
}

/** Animated counterpart of a `value.toFixed(1)` percentage. */
export function percentNumberFormat(value: number): AnimatedNumberValue {
  return {
    value: Number(value.toFixed(1)),
    format: ONE_DECIMAL_FORMAT,
    text: `${value.toFixed(1)}%`,
  };
}

export function getAgeBucket(age: number): AgeBucket {
  if (age <= 24) return '18-24';
  if (age <= 29) return '25-29';
  if (age <= 34) return '30-34';
  if (age <= 49) return '35-49';
  return '50+';
}

export function toMonthlyUsd(
  amount: number,
  currency: Currency,
  period: IncomePeriod
): number {
  const safe = Math.max(0, Number.isFinite(amount) ? amount : 0);
  const monthly = period === 'yearly' ? safe / 12 : safe;
  return currency === 'KHR' ? monthly / KHR_PER_USD : monthly;
}

export function scaleBreakpoints(points: Breakpoint[], multiplier: number): Breakpoint[] {
  return points.map(([p, v]) => [p, Math.round(v * multiplier * 10) / 10]);
}

export function cmToFeetInches(cm: number): { feet: number; inches: number } {
  const totalInches = cm / 2.54;
  const feet = Math.floor(totalInches / 12);
  const inches = Math.round(totalInches - feet * 12);
  if (inches === 12) return { feet: feet + 1, inches: 0 };
  return { feet, inches };
}

export function feetInchesToCm(feet: number, inches: number): number {
  return Math.round((feet * 12 + inches) * 2.54 * 10) / 10;
}

export function kgToLb(kg: number): number {
  return Math.round(kg * 2.20462 * 10) / 10;
}

export function lbToKg(lb: number): number {
  return Math.round((lb / 2.20462) * 10) / 10;
}

export function computePerspective(profile: UserProfile): ComputedPerspective {
  const ageBucket = getAgeBucket(profile.age);
  const monthlyUsd = toMonthlyUsd(profile.incomeAmount, profile.currency, profile.period);
  const monthlyKhr = Math.round(monthlyUsd * KHR_PER_USD);

  const ageMult =
    profile.incomeScope === 'individual'
      ? statsData.income.ageMultiplier[ageBucket]
      : 1.0;

  const getAreaPoints = (area: Area): Breakpoint[] => {
    const base = statsData.income.individual[area].points as Breakpoint[];
    const scopeMult =
      profile.incomeScope === 'household'
        ? statsData.income.householdMultiplier[area]
        : 1.0;
    return scaleBreakpoints(base, scopeMult * ageMult);
  };

  const areaPoints = getAreaPoints(profile.area);
  const nationalPoints = getAreaPoints('national');
  const urbanPoints = getAreaPoints('urban');
  const ruralPoints = getAreaPoints('rural');

  const areaPercentile = incomePercentile(monthlyUsd, areaPoints);
  const nationalPercentile = incomePercentile(monthlyUsd, nationalPoints);
  const urbanPercentile = incomePercentile(monthlyUsd, urbanPoints);
  const ruralPercentile = incomePercentile(monthlyUsd, ruralPoints);

  const areaScopeMult =
    profile.incomeScope === 'household'
      ? statsData.income.householdMultiplier[profile.area]
      : 1.0;
  const areaMedianUsd = Math.round(
    statsData.income.individual[profile.area].medianUsd * areaScopeMult * ageMult
  );
  const areaMedianKhr = Math.round(areaMedianUsd * KHR_PER_USD);
  const multipleOfMedian = areaMedianUsd > 0 ? monthlyUsd / areaMedianUsd : 0;

  // Global comparisons (normalize household to per-earner equivalent ~1.85 for global adult distribution)
  const adultEquivUsd =
    profile.incomeScope === 'household' ? monthlyUsd / 1.85 : monthlyUsd;
  const pppEquivUsd = adultEquivUsd * statsData.income.global.pppAdjusted.cambodiaPppFactor;
  const worldPppPercentile = incomePercentile(
    pppEquivUsd,
    statsData.income.global.pppAdjusted.points as Breakpoint[]
  );
  const worldNominalPercentile = incomePercentile(
    adultEquivUsd,
    statsData.income.global.nominal.points as Breakpoint[]
  );

  // Regional ASEAN neighbor comparison
  const regionalPeers = statsData.income.regionalPeers.map((peer) => {
    // What your Cambodian salary buys locally when adjusted for regional PPP differences
    const equivalentLocalUsd = Math.round(adultEquivUsd / peer.pppMultiplier);
    const percentile = incomePercentile(
      equivalentLocalUsd,
      peer.points as Breakpoint[]
    );
    return {
      id: peer.id,
      code: peer.code,
      equivalentLocalUsd,
      percentile,
      topPct: percentileToTop(percentile),
      medianUsd: peer.medianUsd,
    };
  });

  // Height
  const hLocal = statsData.anthropometrics.heightCm.cambodia[profile.sex];
  const hWorld = statsData.anthropometrics.heightCm.worldwide[profile.sex];
  const heightLocalPct = normalPercentile(profile.heightCm, hLocal.mean, hLocal.sd);
  const heightWorldPct = normalPercentile(profile.heightCm, hWorld.mean, hWorld.sd);

  // Weight & BMI
  const heightMeters = Math.max(0.5, profile.heightCm / 100);
  const bmiVal = Math.round((profile.weightKg / (heightMeters * heightMeters)) * 10) / 10;
  const bmiLocal = statsData.anthropometrics.bmi.cambodia[profile.sex];
  const bmiWorld = statsData.anthropometrics.bmi.worldwide[profile.sex];
  const bmiLocalPct = normalPercentile(bmiVal, bmiLocal.mean, bmiLocal.sd);
  const bmiWorldPct = normalPercentile(bmiVal, bmiWorld.mean, bmiWorld.sd);

  let bmiCategory: 'underweight' | 'normal' | 'overweight' | 'obese' = 'normal';
  if (bmiVal < 18.5) bmiCategory = 'underweight';
  else if (bmiVal < 25) bmiCategory = 'normal';
  else if (bmiVal < 30) bmiCategory = 'overweight';
  else bmiCategory = 'obese';

  // Relationships (adjusted subtly for urban/rural reality in Cambodia)
  const baseMarital = statsData.demographics.maritalStatus[profile.sex][ageBucket];
  const boost = statsData.demographics.urbanSingleBoost[ageBucket];
  let neverPct = baseMarital.never;
  let nowPct = baseMarital.now;
  let beforePct = baseMarital.before;

  if (profile.area === 'urban') {
    const delta = Math.min(boost, nowPct * 0.35);
    neverPct = Math.round((neverPct + delta) * 10) / 10;
    nowPct = Math.round((100 - neverPct - beforePct) * 10) / 10;
  } else if (profile.area === 'rural') {
    const delta = Math.min(boost * 0.55, neverPct * 0.35);
    neverPct = Math.round((neverPct - delta) * 10) / 10;
    nowPct = Math.round((100 - neverPct - beforePct) * 10) / 10;
  }

  const maritalBreakdown = {
    never: neverPct,
    now: nowPct,
    before: beforePct,
  };

  const childrenBreakdown = statsData.demographics.children[ageBucket];
  const medianFirstMarriageAge =
    statsData.demographics.medianFirstMarriageAge[profile.sex][profile.area];

  // Education
  const eduBreakdown = statsData.demographics.education[profile.area][profile.sex];
  const eduSelectedPct = eduBreakdown[profile.education];
  let atOrAbovePct = 100;
  let higherThanPct = 0;
  if (profile.education === 'bachelor_plus') {
    atOrAbovePct = eduBreakdown.bachelor_plus;
    higherThanPct = Math.round((100 - eduBreakdown.bachelor_plus) * 10) / 10;
  } else if (profile.education === 'secondary') {
    atOrAbovePct = Math.round((eduBreakdown.secondary + eduBreakdown.bachelor_plus) * 10) / 10;
    higherThanPct = eduBreakdown.primary_or_less;
  } else {
    atOrAbovePct = 100;
    higherThanPct = 0;
  }

  // Assets
  const areaRates = statsData.demographics.householdAssets[profile.area] as Record<
    AssetKey,
    number
  >;
  const ownedSorted = [...profile.assets]
    .map((key) => ({ key, pct: areaRates[key] }))
    .sort((a, b) => a.pct - b.pct);

  return {
    ageBucket,
    monthlyUsd,
    monthlyKhr,
    exceedsTaxExempt: monthlyKhr >= TAX_EXEMPT_KHR,
    exceedsMinWage: monthlyUsd >= MIN_WAGE_USD,
    income: {
      areaPercentile,
      areaTopPct: percentileToTop(areaPercentile),
      nationalPercentile,
      nationalTopPct: percentileToTop(nationalPercentile),
      urbanTopPct: percentileToTop(urbanPercentile),
      ruralTopPct: percentileToTop(ruralPercentile),
      areaMedianUsd,
      areaMedianKhr,
      multipleOfMedian: Math.round(multipleOfMedian * 10) / 10,
      worldPppPercentile,
      worldPppTopPct: percentileToTop(worldPppPercentile),
      worldNominalPercentile,
      worldNominalTopPct: percentileToTop(worldNominalPercentile),
      regionalPeers,
    },
    height: {
      localPercentile: heightLocalPct,
      localTopPct: percentileToTop(heightLocalPct),
      worldPercentile: heightWorldPct,
      worldTopPct: percentileToTop(heightWorldPct),
      localMeanCm: hLocal.mean,
      localSdCm: hLocal.sd,
      diffFromMeanCm: Math.round((profile.heightCm - hLocal.mean) * 10) / 10,
    },
    bmi: {
      value: bmiVal,
      category: bmiCategory,
      localPercentile: bmiLocalPct,
      localTopPct: percentileToTop(bmiLocalPct),
      worldPercentile: bmiWorldPct,
      worldTopPct: percentileToTop(bmiWorldPct),
      localMean: bmiLocal.mean,
      localSd: bmiLocal.sd,
    },
    relationships: {
      breakdown: maritalBreakdown,
      selectedPct: maritalBreakdown[profile.marriage],
      medianFirstMarriageAge,
      childrenBreakdown,
      selectedChildrenPct: childrenBreakdown[profile.children],
    },
    education: {
      breakdown: eduBreakdown,
      selectedPct: eduSelectedPct,
      atOrAbovePct,
      higherThanPct,
    },
    assets: {
      areaRates,
      rarestOwned: ownedSorted.length > 0 ? ownedSorted[0] : null,
      ownedCount: profile.assets.length,
    },
  };
}

export function formatUsd(val: number): string {
  return '$' + Math.round(val).toLocaleString('en-US');
}

export function formatKhr(val: number): string {
  return Math.round(val).toLocaleString('en-US') + ' ៛';
}

export { statsData };
