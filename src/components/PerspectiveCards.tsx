import React, { useState } from 'react';
import {
  Banknote,
  Ruler,
  Dumbbell,
  Heart,
  GraduationCap,
  Laptop,
  Globe,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';
import {
  type AssetKey,
  type ComputedPerspective,
  type GlobalIncomeMode,
  type UserProfile,
  formatKhr,
  formatTopPct,
  formatUsd,
} from '../lib/stats';
import { AnimatedPercent, AnimatedTopPct } from './AnimatedNumber';
import type { Translations } from '../lib/i18n';
import {
  BarbellBar,
  HeartsBar,
  MoneyBillsBar,
  RulerBar,
  SegmentedMeter,
} from './VisualBars';
import { CountryFlag, getFlagSvgUrl } from './CountryFlag';

export type DetailModalTopic =
  | 'income'
  | 'height'
  | 'weight'
  | 'relationships'
  | 'education'
  | 'assets';

interface PerspectiveCardsProps {
  profile: UserProfile;
  stats: ComputedPerspective;
  onOpenDetails: (topic: DetailModalTopic) => void;
  t: Translations;
}

export const PerspectiveCards: React.FC<PerspectiveCardsProps> = React.memo(({
  profile,
  stats,
  onOpenDetails,
  t,
}) => {
  const [globalMode, setGlobalMode] = useState<GlobalIncomeMode>('ppp');
  const [openMedianTip, setOpenMedianTip] = useState<string | null>(null);

  const worldIncomePercentile =
    globalMode === 'ppp'
      ? stats.income.worldPppPercentile
      : stats.income.worldNominalPercentile;
  const worldIncomeTopPct =
    globalMode === 'ppp'
      ? stats.income.worldPppTopPct
      : stats.income.worldNominalTopPct;

  const medianDisplay =
    profile.currency === 'KHR'
      ? formatKhr(stats.income.areaMedianKhr)
      : formatUsd(stats.income.areaMedianUsd);

  const areaTargetLabel =
    profile.incomeScope === 'household'
      ? t.areaOfHouseholds[profile.area]
      : t.areaOfAdults[profile.area];

  const heightDiffAbs = Math.abs(stats.height.diffFromMeanCm).toFixed(1);
  const heightRelation =
    Math.abs(stats.height.diffFromMeanCm) < 0.4
      ? t.atAvg
      : stats.height.diffFromMeanCm > 0
        ? t.aboveAvg
        : t.belowAvg;

  const marriageHeadlineSub =
    profile.marriage === 'never'
      ? t.haveNeverMarried
      : profile.marriage === 'now'
        ? t.areMarried
        : t.werePreviouslyMarried;

  const rarestAsset = stats.assets.rarestOwned;

  return (
    <div id="overview" className="flex flex-col gap-4 sm:gap-5 min-w-0">
      {/* 1. INCOME HERO CARD — Deep Forest Green + Chartreuse Lime */}
      <section className="rounded-[20px] sm:rounded-[24px] bg-[#133424] text-white p-5 sm:p-7 flex flex-col gap-5 sm:gap-6">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <div className="flex items-center gap-2 text-white/95">
            <Banknote className="w-[18px] h-[18px] text-[#D8F871] shrink-0" />
            <h2 className="text-[16px] font-semibold">{t.incomeTitle}</h2>
          </div>
          <span className="text-[12.5px] text-[#A4C1AF] whitespace-nowrap">
            {t.areaShort[profile.area]} ·{' '}
            {profile.incomeScope === 'household' ? t.household : t.individual}
          </span>
        </div>

        {/* Two-column percentile split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-0">
          {/* Left: Cambodia / Selected Area */}
          <div className="flex flex-col gap-2.5 sm:gap-3 pb-5 border-b border-white/12 md:pb-0 md:border-b-0 md:pr-8 md:border-r">
            <div className="text-[32px] sm:text-[42px] lg:text-[44px] font-bold leading-[1.15] text-[#D8F871] tabular-nums">
              {t.topPrefix}{' '}
              <AnimatedTopPct topPct={stats.income.areaTopPct} />
            </div>
            <div className="min-h-[28px] flex items-center gap-2 text-[14px] text-white/90">
              <CountryFlag code="kh" className="ring-white/25" />
              <span>{areaTargetLabel}</span>
            </div>
            <div className="pt-1">
              <MoneyBillsBar
                percent={stats.income.areaPercentile}
                currencySymbol={profile.currency === 'KHR' ? '៛' : '$'}
              />
            </div>
          </div>

          {/* Right: Worldwide */}
          <div className="flex flex-col gap-2.5 sm:gap-3 md:pl-8">
            <div className="text-[32px] sm:text-[42px] lg:text-[44px] font-bold leading-[1.15] text-[#D8F871] tabular-nums">
              {t.topPrefix} <AnimatedTopPct topPct={worldIncomeTopPct} />
            </div>
            <div className="min-h-[28px] flex items-center flex-wrap gap-2 text-[14px] text-white/90">
              <span className="inline-flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-white/75 shrink-0" />
                <span>{t.worldwide}</span>
              </span>
              <div className="relative inline-flex items-center">
                <select
                  aria-label="របៀបប្រៀបធៀបប្រាក់ចំណូលសកល"
                  value={globalMode}
                  onChange={(e) =>
                    setGlobalMode(e.target.value as GlobalIncomeMode)
                  }
                  className="appearance-none bg-white/10 hover:bg-white/16 border border-white/20 rounded-[8px] pl-2.5 pr-7 py-1.5 sm:py-1 text-[13px] sm:text-[12px] font-medium text-white/95 outline-none cursor-pointer transition-colors"
                >
                  <option value="ppp" className="text-[#181816] bg-white">
                    {t.priceAdjusted}
                  </option>
                  <option value="nominal" className="text-[#181816] bg-white">
                    {t.nominal}
                  </option>
                </select>
                <ChevronDown className="pointer-events-none w-3.5 h-3.5 text-white/80 absolute right-2" />
              </div>
            </div>
            <div className="pt-1">
              <MoneyBillsBar
                percent={worldIncomePercentile}
                currencySymbol="$"
              />
            </div>
          </div>
        </div>

        {/* Footer insight bar */}
        <div className="pt-4 border-t border-white/12 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-[13px]">
          <p className="text-white/85 leading-relaxed">
            <span className="font-bold text-[#D8F871] tabular-nums">
              {stats.income.multipleOfMedian}×
            </span>{' '}
            {t.medianPayPrefix}{' '}
            <span className="font-semibold text-[#D8F871] tabular-nums">
              {medianDisplay}/{t.monthUnit}
            </span>{' '}
            <span className="text-white/70">
              · {t.forAgeGroup} {stats.ageBucket}
            </span>
          </p>
          <button
            type="button"
            onClick={() => onOpenDetails('income')}
            className="group inline-flex items-center gap-0.5 min-h-[36px] sm:min-h-0 py-1 sm:py-0 text-[13px] font-semibold text-white/90 hover:text-[#D8F871] transition-colors duration-[var(--duration-quick)] ease-[var(--ease-smooth-out)] cursor-pointer whitespace-nowrap shrink-0 ml-auto"
          >
            <span>{t.details}</span>
            <ChevronRight className="w-4 h-4 motion-hover-nudge" />
          </button>
        </div>
      </section>

      {/* 2. HEIGHT & WEIGHT ROW (Pixel-aligned internal baselines) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch">
        {/* HEIGHT — Soft Lavender */}
        <section className="rounded-[20px] sm:rounded-[24px] bg-[#E5E0FF] text-[#221A4E] p-5 sm:p-7 flex flex-col justify-between gap-4 sm:gap-5">
          <div className="flex flex-col gap-3 sm:gap-3.5">
            <div className="flex items-center gap-2 text-[#2F2566]">
              <Ruler className="w-[18px] h-[18px] shrink-0" />
              <h2 className="text-[16px] font-semibold">{t.heightTitle}</h2>
            </div>

            <div className="flex flex-col gap-1">
              <div className="text-[30px] sm:text-[38px] font-bold leading-[1.15] text-[#221A4E] tabular-nums">
                {t.topPrefix}{' '}
                <AnimatedTopPct topPct={stats.height.localTopPct} />
              </div>
              <p className="flex items-center gap-2 text-[14px] text-[#352C68]">
                <CountryFlag code="kh" />
                <span>{t.ofSexInCambodia(profile.sex)}</span>
              </p>
            </div>

            <div className="h-9 flex items-center">
              <RulerBar percent={stats.height.localPercentile} />
            </div>

            <div className="flex items-center justify-between text-[14px] text-[#352C68]">
              <span className="inline-flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-[#523FA8]" />
                <span>{t.worldwide}</span>
              </span>
              <span className="font-bold text-[#221A4E] tabular-nums">
                {t.topPrefix} {formatTopPct(stats.height.worldTopPct)}
              </span>
            </div>
          </div>

          <div className="pt-3.5 sm:pt-4 border-t border-[#221A4E]/10 flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-3 gap-y-1.5 text-[13px]">
            <p className="text-[#3C336E] leading-relaxed">
              {Math.abs(stats.height.diffFromMeanCm) >= 0.4 && (
                <span className="font-bold text-[#4C38A3] tabular-nums">
                  {heightDiffAbs} {t.heightUnitCm}{' '}
                </span>
              )}
              {heightRelation} {t.theAverageOf}{' '}
              <span className="font-semibold text-[#221A4E] tabular-nums">
                {stats.height.localMeanCm} {t.heightUnitCm}
              </span>
            </p>
            <button
              type="button"
              onClick={() => onOpenDetails('height')}
              className="group inline-flex items-center gap-0.5 min-h-[36px] sm:min-h-0 py-1 sm:py-0 font-semibold text-[#221A4E] hover:text-[#523FA8] transition-colors duration-[var(--duration-quick)] ease-[var(--ease-smooth-out)] cursor-pointer whitespace-nowrap shrink-0 ml-auto"
            >
              <span>{t.details}</span>
              <ChevronRight className="w-4 h-4 motion-hover-nudge" />
            </button>
          </div>
        </section>

        {/* WEIGHT — Soft Ice Sky Blue */}
        <section className="rounded-[20px] sm:rounded-[24px] bg-[#DCF0F9] text-[#173549] p-5 sm:p-7 flex flex-col justify-between gap-4 sm:gap-5">
          <div className="flex flex-col gap-3 sm:gap-3.5">
            <div className="flex items-center gap-2 text-[#1E445D]">
              <Dumbbell className="w-[18px] h-[18px] shrink-0" />
              <h2 className="text-[16px] font-semibold">{t.weightTitle}</h2>
            </div>

            <div className="flex flex-col gap-1">
              <div className="text-[30px] sm:text-[38px] font-bold leading-[1.15] text-[#173549] tabular-nums">
                {t.topPrefix} <AnimatedTopPct topPct={stats.bmi.localTopPct} />
              </div>
              <p className="flex items-center gap-2 text-[14px] text-[#284E67]">
                <CountryFlag code="kh" />
                <span>{t.ofSexByBmi(profile.sex)}</span>
              </p>
            </div>

            <div className="h-9 flex items-center">
              <BarbellBar percent={stats.bmi.localPercentile} />
            </div>

            <div className="flex items-center justify-between text-[14px] text-[#284E67]">
              <span className="inline-flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-[#275B7A]" />
                <span>{t.worldwide}</span>
              </span>
              <span className="font-bold text-[#173549] tabular-nums">
                {t.topPrefix} {formatTopPct(stats.bmi.worldTopPct)}
              </span>
            </div>
          </div>

          <div className="pt-3.5 sm:pt-4 border-t border-[#173549]/10 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 text-[13px]">
            {/* One line by design: when the sentence and the button don't fit
                side by side, the button wraps below instead of the text. */}
            <p className="truncate text-[#274B63] leading-relaxed">
              {t.bmiLabel}{' '}
              <span className="font-bold text-[#1C5577] tabular-nums">
                {stats.bmi.value}
              </span>{' '}
              ({t.bmiCategories[stats.bmi.category]}) · {t.estimatedMedianOf}{' '}
              <span className="font-semibold text-[#173549] tabular-nums">
                {stats.bmi.localMean}
              </span>
            </p>
            <button
              type="button"
              onClick={() => onOpenDetails('weight')}
              className="group inline-flex items-center gap-0.5 min-h-[36px] sm:min-h-0 py-1 sm:py-0 font-semibold text-[#173549] hover:text-[#275B7A] transition-colors duration-[var(--duration-quick)] ease-[var(--ease-smooth-out)] cursor-pointer whitespace-nowrap shrink-0 ml-auto"
            >
              <span>{t.details}</span>
              <ChevronRight className="w-4 h-4 motion-hover-nudge" />
            </button>
          </div>
        </section>
      </div>

      {/* 3. RELATIONSHIPS & FAMILY CARD — Warm Apricot Peach */}
      <section className="rounded-[20px] sm:rounded-[24px] bg-[#FCE7D2] text-[#431F0D] p-5 sm:p-7 flex flex-col gap-4 sm:gap-5">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <div className="flex items-center gap-2 text-[#522813]">
            <Heart className="w-[18px] h-[18px] shrink-0" />
            <h2 className="text-[16px] font-semibold">
              {t.relationshipsTitle}
            </h2>
          </div>
          <span className="text-[12.5px] text-[#845034] whitespace-nowrap">
            {t.sexOptions[profile.sex]} · {t.forAgeGroup} {stats.ageBucket}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-center">
          {/* Left hero stat + hearts bar */}
          <div className="flex flex-col gap-3 pb-5 border-b border-[#431F0D]/12 md:pb-0 md:border-b-0 md:pr-6 md:border-r">
            <div className="flex flex-col gap-1">
              <div className="text-[32px] sm:text-[42px] lg:text-[44px] font-bold leading-[1.15] text-[#431F0D] tabular-nums">
                <AnimatedPercent value={stats.relationships.selectedPct} />
              </div>
              <p className="text-[14px] text-[#6A3920]">
                {marriageHeadlineSub}
              </p>
            </div>
            <div className="pt-1">
              <HeartsBar percent={stats.relationships.selectedPct} />
            </div>
          </div>

          {/* Right breakdown table */}
          <div className="flex flex-col gap-2.5 text-[14px]">
            {(
              [
                ['never', stats.relationships.breakdown.never],
                ['now', stats.relationships.breakdown.now],
                ['before', stats.relationships.breakdown.before],
              ] as const
            ).map(([statusKey, pct]) => {
              const isSelected = profile.marriage === statusKey;
              return (
                <div
                  key={statusKey}
                  className={`flex items-center justify-between gap-3 transition-colors duration-[var(--duration-quick)] ease-[var(--ease-smooth-out)] ${
                    isSelected
                      ? 'font-bold text-[#431F0D]'
                      : 'text-[#75452B]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Heart
                      key={isSelected ? `${statusKey}-active` : `${statusKey}-idle`}
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isSelected ? 'animate-check-pop' : ''
                      }`}
                      fill={isSelected ? '#C85729' : 'none'}
                      stroke={isSelected ? '#C85729' : '#A77456'}
                    />
                    <span>{t.marriageFull[statusKey]}</span>
                  </span>
                  <span className="tabular-nums">{pct.toFixed(1)}%</span>
                </div>
              );
            })}
            <p className="pt-1 text-[12.5px] text-[#7D4D33]">
              {t.childrenNote(
                stats.relationships.selectedChildrenPct,
                profile.children,
                stats.ageBucket
              )}
            </p>
          </div>
        </div>

        <div className="pt-3.5 sm:pt-4 border-t border-[#431F0D]/10 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-[13px]">
          <p className="text-[#693A21] leading-relaxed">
            {t.marriageFooter(
              stats.relationships.breakdown.now,
              profile.sex,
              stats.ageBucket,
              profile.area,
              stats.relationships.medianFirstMarriageAge
            )}
          </p>
          <button
            type="button"
            onClick={() => onOpenDetails('relationships')}
            className="group inline-flex items-center gap-0.5 min-h-[36px] sm:min-h-0 py-1 sm:py-0 font-semibold text-[#431F0D] hover:text-[#C85729] transition-colors duration-[var(--duration-quick)] ease-[var(--ease-smooth-out)] cursor-pointer whitespace-nowrap shrink-0 ml-auto"
          >
            <span>{t.details}</span>
            <ChevronRight className="w-4 h-4 motion-hover-nudge" />
          </button>
        </div>
      </section>

      {/* 4. CAMBODIA-SPECIFIC PERSPECTIVE ROW: Education & Everyday Assets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch">
        {/* EDUCATION — Soft Botanical Sage */}
        <section className="rounded-[20px] sm:rounded-[24px] bg-[#E3F1E6] text-[#173B23] p-5 sm:p-7 flex flex-col justify-between gap-4 sm:gap-5">
          <div className="flex flex-col gap-3 sm:gap-3.5">
            <div className="flex items-center gap-2 text-[#1D4C2D]">
              <GraduationCap className="w-[18px] h-[18px] shrink-0" />
              <h2 className="text-[16px] font-semibold">{t.educationTitle}</h2>
            </div>

            <div className="flex flex-col gap-1">
              <div className="text-[30px] sm:text-[38px] font-bold leading-[1.15] text-[#173B23] tabular-nums">
                {profile.education === 'primary_or_less' ? (
                  <AnimatedPercent value={stats.education.selectedPct} />
                ) : (
                  <>
                    {t.topPrefix}{' '}
                    <AnimatedTopPct topPct={stats.education.atOrAbovePct} />
                  </>
                )}
              </div>
              <p className="text-[14px] text-[#2A583A]">
                {t.educationRankSub(profile.education, profile.area)}
              </p>
            </div>

            <div className="pt-1">
              <SegmentedMeter
                percent={
                  profile.education === 'primary_or_less'
                    ? stats.education.selectedPct
                    : 100 - stats.education.atOrAbovePct
                }
                trackColor="#C6DFCC"
                fillColor="#276B3F"
              />
            </div>
          </div>

          <div className="pt-3.5 sm:pt-4 border-t border-[#173B23]/10 flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-3 gap-y-1.5 text-[13px]">
            <p className="text-[#295538] leading-relaxed">
              {profile.education === 'primary_or_less'
                ? t.educationPrimaryNote(stats.education.selectedPct)
                : t.educationHigherThan(stats.education.higherThanPct, profile.area)}
            </p>
            <button
              type="button"
              onClick={() => onOpenDetails('education')}
              className="group inline-flex items-center gap-0.5 min-h-[36px] sm:min-h-0 py-1 sm:py-0 font-semibold text-[#173B23] hover:text-[#276B3F] transition-colors duration-[var(--duration-quick)] ease-[var(--ease-smooth-out)] cursor-pointer whitespace-nowrap shrink-0 ml-auto"
            >
              <span>{t.details}</span>
              <ChevronRight className="w-4 h-4 motion-hover-nudge" />
            </button>
          </div>
        </section>

        {/* EVERYDAY ASSETS — Soft Warm Sand */}
        <section className="rounded-[20px] sm:rounded-[24px] bg-[#F5EEDD] text-[#3B2D14] p-5 sm:p-7 flex flex-col justify-between gap-4 sm:gap-5">
          <div className="flex flex-col gap-3 sm:gap-3.5">
            <div className="flex items-center gap-2 text-[#4E3C1C]">
              <Laptop className="w-[18px] h-[18px] shrink-0" />
              <h2 className="text-[16px] font-semibold">{t.assetsTitle}</h2>
            </div>

            <div className="flex flex-col gap-1">
              <div className="text-[30px] sm:text-[38px] font-bold leading-[1.15] text-[#3B2D14] tabular-nums">
                {rarestAsset ? (
                  <AnimatedPercent value={rarestAsset.pct} />
                ) : (
                  '—'
                )}
              </div>
              <p className="text-[14px] text-[#5E4A25]">
                {rarestAsset
                  ? t.assetsRarestSub(rarestAsset.key, rarestAsset.pct, profile.area)
                  : t.assetsNoneSub}
              </p>
            </div>

            <div className="pt-1">
              <SegmentedMeter
                percent={rarestAsset ? 100 - rarestAsset.pct : 0}
                trackColor="#E3D6BC"
                fillColor="#8C6523"
              />
            </div>
          </div>

          <div className="pt-3.5 sm:pt-4 border-t border-[#3B2D14]/10 flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-3 gap-y-1.5 text-[13px]">
            <p className="text-[#624E2A] leading-relaxed">
              {profile.assets.length > 0
                ? profile.assets
                    .map(
                      (k: AssetKey) =>
                        `${t.assetsOptions[k]} (${stats.assets.areaRates[k]}%)`
                    )
                    .slice(0, 2)
                    .join(' · ')
                : t.assetsFootnote}
            </p>
            <button
              type="button"
              onClick={() => onOpenDetails('assets')}
              className="group inline-flex items-center gap-0.5 min-h-[36px] sm:min-h-0 py-1 sm:py-0 font-semibold text-[#3B2D14] hover:text-[#8C6523] transition-colors duration-[var(--duration-quick)] ease-[var(--ease-smooth-out)] cursor-pointer whitespace-nowrap shrink-0 ml-auto"
            >
              <span>{t.details}</span>
              <ChevronRight className="w-4 h-4 motion-hover-nudge" />
            </button>
          </div>
        </section>
      </div>

      {/* 5. REGIONAL ASEAN NEIGHBOR COMPARISON */}
      <section
        id="regional"
        className="rounded-[20px] sm:rounded-[24px] bg-white border border-[#E7E7E2] p-5 sm:p-7 flex flex-col gap-4 sm:gap-5"
      >
        <div className="flex flex-col gap-1">
          <h2 className="text-[16.5px] sm:text-[17px] font-bold text-[#181816]">
            {t.regionalTitle}
          </h2>
          <p className="text-[13px] text-[#616159]">{t.regionalSubtitle}</p>
        </div>

        <div className="grid grid-cols-2 xl:grid-cols-4 gap-2.5 sm:gap-3.5">
          {stats.income.regionalPeers.map((peer) => (
            <div
              key={peer.id}
              className="group relative overflow-hidden rounded-[14px] sm:rounded-[16px] bg-[#F7F7F4] border border-[#EAEAE3] p-3.5 sm:p-4 flex flex-col gap-2.5 sm:gap-3"
            >
              <img
                src={getFlagSvgUrl(peer.code)}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                crossOrigin="anonymous"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
                className="pointer-events-none select-none absolute top-0 right-0 w-[78%] sm:w-[74%] h-[80%] object-cover object-center regional-flag-bg"
              />

              <span className="relative z-10 inline-flex items-center gap-1.5 sm:gap-2 text-[13px] sm:text-[14px] font-semibold text-[#181816] min-w-0">
                <CountryFlag code={peer.code} size="md" />
                <span className="truncate">{t.regionalCountryNames[peer.id] || peer.id}</span>
              </span>

              <div className="relative z-10 text-[19px] sm:text-[24px] font-bold text-[#133424] leading-[1.2] tabular-nums">
                {t.topPrefix} <AnimatedTopPct topPct={peer.topPct} />
              </div>

              <div className="relative z-10 h-1.5 w-full rounded-full bg-[#E3E4DC]/90 overflow-hidden">
                <div
                  className="h-full w-full bg-[#245C3C] motion-bar-fill"
                  style={{
                    transform: `scaleX(${Math.min(1, Math.max(0.04, peer.percentile / 100))})`,
                  }}
                />
              </div>

              <div className="group/median relative z-10 flex flex-col gap-0.5 text-[11.5px] sm:text-[12px] text-[#64645C] tabular-nums">
                <span className="truncate">
                  {t.regionalEquivLabel} {formatUsd(peer.equivalentLocalUsd)}/
                  {t.monthUnit}
                </span>
                <span className="text-[#7D7D74] truncate">
                  <button
                    type="button"
                    aria-describedby={`median-tip-${peer.id}`}
                    aria-expanded={openMedianTip === peer.id}
                    onClick={() =>
                      setOpenMedianTip((cur) => (cur === peer.id ? null : peer.id))
                    }
                    onBlur={() => setOpenMedianTip((cur) => (cur === peer.id ? null : cur))}
                    className="cursor-help underline decoration-dotted decoration-[#A8A89E] underline-offset-[3px] rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#245C3C]/40"
                  >
                    {t.regionalMedianLabel}
                  </button>{' '}
                  {formatUsd(peer.medianUsd)}/{t.monthUnit}
                </span>
                <span
                  id={`median-tip-${peer.id}`}
                  role="tooltip"
                  className={`pointer-events-none absolute left-0 right-0 bottom-full mb-1.5 rounded-[10px] bg-[#181816] px-2.5 py-1.5 text-[11.5px] leading-[1.5] text-white shadow-lg transition-opacity duration-150 group-has-[button:hover]/median:opacity-100 ${
                    openMedianTip === peer.id ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {t.regionalMedianTooltip}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
});
