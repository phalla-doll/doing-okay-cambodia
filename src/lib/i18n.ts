import type {
  Area,
  AssetKey,
  ChildrenCount,
  EducationLevel,
  MarriageStatus,
  Sex,
} from './stats';

export type Lang = 'en' | 'km';

export interface Translations {
  brand: string;
  navOverview: string;
  navRegional: string;
  navShare: string;
  navSources: string;
  langToggleLabel: string;

  aboutYou: string;
  reset: string;
  locationLabel: string;
  areaShort: Record<Area, string>;
  areaLong: Record<Area, string>;
  areaOfAdults: Record<Area, string>;
  areaOfHouseholds: Record<Area, string>;
  age: string;
  years: string;
  sex: string;
  sexOptions: Record<Sex, string>;
  sexPlural: Record<Sex, string>;
  grossIncome: string;
  monthly: string;
  yearly: string;
  individual: string;
  household: string;
  taxExemptAbove: string;
  taxExemptBelow: string;
  height: string;
  weight: string;
  relationshipHistory: string;
  marriage: string;
  marriageOptions: Record<MarriageStatus, string>;
  marriageFull: Record<MarriageStatus, string>;
  children: string;
  childrenOptions: Record<ChildrenCount, string>;
  education: string;
  educationOptions: Record<EducationLevel, string>;
  assetsLabel: string;
  assetsOptions: Record<AssetKey, string>;
  tryRandom: string;
  shareCardBtn: string;
  privacyNote: string;

  // Cards
  incomeTitle: string;
  topPrefix: string;
  worldwide: string;
  priceAdjusted: string;
  nominal: string;
  medianPayPrefix: string;
  medianPayOf: string;
  forAgeGroup: string;
  details: string;

  heightTitle: string;
  ofSexInCambodia: (sex: Sex) => string;
  aboveAvg: string;
  belowAvg: string;
  atAvg: string;
  theAverageOf: string;

  weightTitle: string;
  ofSexByBmi: (sex: Sex) => string;
  bmiLabel: string;
  isAbove: string;
  isBelow: string;
  isNear: string;
  estimatedMedianOf: string;
  bmiCategories: {
    underweight: string;
    normal: string;
    overweight: string;
    obese: string;
  };

  relationshipsTitle: string;
  haveNeverMarried: string;
  areMarried: string;
  werePreviouslyMarried: string;
  marriageFooter: (pct: number, sex: Sex, bucket: string, area: Area, medianAge: number) => string;
  childrenNote: (pct: number, count: ChildrenCount, bucket: string) => string;

  educationTitle: string;
  educationRankSub: (level: EducationLevel, area: Area) => string;
  educationHigherThan: (pct: number, area: Area) => string;
  educationPrimaryNote: (pct: number) => string;

  assetsTitle: string;
  assetsRarestSub: (asset: AssetKey, pct: number, area: Area) => string;
  assetsNoneSub: string;
  assetsFootnote: string;

  // Regional comparison
  regionalTitle: string;
  regionalSubtitle: string;
  regionalCountryNames: Record<string, string>;
  regionalMedianLabel: string;
  regionalEquivLabel: string;

  // Details Modal
  close: string;
  youMarker: string;
  medianMarker: string;
  sourceLabel: string;
  incomeModal: {
    title: string;
    subtitle: string;
    nationalRank: string;
    urbanRank: string;
    ruralRank: string;
    benchmarksTitle: string;
    minWageLabel: string;
    taxThresholdLabel: string;
    nationalMedianLabel: string;
    ppAvgLabel: string;
    householdNote: string;
  };
  heightModal: {
    title: string;
    subtitle: string;
    cambodiaAvg: string;
    worldAvg: string;
    tallerThanCambodia: string;
    tallerThanWorld: string;
  };
  weightModal: {
    title: string;
    subtitle: string;
    yourBmi: string;
    cambodiaMedian: string;
    cdhsBreakdownTitle: string;
    disclaimer: string;
  };
  relationshipsModal: {
    title: string;
    subtitle: string;
    medianFirstMarriage: string;
    childrenTitle: string;
  };
  educationModal: {
    title: string;
    subtitle: string;
    insight: string;
  };
  assetsModal: {
    title: string;
    subtitle: string;
    owned: string;
    notSelected: string;
  };

  // Share Card Modal
  shareModal: {
    title: string;
    subtitle: string;
    hideExactSalary: string;
    hideExactSalaryDesc: string;
    cardLanguage: string;
    downloadPng: string;
    copyText: string;
    copied: string;
    cardHeader: string;
    cardTagline: string;
    cardIncomeLine: (topPct: string, area: Area, exactSalary?: string) => string;
    cardHeightLine: (tallerPct: number, sex: Sex) => string;
    cardEduLine: (higherPct: number, level: EducationLevel) => string;
    cardMarriageLine: (pct: number, status: MarriageStatus, bucket: string) => string;
    cardClosing: string;
    cardFooter: string;
  };

  // Footer
  sourcesTitle: string;
  sourcesToggleShow: string;
  sourcesToggleHide: string;
  sourcesIntro: string;
  sourcesCaveat: string;
  privacyFooter: string;
}

const en: Translations = {
  brand: 'Doing Okay · KH',
  navOverview: 'Overview',
  navRegional: 'ASEAN',
  navShare: 'Share Card',
  navSources: 'Sources',
  langToggleLabel: 'ខ្មែរ',

  aboutYou: 'About you',
  reset: 'Reset',
  locationLabel: 'Compare against',
  areaShort: {
    national: 'All Cambodia',
    urban: 'Phnom Penh',
    rural: 'Provinces',
  },
  areaLong: {
    national: 'All of Cambodia',
    urban: 'Phnom Penh / Urban',
    rural: 'Provinces / Rural',
  },
  areaOfAdults: {
    national: 'of adults in Cambodia',
    urban: 'of urban adults (Phnom Penh)',
    rural: 'of rural adults (Provinces)',
  },
  areaOfHouseholds: {
    national: 'of households in Cambodia',
    urban: 'of urban households',
    rural: 'of rural households',
  },
  age: 'Age',
  years: 'years',
  sex: 'Sex',
  sexOptions: {
    male: 'Male',
    female: 'Female',
  },
  sexPlural: {
    male: 'men',
    female: 'women',
  },
  grossIncome: 'Gross income',
  monthly: 'Monthly',
  yearly: 'Yearly',
  individual: 'Individual',
  household: 'Household',
  taxExemptAbove: 'Above 1.5M ៛ tax-exempt salary bracket',
  taxExemptBelow: 'Within 1.5M ៛ tax-exempt salary bracket',
  height: 'Height',
  weight: 'Weight',
  relationshipHistory: 'Life & milestones',
  marriage: 'Marriage',
  marriageOptions: {
    never: 'Never',
    before: 'Before',
    now: 'Now',
  },
  marriageFull: {
    never: 'Never married',
    now: 'Married',
    before: 'Previously married',
  },
  children: 'Children',
  childrenOptions: {
    none: 'None',
    one_two: '1–2',
    three_plus: '3+',
  },
  education: 'Education',
  educationOptions: {
    primary_or_less: 'Primary',
    secondary: 'High school',
    bachelor_plus: 'Bachelor+',
  },
  assetsLabel: 'Household & personal assets',
  assetsOptions: {
    smartphone: 'Smartphone',
    motorbike: 'Motorbike',
    laptop: 'Laptop / PC',
    car: 'Car',
    land: 'Land / Home',
  },
  tryRandom: 'Try a random Cambodian profile',
  shareCardBtn: 'Create perspective card',
  privacyNote: 'Your answers stay on this device',

  incomeTitle: 'Income',
  topPrefix: 'Top',
  worldwide: 'Worldwide',
  priceAdjusted: 'Price-adjusted',
  nominal: 'Nominal USD',
  medianPayPrefix: 'the median pay of',
  medianPayOf: 'median',
  forAgeGroup: 'for ages',
  details: 'Details',

  heightTitle: 'Height',
  ofSexInCambodia: (sex) => `of ${sex === 'male' ? 'men' : 'women'} in Cambodia`,
  aboveAvg: 'above',
  belowAvg: 'below',
  atAvg: 'right at',
  theAverageOf: 'the average of',

  weightTitle: 'Weight',
  ofSexByBmi: (sex) => `of ${sex === 'male' ? 'men' : 'women'} in Cambodia by BMI`,
  bmiLabel: 'BMI',
  isAbove: 'is above',
  isBelow: 'is below',
  isNear: 'is right near',
  estimatedMedianOf: 'the estimated median of',
  bmiCategories: {
    underweight: 'Underweight',
    normal: 'Healthy range',
    overweight: 'Overweight',
    obese: 'Obese range',
  },

  relationshipsTitle: 'Relationships & Family',
  haveNeverMarried: 'have never married',
  areMarried: 'are currently married',
  werePreviouslyMarried: 'were previously married',
  marriageFooter: (pct, sex, bucket, area, medianAge) =>
    `${pct}% of ${sex === 'male' ? 'men' : 'women'} aged ${bucket} in ${
      area === 'urban' ? 'urban Cambodia' : area === 'rural' ? 'rural provinces' : 'Cambodia'
    } are married · Median 1st marriage: ${medianAge} yrs`,
  childrenNote: (pct, count, bucket) => {
    const label =
      count === 'none'
        ? 'have no children yet'
        : count === 'one_two'
          ? 'have 1–2 children'
          : 'have 3+ children';
    return `${pct}% of adults aged ${bucket} ${label}.`;
  },

  educationTitle: 'Education',
  educationRankSub: (level, area) => {
    const scope =
      area === 'urban' ? 'urban Cambodia' : area === 'rural' ? 'rural provinces' : 'Cambodia';
    if (level === 'bachelor_plus') return `hold a Bachelor's+ in ${scope}`;
    if (level === 'secondary') return `reached high school+ in ${scope}`;
    return `have primary or less in ${scope}`;
  },
  educationHigherThan: (pct, area) =>
    `Higher attainment than ${pct}% of peers in ${
      area === 'urban' ? 'Phnom Penh' : area === 'rural' ? 'provinces' : 'Cambodia'
    }.`,
  educationPrimaryNote: (pct) =>
    `${pct}% of Cambodian adults share this education level (CDHS 2021–22).`,

  assetsTitle: 'Everyday Assets',
  assetsRarestSub: (asset, pct, area) => {
    const names: Record<AssetKey, string> = {
      smartphone: 'a smartphone',
      motorbike: 'a motorbike',
      laptop: 'a laptop or computer',
      car: 'a car',
      land: 'land or a home',
    };
    const scope =
      area === 'urban' ? 'urban households' : area === 'rural' ? 'rural households' : 'Cambodian households';
    return `Only ${pct}% of ${scope} own ${names[asset]}.`;
  },
  assetsNoneSub: 'Select assets on the left to compare against CDHS household ownership rates.',
  assetsFootnote: 'CDHS 2021–22 household ownership benchmarks',

  regionalTitle: 'What if you earned this across ASEAN?',
  regionalSubtitle:
    'Your monthly income adjusted for local purchasing power (PPP) compared against neighboring countries.',
  regionalCountryNames: {
    vietnam: 'Vietnam',
    thailand: 'Thailand',
    malaysia: 'Malaysia',
    singapore: 'Singapore',
  },
  regionalMedianLabel: 'Local median',
  regionalEquivLabel: 'PPP equiv.',

  close: 'Close',
  youMarker: 'You',
  medianMarker: 'Median',
  sourceLabel: 'Source',
  incomeModal: {
    title: 'Income breakdown in Cambodia',
    subtitle: 'Log-interpolated across NIS CSES 2024 & World Bank quantile brackets.',
    nationalRank: 'All Cambodia',
    urbanRank: 'Phnom Penh / Urban',
    ruralRank: 'Provinces / Rural',
    benchmarksTitle: 'Key 2026 Cambodian wage anchors',
    minWageLabel: 'Garment/footwear minimum wage (MLVT Jan 2026)',
    taxThresholdLabel: 'Tax on Salary 0% exempt threshold',
    nationalMedianLabel: 'Estimated national median individual wage',
    ppAvgLabel: 'Phnom Penh formal sector average',
    householdNote:
      'Household mode scales brackets for an average Cambodian household size of 4.1 members (CDHS 2021–22).',
  },
  heightModal: {
    title: 'Height distribution',
    subtitle: 'Normal distribution modeled from Cambodian anthropometric & NCD-RisC datasets.',
    cambodiaAvg: 'Cambodia average',
    worldAvg: 'Global average',
    tallerThanCambodia: 'Taller than Cambodian peers',
    tallerThanWorld: 'Taller than global peers',
  },
  weightModal: {
    title: 'Weight & BMI context',
    subtitle: 'Body Mass Index compared against Cambodian adult averages and CDHS 2021–22.',
    yourBmi: 'Your BMI',
    cambodiaMedian: 'Cambodia median BMI',
    cdhsBreakdownTitle: 'CDHS 2021–22 women (15–49) BMI breakdown',
    disclaimer:
      'Note: Published CDHS 2021–22 anthropometric tables primarily cover women aged 15–49 (mean 22.9, SD 3.9). Male height & BMI use WHO STEPS / NCD-RisC Cambodia estimates.',
  },
  relationshipsModal: {
    title: 'Marriage & family timeline',
    subtitle: 'Age-cohort proportions from the NIS General Population Census & CDHS 2021–22.',
    medianFirstMarriage: 'Median age at first marriage',
    childrenTitle: 'Children by age cohort',
  },
  educationModal: {
    title: 'Education attainment in Cambodia',
    subtitle: 'Comparing your schooling against peers in the selected area (CDHS 2021–22).',
    insight:
      'Because secondary and university access expanded rapidly only in the last two decades, finishing high school or university places you ahead of a large share of the national adult population.',
  },
  assetsModal: {
    title: 'Household asset ownership',
    subtitle: 'Share of households owning each item according to CDHS 2021–22.',
    owned: 'Owned',
    notSelected: 'Not selected',
  },

  shareModal: {
    title: 'Perspective Card',
    subtitle: 'Ready for Telegram or Facebook — exact salary is hidden by default.',
    hideExactSalary: 'Hide exact salary amount',
    hideExactSalaryDesc: 'Show percentile rank only so you can share comfortably.',
    cardLanguage: 'Card language',
    downloadPng: 'Download PNG',
    copyText: 'Copy summary',
    copied: 'Copied',
    cardHeader: 'You are doing okay.',
    cardTagline: 'Cambodia Perspective Check',
    cardIncomeLine: (topPct, area, exactSalary) => {
      const areaTxt =
        area === 'urban' ? 'Phnom Penh peers' : area === 'rural' ? 'provincial peers' : 'Cambodian adults';
      return exactSalary
        ? `Income: Top ${topPct} of ${areaTxt} (${exactSalary})`
        : `Income: Top ${topPct} of ${areaTxt}`;
    },
    cardHeightLine: (tallerPct, sex) =>
      `Height: Taller than ${tallerPct}% of Cambodian ${sex === 'male' ? 'men' : 'women'}`,
    cardEduLine: (higherPct, level) =>
      level === 'primary_or_less'
        ? `Education: Grounded in Cambodia's real baseline`
        : `Education: Higher than ${higherPct}% of peers`,
    cardMarriageLine: (pct, status, bucket) => {
      const s =
        status === 'never'
          ? 'have never married'
          : status === 'now'
            ? 'are married'
            : 'were previously married';
      return `Life stage: ${pct}% of peers aged ${bucket} ${s}`;
    },
    cardClosing: 'Numbers give perspective — not a scoreboard.',
    cardFooter: '100% private · Calculated on device · NIS / CSES / CDHS data',
  },

  sourcesTitle: 'Where this data comes from',
  sourcesToggleShow: 'Show sources & methodology',
  sourcesToggleHide: 'Hide sources',
  sourcesIntro:
    'All calculations run locally in your browser using static public statistical benchmarks. Nothing is sent to a server.',
  sourcesCaveat:
    'Methodology note: Income percentiles use log-space interpolation over NIS CSES 2024, MLVT Jan 2026 ($210 statutory base minimum wage), and World Bank inequality benchmarks. Height & BMI use normal CDF approximations grounded in CDHS 2021–22 (women 15–49) and WHO STEPS / NCD-RisC estimates (men). Marriage and education come from NIS General Population Census & CDHS 2021–22.',
  privacyFooter: 'No login · No tracking · Your numbers never leave your device',
};

const km: Translations = {
  brand: 'អ្នកកំពុងដើរលើផ្លូវត្រូវ · កម្ពុជា',
  navOverview: 'ទិដ្ឋភាពទូទៅ',
  navRegional: 'អាស៊ាន',
  navShare: 'កាតចែករំលែក',
  navSources: 'ប្រភពទិន្នន័យ',
  langToggleLabel: 'English',

  aboutYou: 'អំពីអ្នក',
  reset: 'កំណត់ឡើងវិញ',
  locationLabel: 'ប្រៀបធៀបជាមួយ',
  areaShort: {
    national: 'ទូទាំងប្រទេស',
    urban: 'ភ្នំពេញ / ទីក្រុង',
    rural: 'ខេត្ត / ជនបទ',
  },
  areaLong: {
    national: 'ទូទាំងប្រទេសកម្ពុជា',
    urban: 'ភ្នំពេញ និងទីក្រុង',
    rural: 'តាមខេត្ត និងជនបទ',
  },
  areaOfAdults: {
    national: 'នៃមនុស្សពេញវ័យនៅកម្ពុជា',
    urban: 'នៃអ្នកធ្វើការនៅភ្នំពេញ/ទីក្រុង',
    rural: 'នៃមនុស្សពេញវ័យតាមខេត្ត',
  },
  areaOfHouseholds: {
    national: 'នៃគ្រួសារនៅកម្ពុជា',
    urban: 'នៃគ្រួសារនៅទីក្រុង',
    rural: 'នៃគ្រួសារតាមជនបទ',
  },
  age: 'អាយុ',
  years: 'ឆ្នាំ',
  sex: 'ភេទ',
  sexOptions: {
    male: 'ប្រុស',
    female: 'ស្រី',
  },
  sexPlural: {
    male: 'បុរស',
    female: 'ស្ត្រី',
  },
  grossIncome: 'ប្រាក់ចំណូលសរុប',
  monthly: 'ប្រចាំខែ',
  yearly: 'ប្រចាំឆ្នាំ',
  individual: 'បុគ្គល',
  household: 'គ្រួសារ',
  taxExemptAbove: 'លើសកម្រិតលើកលែងពន្ធប្រាក់បៀវត្ស ១,៥ លានរៀល',
  taxExemptBelow: 'ស្ថិតក្នុងកម្រិតលើកលែងពន្ធ ១,៥ លានរៀល',
  height: 'កម្ពស់',
  weight: 'ទម្ងន់',
  relationshipHistory: 'ស្ថានភាពគ្រួសារ និងជីវិត',
  marriage: 'អាពាហ៍ពិពាហ៍',
  marriageOptions: {
    never: 'នៅលីវ',
    before: 'ធ្លាប់រៀបការ',
    now: 'រៀបការហើយ',
  },
  marriageFull: {
    never: 'នៅលីវ',
    now: 'រៀបការហើយ',
    before: 'ធ្លាប់រៀបការពីមុន',
  },
  children: 'កូន',
  childrenOptions: {
    none: 'មិនទាន់មាន',
    one_two: '១–២ នាក់',
    three_plus: '៣+ នាក់',
  },
  education: 'កម្រិតវប្បធម៌',
  educationOptions: {
    primary_or_less: 'បឋមសិក្សា',
    secondary: 'វិទ្យាល័យ',
    bachelor_plus: 'បរិញ្ញាបត្រ+',
  },
  assetsLabel: 'ទ្រព្យសម្បត្តិប្រចាំថ្ងៃ',
  assetsOptions: {
    smartphone: 'ស្មាតហ្វូន',
    motorbike: 'ម៉ូតូ',
    laptop: 'កុំព្យូទ័រ',
    car: 'រថយន្ត',
    land: 'ដីធ្លី / ផ្ទះ',
  },
  tryRandom: 'សាកល្បងទម្រង់គំរូកម្ពុជា',
  shareCardBtn: 'បង្កើតកាតចែករំលែក',
  privacyNote: 'ទិន្នន័យរក្សាទុកតែលើឧបករណ៍អ្នកប៉ុណ្ណោះ',

  incomeTitle: 'ប្រាក់ចំណូល',
  topPrefix: 'កំពូល',
  worldwide: 'ទូទាំងពិភពលោក',
  priceAdjusted: 'គិតតាមតម្លៃទំនិញ (PPP)',
  nominal: 'ដុល្លារជាក់ស្តែង',
  medianPayPrefix: 'នៃប្រាក់ចំណូលមេដ្យាន',
  medianPayOf: 'មេដ្យាន',
  forAgeGroup: 'សម្រាប់អាយុ',
  details: 'លម្អិត',

  heightTitle: 'កម្ពស់',
  ofSexInCambodia: (sex) => `នៃ${sex === 'male' ? 'បុរស' : 'ស្ត្រី'}នៅកម្ពុជា`,
  aboveAvg: 'ខ្ពស់ជាង',
  belowAvg: 'ទាបជាង',
  atAvg: 'ស្មើនឹង',
  theAverageOf: 'មធ្យមភាគ',

  weightTitle: 'ទម្ងន់ និង BMI',
  ofSexByBmi: (sex) => `នៃ${sex === 'male' ? 'បុរស' : 'ស្ត្រី'}នៅកម្ពុជាតាម BMI`,
  bmiLabel: 'BMI',
  isAbove: 'ខ្ពស់ជាង',
  isBelow: 'ទាបជាង',
  isNear: 'ប្រហាក់ប្រហែលនឹង',
  estimatedMedianOf: 'មេដ្យានប៉ាន់ស្មាន',
  bmiCategories: {
    underweight: 'ទម្ងន់ស្រាល',
    normal: 'សុខភាពល្អ',
    overweight: 'លើសទម្ងន់បន្តិច',
    obese: 'លើសទម្ងន់ខ្លាំង',
  },

  relationshipsTitle: 'អាពាហ៍ពិពាហ៍ និងគ្រួសារ',
  haveNeverMarried: 'នៅលីវ (មិនទាន់រៀបការ)',
  areMarried: 'បានរៀបការរួចហើយ',
  werePreviouslyMarried: 'ធ្លាប់រៀបការពីមុន',
  marriageFooter: (pct, sex, bucket, area, medianAge) =>
    `${pct}% នៃ${sex === 'male' ? 'បុរស' : 'ស្ត្រី'}អាយុ ${bucket} ឆ្នាំនៅ${
      area === 'urban' ? 'ទីក្រុង' : area === 'rural' ? 'តាមខេត្ត' : 'កម្ពុជា'
    } បានរៀបការ · អាយុរៀបការដំបូងមេដ្យាន៖ ${medianAge} ឆ្នាំ`,
  childrenNote: (pct, count, bucket) => {
    const label =
      count === 'none'
        ? 'មិនទាន់មានកូន'
        : count === 'one_two'
          ? 'មានកូន ១–២ នាក់'
          : 'មានកូន ៣ នាក់ឡើងទៅ';
    return `${pct}% នៃមនុស្សអាយុ ${bucket} ឆ្នាំ ${label}។`;
  },

  educationTitle: 'កម្រិតវប្បធម៌',
  educationRankSub: (level, area) => {
    const scope =
      area === 'urban' ? 'នៅទីក្រុង' : area === 'rural' ? 'តាមខេត្ត' : 'នៅកម្ពុជា';
    if (level === 'bachelor_plus') return `មានសញ្ញាបត្របរិញ្ញាបត្រឡើងទៅ${scope}`;
    if (level === 'secondary') return `រៀនដល់វិទ្យាល័យឡើងទៅ${scope}`;
    return `កម្រិតបឋមសិក្សា ឬក្រោមនេះ${scope}`;
  },
  educationHigherThan: (pct, area) =>
    `ខ្ពស់ជាង ${pct}% នៃមនុស្សពេញវ័យ${
      area === 'urban' ? 'នៅភ្នំពេញ' : area === 'rural' ? 'តាមខេត្ត' : 'នៅកម្ពុជា'
    }។`,
  educationPrimaryNote: (pct) =>
    `${pct}% នៃមនុស្សពេញវ័យនៅកម្ពុជាស្ថិតក្នុងកម្រិតនេះ (CDHS 2021–22)។`,

  assetsTitle: 'ទ្រព្យសម្បត្តិប្រចាំថ្ងៃ',
  assetsRarestSub: (asset, pct, area) => {
    const names: Record<AssetKey, string> = {
      smartphone: 'ស្មាតហ្វូន',
      motorbike: 'ម៉ូតូ',
      laptop: 'កុំព្យូទ័រ',
      car: 'រថយន្ត',
      land: 'ដីធ្លី ឬផ្ទះផ្ទាល់ខ្លួន',
    };
    const scope =
      area === 'urban' ? 'គ្រួសារនៅទីក្រុង' : area === 'rural' ? 'គ្រួសារតាមខេត្ត' : 'គ្រួសារនៅកម្ពុជា';
    return `មានតែ ${pct}% នៃ${scope}ប៉ុណ្ណោះដែលមាន${names[asset]}។`;
  },
  assetsNoneSub: 'ជ្រើសរើសទ្រព្យសម្បត្តិខាងឆ្វេង ដើម្បីប្រៀបធៀបជាមួយទិន្នន័យគ្រួសារ CDHS។',
  assetsFootnote: 'ទិន្នន័យគ្រួសារកម្ពុជា CDHS 2021–22',

  regionalTitle: 'ចុះបើអ្នករកបានប្រាក់ចំណូលនេះនៅប្រទេសជិតខាង?',
  regionalSubtitle:
    'ប្រៀបធៀបអំណាចទិញជាក់ស្តែង (PPP) នៃប្រាក់ខែអ្នកជាមួយប្រទេសក្នុងតំបន់អាស៊ាន។',
  regionalCountryNames: {
    vietnam: 'វៀតណាម',
    thailand: 'ថៃ',
    malaysia: 'ម៉ាឡេស៊ី',
    singapore: 'សិង្ហបុរី',
  },
  regionalMedianLabel: 'មេដ្យានក្នុងស្រុក',
  regionalEquivLabel: 'សមមូល PPP',

  close: 'បិទ',
  youMarker: 'អ្នក',
  medianMarker: 'មេដ្យាន',
  sourceLabel: 'ប្រភព',
  incomeModal: {
    title: 'ព័ត៌មានលម្អិតអំពីប្រាក់ចំណូលនៅកម្ពុជា',
    subtitle: 'គណនាតាមការបែងចែកលោការីតពីទិន្នន័យ CSES 2024 និងធនាគារពិភពលោក។',
    nationalRank: 'ទូទាំងប្រទេស',
    urbanRank: 'ភ្នំពេញ / ទីក្រុង',
    ruralRank: 'តាមខេត្ត / ជនបទ',
    benchmarksTitle: 'តួលេខគោលសំខាន់ៗនៅកម្ពុជា (២០២៦)',
    minWageLabel: 'ប្រាក់ឈ្នួលអប្បបរមាវិស័យកាត់ដេរ (មករា ២០២៦)',
    taxThresholdLabel: 'កម្រិតលើកលែងពន្ធលើប្រាក់បៀវត្ស (០%)',
    nationalMedianLabel: 'ប្រាក់ចំណូលមេដ្យានបុគ្គលទូទាំងប្រទេស',
    ppAvgLabel: 'ប្រាក់ខែមធ្យមក្នុងវិស័យផ្លូវការនៅភ្នំពេញ',
    householdNote:
      'របៀបគណនាគ្រួសារផ្អែកលើទំហំគ្រួសារមធ្យម ៤,១ នាក់នៅកម្ពុជា (CDHS 2021–22)។',
  },
  heightModal: {
    title: 'ការបែងចែកកម្ពស់',
    subtitle: 'គណនាតាមខ្សែកោងធម្មតាពីទិន្នន័យសុខភាពកម្ពុជា និង NCD-RisC។',
    cambodiaAvg: 'មធ្យមភាគកម្ពុជា',
    worldAvg: 'មធ្យមភាគពិភពលោក',
    tallerThanCambodia: 'ខ្ពស់ជាងមនុស្សនៅកម្ពុជា',
    tallerThanWorld: 'ខ្ពស់ជាងមនុស្សលើពិភពលោក',
  },
  weightModal: {
    title: 'ទម្ងន់ និងសន្ទស្សន៍ BMI',
    subtitle: 'ប្រៀបធៀប BMI របស់អ្នកជាមួយមធ្យមភាគមនុស្សពេញវ័យនៅកម្ពុជា។',
    yourBmi: 'BMI របស់អ្នក',
    cambodiaMedian: 'BMI មេដ្យានកម្ពុជា',
    cdhsBreakdownTitle: 'ទិន្នន័យ BMI ស្ត្រីអាយុ ១៥–៤៩ ឆ្នាំ (CDHS 2021–22)',
    disclaimer:
      'កំណត់សម្គាល់៖ តារាង CDHS 2021–22 បោះពុម្ពផ្សាយលម្អិតចម្បងសម្រាប់ស្ត្រីអាយុ ១៥–៤៩ ឆ្នាំ (មធ្យម ២២,៩)។ ទិន្នន័យបុរសផ្អែកលើការប៉ាន់ស្មាន WHO STEPS / NCD-RisC។',
  },
  relationshipsModal: {
    title: 'អាពាហ៍ពិពាហ៍ និងគ្រួសារតាមក្រុមអាយុ',
    subtitle: 'ទិន្នន័យពីជំរឿនប្រជាជនទូទៅ NIS និង CDHS 2021–22។',
    medianFirstMarriage: 'អាយុមេដ្យានពេលរៀបការដំបូង',
    childrenTitle: 'ចំនួនកូនតាមក្រុមអាយុ',
  },
  educationModal: {
    title: 'កម្រិតវប្បធម៌នៅកម្ពុជា',
    subtitle: 'ប្រៀបធៀបការសិក្សារបស់អ្នកជាមួយប្រជាជនក្នុងតំបន់ដែលបានជ្រើស (CDHS 2021–22)។',
    insight:
      'ការបញ្ចប់វិទ្យាល័យ ឬបរិញ្ញាបត្រ បានដាក់អ្នកឱ្យស្ថិតក្នុងក្រុមខ្ពស់ជាងមធ្យមភាគថ្នាក់ជាតិរួចទៅហើយ។',
  },
  assetsModal: {
    title: 'អត្រាគ្រួសារដែលមានទ្រព្យសម្បត្តិ',
    subtitle: 'ភាគរយគ្រួសារនៅកម្ពុជាដែលមានសម្ភារៈនីមួយៗតាម CDHS 2021–22។',
    owned: 'មាន',
    notSelected: 'មិនបានជ្រើស',
  },

  shareModal: {
    title: 'កាតសង្ខេបទិដ្ឋភាពជីវិត',
    subtitle: 'រួចរាល់សម្រាប់ចែករំលែកលើ Telegram ឬ Facebook — លាក់ប្រាក់ខែជាក់ស្តែងជាលំនាំដើម។',
    hideExactSalary: 'លាក់ចំនួនប្រាក់ខែជាក់ស្តែង',
    hideExactSalaryDesc: 'បង្ហាញតែភាគរយចំណាត់ថ្នាក់ ដើម្បីចែករំលែកដោយទំនុកចិត្ត។',
    cardLanguage: 'ភាសាលើកាត',
    downloadPng: 'ទាញយករូបភាព PNG',
    copyText: 'ចម្លងអត្ថបទ',
    copied: 'បានចម្លង',
    cardHeader: 'អ្នកកំពុងធ្វើបានល្អណាស់។',
    cardTagline: 'ទិដ្ឋភាពជីវិតនៅកម្ពុជា',
    cardIncomeLine: (topPct, area, exactSalary) => {
      const areaTxt =
        area === 'urban' ? 'អ្នកទីក្រុងភ្នំពេញ' : area === 'rural' ? 'អ្នកតាមខេត្ត' : 'មនុស្សពេញវ័យនៅកម្ពុជា';
      return exactSalary
        ? `ប្រាក់ចំណូល៖ កំពូល ${topPct} នៃ${areaTxt} (${exactSalary})`
        : `ប្រាក់ចំណូល៖ កំពូល ${topPct} នៃ${areaTxt}`;
    },
    cardHeightLine: (tallerPct, sex) =>
      `កម្ពស់៖ ខ្ពស់ជាង ${tallerPct}% នៃ${sex === 'male' ? 'បុរស' : 'ស្ត្រី'}កម្ពុជា`,
    cardEduLine: (higherPct, level) =>
      level === 'primary_or_less'
        ? `ការសិក្សា៖ ស្ថិតលើមូលដ្ឋានជាក់ស្តែងនៅកម្ពុជា`
        : `ការសិក្សា៖ ខ្ពស់ជាង ${higherPct}% នៃមនុស្សពេញវ័យ`,
    cardMarriageLine: (pct, status, bucket) => {
      const s =
        status === 'never'
          ? 'នៅលីវ'
          : status === 'now'
            ? 'បានរៀបការ'
            : 'ធ្លាប់រៀបការពីមុន';
      return `ស្ថានភាពជីវិត៖ ${pct}% នៃអ្នកអាយុ ${bucket} ឆ្នាំ ${s}`;
    },
    cardClosing: 'តួលេខជួយផ្តល់ទស្សនវិស័យ — មិនមែនជាការប្រកួតប្រជែងទេ។',
    cardFooter: 'ឯកជនភាព ១០០% · គណនាលើឧបករណ៍អ្នក · ទិន្នន័យ NIS / CSES / CDHS',
  },

  sourcesTitle: 'ប្រភពទិន្នន័យ និងវិធីសាស្ត្រ',
  sourcesToggleShow: 'បង្ហាញប្រភពទិន្នន័យ',
  sourcesToggleHide: 'លាក់ប្រភពទិន្នន័យ',
  sourcesIntro:
    'ការគណនាទាំងអស់ដំណើរការក្នុងកម្មវិធីរុករករបស់អ្នកផ្ទាល់ ដោយមិនផ្ញើទិន្នន័យទៅម៉ាស៊ីនមេណាមួយឡើយ។',
  sourcesCaveat:
    'កំណត់សម្គាល់៖ ចំណាត់ថ្នាក់ប្រាក់ចំណូលផ្អែកលើ CSES 2024, ប្រាក់ឈ្នួលអប្បបរមា MLVT មករា ២០២៦ ($២១០) និងធនាគារពិភពលោក។ កម្ពស់ និង BMI ផ្អែកលើ CDHS 2021–22 (ស្ត្រី ១៥–៤៩ ឆ្នាំ) និង WHO STEPS / NCD-RisC។ ស្ថានភាពអាពាហ៍ពិពាហ៍ និងការសិក្សាផ្អែកលើជំរឿន NIS និង CDHS 2021–22។',
  privacyFooter: 'គ្មានការចូលគណនី · គ្មានការតាមដាន · ទិន្នន័យមិនចាកចេញពីទូរស័ព្ទអ្នកឡើយ',
};

export const translations: Record<Lang, Translations> = { en, km };
