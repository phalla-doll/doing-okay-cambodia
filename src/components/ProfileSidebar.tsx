import React, { useEffect, useState } from 'react';
import {
  RotateCcw,
  Shuffle,
  Lock,
  ChevronDown,
  Share2,
  Check,
} from 'lucide-react';
import {
  type Area,
  type AssetKey,
  type ChildrenCount,
  type Currency,
  type EducationLevel,
  type IncomePeriod,
  type IncomeScope,
  type MarriageStatus,
  type Sex,
  type UserProfile,
  KHR_PER_USD,
  TAX_EXEMPT_KHR,
  cmToFeetInches,
  feetInchesToCm,
  formatKhr,
  formatUsd,
  kgToLb,
  lbToKg,
  toMonthlyUsd,
} from '../lib/stats';
import type { Translations } from '../lib/i18n';
import { CountryFlag } from './CountryFlag';

interface ProfileSidebarProps {
  profile: UserProfile;
  onChange: (next: UserProfile) => void;
  onReset: () => void;
  onRandomProfile: () => void;
  onOpenShare: () => void;
  activePresetLabel: string | null;
  t: Translations;
}

const ASSET_KEYS: AssetKey[] = [
  'smartphone',
  'motorbike',
  'laptop',
  'car',
  'land',
];

const KHMER_DIGITS = '០១២៣៤៥៦៧៨៩';

function normalizeNumericInput(raw: string, allowDecimal: boolean): string {
  // Convert Khmer numerals to ASCII and strip grouping commas/spaces
  let out = raw.replace(/[០-៩]/g, (ch) => String(KHMER_DIGITS.indexOf(ch)));
  out = out.replace(/[\s,]/g, '');
  if (allowDecimal) {
    // Allow digits and at most one decimal point
    const cleaned = out.replace(/[^0-9.]/g, '');
    const parts = cleaned.split('.');
    return parts.length > 2 ? `${parts[0]}.${parts.slice(1).join('')}` : cleaned;
  }
  return out.replace(/[^0-9]/g, '');
}

interface NumericFieldProps {
  id?: string;
  ariaLabel?: string;
  value: number;
  min: number;
  max: number;
  allowDecimal?: boolean;
  placeholder?: string;
  className?: string;
  onValueChange: (val: number) => void;
}

/**
 * Controlled numeric input that never clamps or rewrites mid-keystroke.
 * Updates live whenever the typed number is in-range, and clamps cleanly on blur/Enter.
 */
const NumericField: React.FC<NumericFieldProps> = ({
  id,
  ariaLabel,
  value,
  min,
  max,
  allowDecimal = false,
  placeholder,
  className = '',
  onValueChange,
}) => {
  const [draft, setDraft] = useState<string>(String(value));
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) {
      setDraft(String(value));
    }
  }, [value, focused]);

  const commit = (rawDraft: string) => {
    const parsed = allowDecimal ? parseFloat(rawDraft) : parseInt(rawDraft, 10);
    if (rawDraft.trim() === '' || Number.isNaN(parsed)) {
      setDraft(String(value));
      return;
    }
    const clamped = Math.min(max, Math.max(min, parsed));
    const rounded = allowDecimal ? Math.round(clamped * 10) / 10 : Math.round(clamped);
    onValueChange(rounded);
    setDraft(String(rounded));
  };

  return (
    <input
      id={id}
      aria-label={ariaLabel}
      type="text"
      inputMode={allowDecimal ? 'decimal' : 'numeric'}
      value={draft}
      placeholder={placeholder}
      onFocus={(e) => {
        setFocused(true);
        e.currentTarget.select();
      }}
      onChange={(e) => {
        const cleaned = normalizeNumericInput(e.target.value, allowDecimal);
        setDraft(cleaned);
        if (cleaned === '' || cleaned === '.') {
          if (min === 0) onValueChange(0);
          return;
        }
        const parsed = allowDecimal ? parseFloat(cleaned) : parseInt(cleaned, 10);
        if (!Number.isNaN(parsed) && parsed >= min && parsed <= max) {
          onValueChange(allowDecimal ? Math.round(parsed * 10) / 10 : parsed);
        }
      }}
      onBlur={() => {
        setFocused(false);
        commit(draft);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          commit(draft);
          e.currentTarget.blur();
        }
      }}
      className={className}
    />
  );
};

export const ProfileSidebar: React.FC<ProfileSidebarProps> = ({
  profile,
  onChange,
  onReset,
  onRandomProfile,
  onOpenShare,
  activePresetLabel,
  t,
}) => {
  const [heightUnit, setHeightUnit] = useState<'cm' | 'ft'>('cm');
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lb'>('kg');

  const update = <K extends keyof UserProfile>(key: K, value: UserProfile[K]) => {
    onChange({ ...profile, [key]: value });
  };

  const handleCurrencyChange = (nextCurrency: Currency) => {
    if (nextCurrency === profile.currency) return;
    const converted =
      nextCurrency === 'KHR'
        ? Math.round((profile.incomeAmount * KHR_PER_USD) / 10000) * 10000
        : Math.round(profile.incomeAmount / KHR_PER_USD);
    onChange({
      ...profile,
      currency: nextCurrency,
      incomeAmount: converted,
    });
  };

  const handlePeriodChange = (nextPeriod: IncomePeriod) => {
    if (nextPeriod === profile.period) return;
    const converted =
      nextPeriod === 'yearly'
        ? Math.round(profile.incomeAmount * 12)
        : Math.round(profile.incomeAmount / 12);
    onChange({
      ...profile,
      period: nextPeriod,
      incomeAmount: converted,
    });
  };

  const toggleAsset = (asset: AssetKey) => {
    const exists = profile.assets.includes(asset);
    const nextAssets = exists
      ? profile.assets.filter((a) => a !== asset)
      : [...profile.assets, asset];
    update('assets', nextAssets);
  };

  const monthlyUsd = toMonthlyUsd(
    profile.incomeAmount,
    profile.currency,
    profile.period
  );
  const monthlyKhr = Math.round(monthlyUsd * KHR_PER_USD);
  const aboveTaxExempt = monthlyKhr >= TAX_EXEMPT_KHR;

  const { feet, inches } = cmToFeetInches(profile.heightCm);
  const weightLb = kgToLb(profile.weightKg);

  return (
    <aside className="bg-white rounded-[24px] border border-[#E7E7E2] p-6 flex flex-col gap-5 h-fit lg:sticky lg:top-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-[22px] font-bold tracking-[-0.02em] text-[#181816]">
          {t.aboutYou}
        </h1>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5A5A53] hover:text-[#181816] transition-colors cursor-pointer py-1 px-2 -mr-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173324] whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t.reset}</span>
        </button>
      </div>

      {/* Location / Area comparison */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="area-select"
          className="text-[13px] font-semibold text-[#232320]"
        >
          {t.locationLabel}
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 flex items-center">
            <CountryFlag code="kh" size="md" />
          </span>
          <select
            id="area-select"
            value={profile.area}
            onChange={(e) => update('area', e.target.value as Area)}
            className="w-full appearance-none bg-white border border-[#DCDCD5] hover:border-[#BEBEB4] focus:border-[#173324] rounded-[12px] pl-11 pr-9 py-2.5 text-[14px] font-medium text-[#181816] outline-none transition-colors cursor-pointer"
          >
            <option value="national">{t.areaLong.national}</option>
            <option value="urban">{t.areaLong.urban}</option>
            <option value="rural">{t.areaLong.rural}</option>
          </select>
          <ChevronDown className="pointer-events-none w-4 h-4 text-[#6B6B63] absolute right-3.5 top-1/2 -translate-y-1/2" />
        </div>
        {/* Quick area switcher segmented buttons */}
        <div
          className="grid grid-cols-3 gap-1 p-1 bg-[#F2F2EE] rounded-[10px]"
          role="group"
          aria-label={t.locationLabel}
        >
          {(['national', 'urban', 'rural'] as Area[]).map((areaKey) => {
            const active = profile.area === areaKey;
            return (
              <button
                key={areaKey}
                type="button"
                onClick={() => update('area', areaKey)}
                className={`py-1.5 px-2 text-[12px] font-medium rounded-[7px] transition-all cursor-pointer truncate ${
                  active
                    ? 'bg-white text-[#181816] shadow-xs'
                    : 'text-[#5C5C55] hover:text-[#181816]'
                }`}
              >
                {t.areaShort[areaKey]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Age & Sex */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="age-input"
            className="text-[13px] font-semibold text-[#232320]"
          >
            {t.age}
          </label>
          <div className="flex items-center border border-[#DCDCD5] focus-within:border-[#173324] rounded-[12px] px-3.5 py-2.5 bg-white transition-colors">
            <NumericField
              id="age-input"
              value={profile.age}
              min={15}
              max={90}
              onValueChange={(v) => update('age', v)}
              className="w-full text-[15px] font-medium text-[#181816] bg-transparent outline-none tabular-nums"
            />
            <span className="text-[13px] text-[#7A7A72] ml-1.5 whitespace-nowrap shrink-0">
              {t.years}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="sex-select"
            className="text-[13px] font-semibold text-[#232320]"
          >
            {t.sex}
          </label>
          <div className="relative">
            <select
              id="sex-select"
              value={profile.sex}
              onChange={(e) => update('sex', e.target.value as Sex)}
              className="w-full appearance-none bg-white border border-[#DCDCD5] hover:border-[#BEBEB4] focus:border-[#173324] rounded-[12px] px-3.5 pr-9 py-2.5 text-[15px] font-medium text-[#181816] outline-none transition-colors cursor-pointer"
            >
              <option value="male">{t.sexOptions.male}</option>
              <option value="female">{t.sexOptions.female}</option>
            </select>
            <ChevronDown className="pointer-events-none w-4 h-4 text-[#6B6B63] absolute right-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>
      </div>

      <hr className="border-[#EFEFEA]" />

      {/* Gross Income */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="income-input"
            className="text-[13px] font-semibold text-[#232320]"
          >
            {t.grossIncome}
          </label>
          <div className="inline-flex items-center p-0.5 bg-[#F2F2EE] rounded-[8px]">
            {(['monthly', 'yearly'] as IncomePeriod[]).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => handlePeriodChange(p)}
                className={`px-2.5 py-1 text-[12px] font-medium rounded-[6px] transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  profile.period === p
                    ? 'bg-white text-[#181816] shadow-xs'
                    : 'text-[#62625B] hover:text-[#181816]'
                }`}
              >
                {p === 'monthly' ? t.monthly : t.yearly}
              </button>
            ))}
          </div>
        </div>

        {/* Income input + Currency dropdown */}
        <div className="flex items-center border border-[#DCDCD5] focus-within:border-[#173324] rounded-[12px] bg-white transition-colors overflow-hidden">
          <NumericField
            id="income-input"
            value={profile.incomeAmount}
            min={0}
            max={10000000000}
            allowDecimal={profile.currency === 'USD'}
            placeholder="0"
            onValueChange={(v) => update('incomeAmount', v)}
            className="w-full px-3.5 py-2.5 text-[15px] font-medium text-[#181816] bg-transparent outline-none tabular-nums"
          />
          <div className="h-6 w-px bg-[#E5E5DF] shrink-0" />
          <div className="relative shrink-0">
            <select
              aria-label="រូបិយប័ណ្ណ"
              value={profile.currency}
              onChange={(e) => handleCurrencyChange(e.target.value as Currency)}
              className="appearance-none bg-transparent pl-3 pr-7 py-2.5 text-[13px] font-semibold text-[#232320] outline-none cursor-pointer"
            >
              <option value="USD">{t.currencyUsd}</option>
              <option value="KHR">{t.currencyKhr}</option>
            </select>
            <ChevronDown className="pointer-events-none w-3.5 h-3.5 text-[#6B6B63] absolute right-2 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Live dual-currency conversion + Individual/Household scope */}
        <div className="flex items-center justify-between gap-2 text-[12px] text-[#66665E]">
          <span className="tabular-nums">
            {profile.currency === 'USD'
              ? `≈ ${formatKhr(monthlyKhr)}/${t.monthUnit}`
              : `≈ ${formatUsd(monthlyUsd)}/${t.monthUnit}`}
          </span>
          <div className="inline-flex items-center gap-2">
            {(['individual', 'household'] as IncomeScope[]).map((scope) => (
              <button
                key={scope}
                type="button"
                onClick={() => update('incomeScope', scope)}
                className={`text-[12px] cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                  profile.incomeScope === scope
                    ? 'font-semibold text-[#173324] underline underline-offset-4'
                    : 'text-[#76766D] hover:text-[#181816]'
                }`}
              >
                {scope === 'individual' ? t.individual : t.household}
              </button>
            ))}
          </div>
        </div>

        {/* Cambodia 1.5M KHR Tax on Salary quiet line */}
        {profile.incomeScope === 'individual' && monthlyUsd > 0 && (
          <p className="text-[12px] text-[#576B5E] leading-snug">
            {aboveTaxExempt ? t.taxExemptAbove : t.taxExemptBelow}
          </p>
        )}
      </div>

      {/* Height */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="height-input"
            className="text-[13px] font-semibold text-[#232320]"
          >
            {t.height}
          </label>
          <div className="inline-flex items-center p-0.5 bg-[#F2F2EE] rounded-[8px]">
            <button
              type="button"
              onClick={() => setHeightUnit('ft')}
              className={`px-2.5 py-1 text-[12px] font-medium rounded-[6px] transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                heightUnit === 'ft'
                  ? 'bg-white text-[#181816] shadow-xs'
                  : 'text-[#62625B] hover:text-[#181816]'
              }`}
            >
              {t.heightUnitFtIn}
            </button>
            <button
              type="button"
              onClick={() => setHeightUnit('cm')}
              className={`px-2.5 py-1 text-[12px] font-medium rounded-[6px] transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                heightUnit === 'cm'
                  ? 'bg-white text-[#181816] shadow-xs'
                  : 'text-[#62625B] hover:text-[#181816]'
              }`}
            >
              {t.heightUnitCm}
            </button>
          </div>
        </div>

        {heightUnit === 'cm' ? (
          <div className="flex items-center border border-[#DCDCD5] focus-within:border-[#173324] rounded-[12px] px-3.5 py-2.5 bg-white transition-colors">
            <NumericField
              id="height-input"
              value={profile.heightCm}
              min={110}
              max={230}
              allowDecimal
              onValueChange={(v) => update('heightCm', v)}
              className="w-full text-[15px] font-medium text-[#181816] bg-transparent outline-none tabular-nums"
            />
            <span className="text-[13px] text-[#7A7A72] ml-2 whitespace-nowrap shrink-0">
              {t.heightUnitCm}
            </span>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5">
            <div className="flex items-center border border-[#DCDCD5] focus-within:border-[#173324] rounded-[12px] px-3 py-2.5 bg-white">
              <NumericField
                ariaLabel={t.unitFt}
                value={feet}
                min={3}
                max={7}
                onValueChange={(f) => update('heightCm', feetInchesToCm(f, inches))}
                className="w-full text-[15px] font-medium text-[#181816] bg-transparent outline-none tabular-nums"
              />
              <span className="text-[13px] text-[#7A7A72] ml-1 whitespace-nowrap shrink-0">
                {t.unitFt}
              </span>
            </div>
            <div className="flex items-center border border-[#DCDCD5] focus-within:border-[#173324] rounded-[12px] px-3 py-2.5 bg-white">
              <NumericField
                ariaLabel={t.unitIn}
                value={inches}
                min={0}
                max={11}
                onValueChange={(inc) => update('heightCm', feetInchesToCm(feet, inc))}
                className="w-full text-[15px] font-medium text-[#181816] bg-transparent outline-none tabular-nums"
              />
              <span className="text-[13px] text-[#7A7A72] ml-1 whitespace-nowrap shrink-0">
                {t.unitIn}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Weight */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="weight-input"
            className="text-[13px] font-semibold text-[#232320]"
          >
            {t.weight}
          </label>
          <div className="inline-flex items-center p-0.5 bg-[#F2F2EE] rounded-[8px]">
            <button
              type="button"
              onClick={() => setWeightUnit('kg')}
              className={`px-2.5 py-1 text-[12px] font-medium rounded-[6px] transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                weightUnit === 'kg'
                  ? 'bg-white text-[#181816] shadow-xs'
                  : 'text-[#62625B] hover:text-[#181816]'
              }`}
            >
              {t.weightUnitKg}
            </button>
            <button
              type="button"
              onClick={() => setWeightUnit('lb')}
              className={`px-2.5 py-1 text-[12px] font-medium rounded-[6px] transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                weightUnit === 'lb'
                  ? 'bg-white text-[#181816] shadow-xs'
                  : 'text-[#62625B] hover:text-[#181816]'
              }`}
            >
              {t.weightUnitLb}
            </button>
          </div>
        </div>

        <div className="flex items-center border border-[#DCDCD5] focus-within:border-[#173324] rounded-[12px] px-3.5 py-2.5 bg-white transition-colors">
          <NumericField
            id="weight-input"
            value={weightUnit === 'kg' ? profile.weightKg : weightLb}
            min={weightUnit === 'kg' ? 25 : 55}
            max={weightUnit === 'kg' ? 220 : 485}
            allowDecimal
            onValueChange={(raw) => {
              const kg = weightUnit === 'kg' ? raw : lbToKg(raw);
              update('weightKg', Math.round(kg * 10) / 10);
            }}
            className="w-full text-[15px] font-medium text-[#181816] bg-transparent outline-none tabular-nums"
          />
          <span className="text-[13px] text-[#7A7A72] ml-2 whitespace-nowrap shrink-0">
            {weightUnit === 'kg' ? t.weightUnitKg : t.weightUnitLb}
          </span>
        </div>
      </div>

      <hr className="border-[#EFEFEA]" />

      {/* Life & Milestones (Marriage, Children, Education) */}
      <div className="flex flex-col gap-3">
        <span className="text-[13px] font-semibold text-[#232320]">
          {t.relationshipHistory}
        </span>

        {/* Marriage */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-[13px] text-[#4C4C45]">{t.marriage}</span>
          <div className="inline-flex items-center p-0.5 bg-[#F2F2EE] rounded-[8px]">
            {(['never', 'before', 'now'] as MarriageStatus[]).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => update('marriage', status)}
                className={`px-2.5 py-1 text-[12px] font-medium rounded-[6px] transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  profile.marriage === status
                    ? 'bg-white text-[#181816] shadow-xs'
                    : 'text-[#62625B] hover:text-[#181816]'
                }`}
              >
                {t.marriageOptions[status]}
              </button>
            ))}
          </div>
        </div>

        {/* Children */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-[13px] text-[#4C4C45]">{t.children}</span>
          <div className="inline-flex items-center p-0.5 bg-[#F2F2EE] rounded-[8px]">
            {(['none', 'one_two', 'three_plus'] as ChildrenCount[]).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => update('children', c)}
                className={`px-2.5 py-1 text-[12px] font-medium rounded-[6px] transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  profile.children === c
                    ? 'bg-white text-[#181816] shadow-xs'
                    : 'text-[#62625B] hover:text-[#181816]'
                }`}
              >
                {t.childrenOptions[c]}
              </button>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="flex flex-col gap-1.5 pt-0.5">
          <span className="text-[13px] text-[#4C4C45]">{t.education}</span>
          <div className="grid grid-cols-3 gap-1 p-0.5 bg-[#F2F2EE] rounded-[9px]">
            {(['primary_or_less', 'secondary', 'bachelor_plus'] as EducationLevel[]).map(
              (lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => update('education', lvl)}
                  className={`px-2 py-1.5 text-[12px] font-medium rounded-[7px] transition-all cursor-pointer truncate ${
                    profile.education === lvl
                      ? 'bg-white text-[#181816] shadow-xs'
                      : 'text-[#62625B] hover:text-[#181816]'
                  }`}
                >
                  {t.educationOptions[lvl]}
                </button>
              )
            )}
          </div>
        </div>
      </div>

      {/* Household & personal assets */}
      <div className="flex flex-col gap-2">
        <span className="text-[13px] font-semibold text-[#232320]">
          {t.assetsLabel}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {ASSET_KEYS.map((key) => {
            const active = profile.assets.includes(key);
            return (
              <button
                key={key}
                type="button"
                onClick={() => toggleAsset(key)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[9px] text-[12px] font-medium transition-colors cursor-pointer border whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#173324] text-[#E6FA9C] border-[#173324]'
                    : 'bg-[#F6F6F2] text-[#4A4A43] border-[#E4E4DC] hover:border-[#C7C7BD]'
                }`}
              >
                {active && <Check className="w-3 h-3 shrink-0" />}
                <span>{t.assetsOptions[key]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-2.5 pt-1">
        <button
          type="button"
          onClick={onRandomProfile}
          className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-[12px] bg-[#E3F3C8] hover:bg-[#D5ECB0] active:scale-[0.99] text-[#173324] text-[14px] font-semibold transition-all cursor-pointer whitespace-nowrap"
        >
          <Shuffle className="w-4 h-4 shrink-0" />
          <span className="truncate">{t.tryRandom}</span>
        </button>

        {activePresetLabel && (
          <p className="text-center text-[12px] text-[#5E6E58] font-medium">
            {activePresetLabel}
          </p>
        )}

        <button
          type="button"
          onClick={onOpenShare}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-[12px] bg-[#F5F5F1] hover:bg-[#ECECE6] text-[#1C1C19] border border-[#E2E2DA] text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
        >
          <Share2 className="w-4 h-4 shrink-0" />
          <span>{t.shareCardBtn}</span>
        </button>
      </div>

      {/* Privacy line */}
      <div className="flex items-center justify-center gap-1.5 text-[12px] text-[#707068] pt-0.5">
        <Lock className="w-3.5 h-3.5 shrink-0" />
        <span>{t.privacyNote}</span>
      </div>
    </aside>
  );
};
