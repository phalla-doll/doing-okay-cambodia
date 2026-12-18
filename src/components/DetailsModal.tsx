import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import {
  type AssetKey,
  type ComputedPerspective,
  type UserProfile,
  formatKhr,
  formatTopPct,
  formatUsd,
  statsData,
} from '../lib/stats';
import type { Translations } from '../lib/i18n';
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
  useEffect(() => {
    if (!topic) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [topic, onClose]);

  if (!topic) return null;

  const renderContent = () => {
    switch (topic) {
      case 'income':
        return (
          <div className="flex flex-col gap-5">
            <div>
              <h3 className="text-[20px] font-bold text-[#181816]">
                {t.incomeModal.title}
              </h3>
              <p className="text-[13px] text-[#606058] mt-1">
                {t.incomeModal.subtitle}
              </p>
            </div>

            <div className="rounded-[16px] bg-[#F7F7F4] p-4 border border-[#EBEBE4]">
              <DistributionCurveSvg
                userPercentile={stats.income.areaPercentile}
                skewed
                accentColor="#173324"
                fillTint="#C8E89A"
                youLabel={`${t.youMarker} (${t.topPrefix} ${formatTopPct(stats.income.areaTopPct)})`}
                medianLabel={t.medianMarker}
              />
            </div>

            {/* Area comparison row */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: t.incomeModal.nationalRank, top: stats.income.nationalTopPct },
                { label: t.incomeModal.urbanRank, top: stats.income.urbanTopPct },
                { label: t.incomeModal.ruralRank, top: stats.income.ruralTopPct },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-[14px] bg-[#F7F7F4] p-3.5 border border-[#EAEAE3]"
                >
                  <div className="text-[12px] text-[#62625A] truncate">
                    {item.label}
                  </div>
                  <div className="text-[20px] font-bold text-[#173324] mt-1 tabular-nums">
                    {t.topPrefix} {formatTopPct(item.top)}
                  </div>
                </div>
              ))}
            </div>

            {/* 2026 Cambodian Wage Benchmarks */}
            <div className="flex flex-col gap-2">
              <h4 className="text-[13px] font-semibold text-[#232320]">
                {t.incomeModal.benchmarksTitle}
              </h4>
              <div className="divide-y divide-[#EFEFEA] border-y border-[#EFEFEA] text-[13px]">
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <span className="text-[#4F4F48]">{t.incomeModal.minWageLabel}</span>
                  <span className="font-semibold text-[#181816] tabular-nums whitespace-nowrap">
                    $210 · {formatKhr(210 * 4050)}
                  </span>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <span className="text-[#4F4F48]">{t.incomeModal.nationalMedianLabel}</span>
                  <span className="font-semibold text-[#181816] tabular-nums whitespace-nowrap">
                    ~$225 · {formatKhr(225 * 4050)}
                  </span>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <span className="text-[#4F4F48]">{t.incomeModal.taxThresholdLabel}</span>
                  <span className="font-semibold text-[#181816] tabular-nums whitespace-nowrap">
                    1,500,000 ៛ (~$370)
                  </span>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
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
              {t.sourceLabel}: {statsData.meta.sources.income.name} (
              {statsData.meta.sources.income.year})
            </p>
          </div>
        );

      case 'height':
        return (
          <div className="flex flex-col gap-5">
            <div>
              <h3 className="text-[20px] font-bold text-[#181816]">
                {t.heightModal.title}
              </h3>
              <p className="text-[13px] text-[#606058] mt-1">
                {t.heightModal.subtitle}
              </p>
            </div>

            <div className="rounded-[16px] bg-[#F5F3FF] p-4 border border-[#E5E0FF]">
              <DistributionCurveSvg
                userPercentile={stats.height.localPercentile}
                accentColor="#4C38A3"
                fillTint="#D1C7FA"
                youLabel={`${t.youMarker} (${profile.heightCm} cm)`}
                medianLabel={`${stats.height.localMeanCm} cm`}
              />
            </div>

            <div className="grid grid-cols-2 gap-3 text-[13px]">
              <div className="rounded-[14px] bg-[#F7F7F4] p-3.5 border border-[#EAEAE3]">
                <div className="text-[#62625A]">{t.heightModal.tallerThanCambodia}</div>
                <div className="text-[22px] font-bold text-[#221A4E] mt-1 tabular-nums">
                  {stats.height.localPercentile.toFixed(1)}%
                </div>
                <div className="text-[12px] text-[#6E6E66] mt-0.5 tabular-nums">
                  {t.heightModal.cambodiaAvg}: {stats.height.localMeanCm} cm
                </div>
              </div>
              <div className="rounded-[14px] bg-[#F7F7F4] p-3.5 border border-[#EAEAE3]">
                <div className="text-[#62625A]">{t.heightModal.tallerThanWorld}</div>
                <div className="text-[22px] font-bold text-[#221A4E] mt-1 tabular-nums">
                  {stats.height.worldPercentile.toFixed(1)}%
                </div>
                <div className="text-[12px] text-[#6E6E66] mt-0.5 tabular-nums">
                  {t.heightModal.worldAvg}:{' '}
                  {statsData.anthropometrics.heightCm.worldwide[profile.sex].mean} cm
                </div>
              </div>
            </div>

            <p className="text-[12px] text-[#75756D]">
              {t.sourceLabel}: {statsData.meta.sources.health.name} ·{' '}
              {statsData.meta.sources.global.name}
            </p>
          </div>
        );

      case 'weight':
        return (
          <div className="flex flex-col gap-5">
            <div>
              <h3 className="text-[20px] font-bold text-[#181816]">
                {t.weightModal.title}
              </h3>
              <p className="text-[13px] text-[#606058] mt-1">
                {t.weightModal.subtitle}
              </p>
            </div>

            <div className="rounded-[16px] bg-[#EFF8FC] p-4 border border-[#D4EBF7]">
              <DistributionCurveSvg
                userPercentile={stats.bmi.localPercentile}
                accentColor="#1F5678"
                fillTint="#B8DEF0"
                youLabel={`${t.youMarker} (BMI ${stats.bmi.value})`}
                medianLabel={`BMI ${stats.bmi.localMean}`}
              />
            </div>

            <div className="flex flex-col gap-2">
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
          </div>
        );

      case 'relationships':
        return (
          <div className="flex flex-col gap-5">
            <div>
              <h3 className="text-[20px] font-bold text-[#181816]">
                {t.relationshipsModal.title}
              </h3>
              <p className="text-[13px] text-[#606058] mt-1">
                {t.relationshipsModal.subtitle}
              </p>
            </div>

            <div className="rounded-[16px] bg-[#FEF4EA] border border-[#F5D8BC] p-4 flex items-center justify-between gap-4">
              <span className="text-[13px] font-medium text-[#5A301B]">
                {t.relationshipsModal.medianFirstMarriage} ({t.areaShort[profile.area]})
              </span>
              <span className="text-[22px] font-bold text-[#431F0D] tabular-nums">
                {stats.relationships.medianFirstMarriageAge} {t.years}
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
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
                <div key={key} className="flex flex-col gap-1">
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
                      className="h-full rounded-full bg-[#C85729]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[12px] text-[#75756D]">
              {t.sourceLabel}: {statsData.meta.sources.demographics.name} (
              {statsData.meta.sources.demographics.year})
            </p>
          </div>
        );

      case 'education':
        return (
          <div className="flex flex-col gap-5">
            <div>
              <h3 className="text-[20px] font-bold text-[#181816]">
                {t.educationModal.title}
              </h3>
              <p className="text-[13px] text-[#606058] mt-1">
                {t.educationModal.subtitle}
              </p>
            </div>

            <div className="flex flex-col gap-3">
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
                      className="h-full rounded-full bg-[#276B3F]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[13px] text-[#355A42] bg-[#EDF6EF] rounded-[14px] p-4 leading-relaxed">
              {t.educationModal.insight}
            </p>

            <p className="text-[12px] text-[#75756D]">
              {t.sourceLabel}: {statsData.meta.sources.health.name}
            </p>
          </div>
        );

      case 'assets':
        return (
          <div className="flex flex-col gap-5">
            <div>
              <h3 className="text-[20px] font-bold text-[#181816]">
                {t.assetsModal.title}
              </h3>
              <p className="text-[13px] text-[#606058] mt-1">
                {t.assetsModal.subtitle} ({t.areaShort[profile.area]})
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {ASSET_KEYS.map((key) => {
                const pct = stats.assets.areaRates[key];
                const hasIt = profile.assets.includes(key);
                return (
                  <div key={key} className="flex flex-col gap-1">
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
                        className={`h-full rounded-full ${
                          hasIt ? 'bg-[#8C6523]' : 'bg-[#CFC5B0]'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="text-[12px] text-[#75756D]">
              {t.sourceLabel}: {statsData.meta.sources.health.name} ·{' '}
              {formatUsd(stats.monthlyUsd)}/mo
            </p>
          </div>
        );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-[540px] max-h-[88vh] overflow-y-auto bg-white rounded-[24px] border border-[#E5E5DF] p-6 sm:p-7 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-end -mt-1 -mr-1 mb-1">
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="p-2 rounded-full text-[#5E5E56] hover:text-[#181816] hover:bg-[#F2F2EE] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        {renderContent()}
      </div>
    </div>
  );
};
