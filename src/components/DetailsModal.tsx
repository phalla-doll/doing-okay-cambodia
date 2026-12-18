import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  type AssetKey,
  type ComputedPerspective,
  type UserProfile,
  KHR_PER_USD,
  MIN_WAGE_USD,
  formatKhr,
  formatTopPct,
  statsData,
} from '../lib/stats';
import type { Translations } from '../lib/i18n';
import { useModalTransition } from '../lib/useModalTransition';
import type { DetailModalTopic } from './PerspectiveCards';
import { DistributionCurveSvg } from './VisualBars';

interface DetailsModalProps {
  topic: DetailModalTopic | null;
  onClose: () => void;
  profile: UserProfile;
  stats: ComputedPerspective;
  t: Translations;
}

const ASSET_KEYS: AssetKey[] = [
  'smartphone',
  'motorbike',
  'land',
  'car',
  'laptop',
];

export const DetailsModal: React.FC<DetailsModalProps> = ({
  topic,
  onClose,
  profile,
  stats,
  t,
}) => {
  const [renderedTopic, setRenderedTopic] = useState<DetailModalTopic | null>(topic);
  const { mounted, backdropState, modalState } = useModalTransition(Boolean(topic));

  useEffect(() => {
    if (topic) setRenderedTopic(topic);
  }, [topic]);

  useEffect(() => {
    if (!topic) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [topic, onClose]);

  if (!mounted || !renderedTopic) return null;

  const activeTopic = topic ?? renderedTopic;

  const getHeader = () => {
    switch (activeTopic) {
      case 'income':
        return { title: t.incomeModal.title, subtitle: t.incomeModal.subtitle };
      case 'height':
        return { title: t.heightModal.title, subtitle: t.heightModal.subtitle };
      case 'weight':
        return { title: t.weightModal.title, subtitle: t.weightModal.subtitle };
      case 'relationships':
        return {
          title: t.relationshipsModal.title,
          subtitle: t.relationshipsModal.subtitle,
        };
      case 'education':
        return {
          title: t.educationModal.title,
          subtitle: t.educationModal.subtitle,
        };
      case 'assets':
        return {
          title: t.assetsModal.title,
          subtitle: `${t.assetsModal.subtitle} (${t.areaShort[profile.area]})`,
        };
    }
  };

  const { title, subtitle } = getHeader();

  const renderBody = () => {
    switch (activeTopic) {
      case 'income':
        return (
          <>
            <div className="rounded-[16px] bg-[#F7F7F4] p-4 border border-[#EBEBE4]">
              <DistributionCurveSvg
                userPercentile={stats.income.areaPercentile}
                skewed
                accentColor="#133424"
                fillTint="#C8E89A"
                youLabel={`${t.youMarker} (${t.topPrefix} ${formatTopPct(stats.income.areaTopPct)})`}
                medianLabel={t.medianMarker}
              />
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {[
                { label: t.incomeModal.nationalRank, top: stats.income.nationalTopPct },
                { label: t.incomeModal.urbanRank, top: stats.income.urbanTopPct },
                { label: t.incomeModal.ruralRank, top: stats.income.ruralTopPct },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-[12px] sm:rounded-[14px] bg-[#F7F7F4] p-2.5 sm:p-3.5 border border-[#EAEAE3] min-w-0"
                >
                  <div className="text-[11.5px] sm:text-[12px] text-[#62625A] truncate">
                    {item.label}
                  </div>
                  <div className="text-[15px] sm:text-[20px] font-bold text-[#133424] mt-1 leading-snug tabular-nums">
                    {t.topPrefix} {formatTopPct(item.top)}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <h4 className="text-[13px] font-semibold text-[#232320]">
                {t.incomeModal.benchmarksTitle}
              </h4>
              <div className="divide-y divide-[#EFEFEA] border-y border-[#EFEFEA] text-[13px]">
                <div className="py-2.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-3 gap-y-0.5">
                  <span className="text-[#4F4F48]">{t.incomeModal.minWageLabel}</span>
                  <span className="font-semibold text-[#181816] tabular-nums whitespace-nowrap">
                    ${MIN_WAGE_USD} · {formatKhr(MIN_WAGE_USD * KHR_PER_USD)}
                  </span>
                </div>
                <div className="py-2.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-3 gap-y-0.5">
                  <span className="text-[#4F4F48]">{t.incomeModal.nationalMedianLabel}</span>
                  <span className="font-semibold text-[#181816] tabular-nums whitespace-nowrap">
                    ~$225 · {formatKhr(225 * 4050)}
                  </span>
                </div>
                <div className="py-2.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-3 gap-y-0.5">
                  <span className="text-[#4F4F48]">{t.incomeModal.taxThresholdLabel}</span>
                  <span className="font-semibold text-[#181816] tabular-nums whitespace-nowrap">
                    1,500,000 ៛ (~$370)
                  </span>
                </div>
                <div className="py-2.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-3 gap-y-0.5">
                  <span className="text-[#4F4F48]">{t.incomeModal.ppAvgLabel}</span>
                  <span className="font-semibold text-[#181816] tabular-nums whitespace-nowrap">
                    $370 – $500
                  </span>
                </div>
              </div>
              {profile.incomeScope === 'household' && (
                <p className="text-[12px] text-[#66665E] pt-1">
                  {t.incomeModal.householdNote}
                </p>
              )}
            </div>

            <p className="text-[12px] text-[#75756D]">
              {t.sourceLabel}៖ {t.sourceNames.income} (
              {statsData.meta.sources.income.year})
            </p>
          </>
        );

      case 'height':
        return (
          <>
            <div className="rounded-[16px] bg-[#F5F3FF] p-4 border border-[#E5E0FF]">
              <DistributionCurveSvg
                userPercentile={stats.height.localPercentile}
                accentColor="#4C38A3"
                fillTint="#D1C7FA"
                youLabel={`${t.youMarker} (${profile.heightCm} ${t.heightUnitCm})`}
                medianLabel={`${stats.height.localMeanCm} ${t.heightUnitCm}`}
              />
            </div>

            <div className="grid grid-cols-2 gap-3 text-[13px]">
              <div className="rounded-[14px] bg-[#F7F7F4] p-4 border border-[#EAEAE3]">
                <div className="text-[#62625A]">{t.heightModal.tallerThanCambodia}</div>
                <div className="text-[22px] font-bold text-[#221A4E] mt-1 leading-snug tabular-nums">
                  {stats.height.localPercentile.toFixed(1)}%
                </div>
                <div className="text-[12px] text-[#6E6E66] mt-0.5 tabular-nums">
                  {t.heightModal.cambodiaAvg}៖ {stats.height.localMeanCm}{' '}
                  {t.heightUnitCm}
                </div>
              </div>
              <div className="rounded-[14px] bg-[#F7F7F4] p-4 border border-[#EAEAE3]">
                <div className="text-[#62625A]">{t.heightModal.tallerThanWorld}</div>
                <div className="text-[22px] font-bold text-[#221A4E] mt-1 leading-snug tabular-nums">
                  {stats.height.worldPercentile.toFixed(1)}%
                </div>
                <div className="text-[12px] text-[#6E6E66] mt-0.5 tabular-nums">
                  {t.heightModal.worldAvg}៖{' '}
                  {statsData.anthropometrics.heightCm.worldwide[profile.sex].mean}{' '}
                  {t.heightUnitCm}
                </div>
              </div>
            </div>

            <p className="text-[12px] text-[#75756D]">
              {t.sourceLabel}៖ {t.sourceNames.health} · {t.sourceNames.global}
            </p>
          </>
        );

      case 'weight':
        return (
          <>
            <div className="rounded-[16px] bg-[#EFF8FC] p-4 border border-[#D4EBF7]">
              <DistributionCurveSvg
                userPercentile={stats.bmi.localPercentile}
                accentColor="#1F5678"
                fillTint="#B8DEF0"
                youLabel={`${t.youMarker} (${stats.bmi.value})`}
                medianLabel={`${t.medianMarker} ${stats.bmi.localMean}`}
              />
            </div>

            <div className="flex flex-col gap-2.5">
              <h4 className="text-[13px] font-semibold text-[#232320]">
                {t.weightModal.cdhsBreakdownTitle}
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-[12px]">
                {(
                  [
                    ['underweight', '< 18.5', statsData.anthropometrics.bmi.cdhsWomenBreakdown.underweight],
                    ['normal', '18.5–24.9', statsData.anthropometrics.bmi.cdhsWomenBreakdown.normal],
                    ['overweight', '25.0–29.9', statsData.anthropometrics.bmi.cdhsWomenBreakdown.overweight],
                    ['obese', '≥ 30.0', statsData.anthropometrics.bmi.cdhsWomenBreakdown.obese],
                  ] as const
                ).map(([cat, range, pct]) => (
                  <div
                    key={cat}
                    className={`rounded-[12px] p-3 border ${
                      stats.bmi.category === cat
                        ? 'bg-[#DCF0F9] border-[#78B5D4] text-[#173549]'
                        : 'bg-[#F7F7F4] border-[#EAEAE3] text-[#45453E]'
                    }`}
                  >
                    <div className="font-semibold">{t.bmiCategories[cat]}</div>
                    <div className="text-[11px] opacity-75 tabular-nums">{range}</div>
                    <div className="text-[16px] font-bold mt-1 tabular-nums">{pct}%</div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-[12px] text-[#64645C] leading-relaxed">
              {t.weightModal.disclaimer}
            </p>
          </>
        );

      case 'relationships':
        return (
          <>
            <div className="rounded-[16px] bg-[#FEF4EA] border border-[#F5D8BC] p-4 flex items-center justify-between gap-4">
              <span className="text-[13px] font-medium text-[#5A301B]">
                {t.relationshipsModal.medianFirstMarriage} ({t.areaShort[profile.area]})
              </span>
              <span className="text-[20px] font-bold text-[#431F0D] tabular-nums whitespace-nowrap">
                {stats.relationships.medianFirstMarriageAge} {t.years}
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <h4 className="text-[13px] font-semibold text-[#232320]">
                {t.relationshipsModal.childrenTitle} ({stats.ageBucket})
              </h4>
              {(
                [
                  ['none', stats.relationships.childrenBreakdown.none],
                  ['one_two', stats.relationships.childrenBreakdown.one_two],
                  ['three_plus', stats.relationships.childrenBreakdown.three_plus],
                ] as const
              ).map(([key, pct]) => (
                <div key={key} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-[13px]">
                    <span
                      className={
                        profile.children === key
                          ? 'font-bold text-[#431F0D]'
                          : 'text-[#55554E]'
                      }
                    >
                      {t.childrenOptions[key]}
                    </span>
                    <span className="font-semibold tabular-nums">{pct.toFixed(1)}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#EFECE6] overflow-hidden">
                    <div
                      className="h-full w-full rounded-full bg-[#C85729] motion-bar-fill"
                      style={{ transform: `scaleX(${Math.max(0, Math.min(1, pct / 100))})` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[12px] text-[#75756D]">
              {t.sourceLabel}៖ {t.sourceNames.demographics} (
              {statsData.meta.sources.demographics.year})
            </p>
          </>
        );

      case 'education':
        return (
          <>
            <div className="flex flex-col gap-3.5">
              {(
                [
                  ['primary_or_less', stats.education.breakdown.primary_or_less],
                  ['secondary', stats.education.breakdown.secondary],
                  ['bachelor_plus', stats.education.breakdown.bachelor_plus],
                ] as const
              ).map(([lvl, pct]) => (
                <div key={lvl} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-[14px]">
                    <span
                      className={
                        profile.education === lvl
                          ? 'font-bold text-[#173B23]'
                          : 'text-[#52524B]'
                      }
                    >
                      {t.educationOptions[lvl]}
                    </span>
                    <span className="font-semibold tabular-nums">{pct.toFixed(1)}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[#E9EFEA] overflow-hidden">
                    <div
                      className="h-full w-full rounded-full bg-[#276B3F] motion-bar-fill"
                      style={{ transform: `scaleX(${Math.max(0, Math.min(1, pct / 100))})` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[13px] text-[#355A42] bg-[#EDF6EF] rounded-[14px] p-4 leading-relaxed">
              {t.educationModal.insight}
            </p>

            <p className="text-[12px] text-[#75756D]">
              {t.sourceLabel}៖ {t.sourceNames.health}
            </p>
          </>
        );

      case 'assets':
        return (
          <>
            <div className="flex flex-col gap-3">
              {ASSET_KEYS.map((key) => {
                const pct = stats.assets.areaRates[key];
                const hasIt = profile.assets.includes(key);
                return (
                  <div key={key} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-[13px]">
                      <span
                        className={
                          hasIt ? 'font-bold text-[#3B2D14]' : 'text-[#62625A]'
                        }
                      >
                        {t.assetsOptions[key]}{' '}
                        <span className="font-normal text-[12px] text-[#7A7A72]">
                          · {hasIt ? t.assetsModal.owned : t.assetsModal.notSelected}
                        </span>
                      </span>
                      <span className="font-semibold tabular-nums">{pct.toFixed(1)}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#EFEBE0] overflow-hidden">
                      <div
                        className={`h-full w-full rounded-full motion-bar-fill ${
                          hasIt ? 'bg-[#8C6523]' : 'bg-[#CFC5B0]'
                        }`}
                        style={{ transform: `scaleX(${Math.max(0, Math.min(1, pct / 100))})` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="text-[12px] text-[#75756D]">
              {t.sourceLabel}៖ {t.sourceNames.health}
            </p>
          </>
        );
    }
  };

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
        className="w-full sm:max-w-[540px] max-h-[90dvh] sm:max-h-[88vh] overflow-y-auto overscroll-contain bg-white rounded-t-[24px] rounded-b-none sm:rounded-[24px] border-t sm:border border-[#E5E5DF] px-5 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-7 shadow-2xl flex flex-col gap-4 sm:gap-5 motion-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 rounded-full bg-[#D8D8D0] mx-auto sm:hidden shrink-0" aria-hidden="true" />
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-[18px] sm:text-[20px] font-bold text-[#181816] leading-snug">
              {title}
            </h3>
            <p className="text-[13px] text-[#606058] mt-1 leading-relaxed">
              {subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 flex items-center justify-center p-2 -mt-2 -mr-2 sm:-mt-1 rounded-full text-[#5E5E56] hover:text-[#181816] hover:bg-[#F2F2EE] motion-control cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        {renderBody()}
      </div>
    </div>
  );
};
