import type {
  Area,
  AssetKey,
  ChildrenCount,
  EducationLevel,
  MarriageStatus,
  Sex,
} from './stats';

export interface Translations {
  brand: string;
  navOverview: string;
  navRegional: string;
  navSources: string;
  navShareCta: string;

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
  monthUnit: string;
  currencyUsd: string;
  currencyKhr: string;
  individual: string;
  household: string;
  taxExemptAbove: string;
  taxExemptBelow: string;
  height: string;
  heightUnitCm: string;
  heightUnitFtIn: string;
  unitFt: string;
  unitIn: string;
  weight: string;
  weightUnitKg: string;
  weightUnitLb: string;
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

  incomeTitle: string;
  topPrefix: string;
  worldwide: string;
  priceAdjusted: string;
  nominal: string;
  medianPayPrefix: string;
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
  marriageFooter: (
    pct: number,
    sex: Sex,
    bucket: string,
    area: Area,
    medianAge: number
  ) => string;
  childrenNote: (pct: number, count: ChildrenCount, bucket: string) => string;

  educationTitle: string;
  educationRankSub: (level: EducationLevel, area: Area) => string;
  educationHigherThan: (pct: number, area: Area) => string;
  educationPrimaryNote: (pct: number) => string;

  assetsTitle: string;
  assetsRarestSub: (asset: AssetKey, pct: number, area: Area) => string;
  assetsNoneSub: string;
  assetsFootnote: string;

  regionalTitle: string;
  regionalSubtitle: string;
  regionalCountryNames: Record<string, string>;
  regionalEquivLabel: string;
  regionalMedianLabel: string;
  regionalMedianTooltip: string;

  close: string;
  youMarker: string;
  medianMarker: string;
  sourceLabel: string;
  sourceNames: Record<string, string>;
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

  shareModal: {
    title: string;
    subtitle: string;
    hideExactSalary: string;
    hideExactSalaryDesc: string;
    downloadPng: string;
    copyText: string;
    copied: string;
    cardHeader: string;
    cardTagline: string;
    cardIncomeLine: (topPct: string, area: Area, exactSalary?: string) => string;
    cardHeightLine: (tallerPct: number, sex: Sex) => string;
    cardEduLine: (higherPct: number, level: EducationLevel) => string;
    cardMarriageLine: (
      pct: number,
      status: MarriageStatus,
      bucket: string
    ) => string;
    cardClosing: string;
    cardFooter: string;
  };

  sourcesTitle: string;
  sourcesToggleShow: string;
  sourcesToggleHide: string;
  sourcesIntro: string;
  sourcesHowItWorksTitle: string;
  sourcesHowItWorksItems: Array<{
    title: string;
    body: string;
  }>;
  sourcesRankNote: string;
  sourcesCaveat: string;
  privacyFooter: string;
  viewSourceCode: string;
  madeBy: string;
}

export const km: Translations = {
  brand: 'តើអ្នកធ្វើល្អបានកម្រិតណា?',
  navOverview: 'ទូទៅ',
  navRegional: 'អាស៊ី',
  navSources: 'ប្រភព',
  navShareCta: 'ចែករំលែក',

  aboutYou: 'អំពីអ្នក',
  reset: 'សារថ្មី',
  locationLabel: 'តំបន់ប្រៀបធៀប',
  areaShort: {
    national: 'ទូទាំងប្រទេស',
    urban: 'ភ្នំពេញ',
    rural: 'តាមខេត្ត',
  },
  areaLong: {
    national: 'ទូទាំងប្រទេសកម្ពុជា',
    urban: 'ភ្នំពេញ និងទីក្រុង',
    rural: 'តាមខេត្ត និងជនបទ',
  },
  areaOfAdults: {
    national: 'នៃមនុស្សពេញវ័យនៅកម្ពុជា',
    urban: 'នៃអ្នកធ្វើការនៅទីក្រុង',
    rural: 'នៃមនុស្សពេញវ័យតាមខេត្ត',
  },
  areaOfHouseholds: {
    national: 'នៃគ្រួសារនៅកម្ពុជា',
    urban: 'នៃគ្រួសារនៅទីក្រុង',
    rural: 'នៃគ្រួសារតាមខេត្ត',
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
  grossIncome: 'ចំណូល',
  monthly: 'ប្រចាំខែ',
  yearly: 'ប្រចាំឆ្នាំ',
  monthUnit: 'ខែ',
  currencyUsd: 'ដុល្លារ',
  currencyKhr: 'រៀល',
  individual: 'ផ្ទាល់ខ្លួន',
  household: 'គ្រួសារ',
  taxExemptAbove: 'លើសកម្រិតជាប់ពន្ធប្រាក់ខែ (១,៥ លាន៛)',
  taxExemptBelow: 'រួចពន្ធប្រាក់ខែ (ក្រោម ១,៥ លាន៛)',
  height: 'កម្ពស់',
  heightUnitCm: 'សង់ទីម៉ែត្រ',
  heightUnitFtIn: 'ហ្វីត',
  unitFt: 'ហ្វីត',
  unitIn: 'អ៊ីញ',
  weight: 'ទម្ងន់',
  weightUnitKg: 'គីឡូក្រាម',
  weightUnitLb: 'ផោន',
  relationshipHistory: 'គ្រួសារ និងការសិក្សា',
  marriage: 'អាពាហ៍ពិពាហ៍',
  marriageOptions: {
    never: 'នៅលីវ',
    before: 'ធ្លាប់',
    now: 'រៀបការ',
  },
  marriageFull: {
    never: 'នៅលីវ',
    now: 'រៀបការហើយ',
    before: 'ធ្លាប់រៀបការ',
  },
  children: 'កូន',
  childrenOptions: {
    none: 'អត់ទាន់',
    one_two: '១–២',
    three_plus: '៣+',
  },
  education: 'ការសិក្សា',
  educationOptions: {
    primary_or_less: 'បឋម',
    secondary: 'វិទ្យាល័យ',
    bachelor_plus: 'បរិញ្ញាបត្រ+',
  },
  assetsLabel: 'របស់ប្រើប្រាស់',
  assetsOptions: {
    smartphone: 'ស្មាតហ្វូន',
    motorbike: 'ម៉ូតូ',
    laptop: 'កុំព្យូទ័រ',
    car: 'ឡាន',
    land: 'ដី / ផ្ទះ',
  },
  tryRandom: 'សាកមើលគំរូផ្សេងៗ',
  shareCardBtn: 'បង្កើតកាតចែករំលែក',
  privacyNote: 'មិនរក្សាទុកទិន្នន័យរបស់អ្នក',

  incomeTitle: 'ចំណូល',
  topPrefix: 'លំដាប់',
  worldwide: 'ពិភពលោក',
  priceAdjusted: 'គិតតាមតម្លៃជីវភាព',
  nominal: 'គិតជាដុល្លារផ្ទាល់',
  medianPayPrefix: 'នៃចំណូលកណ្តាល',
  forAgeGroup: 'អាយុ',
  details: 'មើលលម្អិត',

  heightTitle: 'កម្ពស់',
  ofSexInCambodia: (sex) => `នៃ${sex === 'male' ? 'បុរស' : 'ស្ត្រី'}កម្ពុជា`,
  aboveAvg: 'ខ្ពស់ជាង',
  belowAvg: 'ទាបជាង',
  atAvg: 'ស្មើ',
  theAverageOf: 'មធ្យមភាគ',

  weightTitle: 'ទម្ងន់',
  ofSexByBmi: (sex) =>
    `នៃ${sex === 'male' ? 'បុរស' : 'ស្ត្រី'}កម្ពុជា (ធៀបនឹងកម្ពស់)`,
  bmiLabel: 'កម្រិតទម្ងន់',
  isAbove: 'ខ្ពស់ជាង',
  isBelow: 'ទាបជាង',
  isNear: 'ជិតស្មើ',
  estimatedMedianOf: 'កម្រិតកណ្តាល',
  bmiCategories: {
    underweight: 'ស្គម',
    normal: 'សមាមាត្រ',
    overweight: 'លើសបន្តិច',
    obese: 'លើសច្រើន',
  },

  relationshipsTitle: 'អាពាហ៍ពិពាហ៍',
  haveNeverMarried: 'នៅលីវ',
  areMarried: 'រៀបការហើយ',
  werePreviouslyMarried: 'ធ្លាប់រៀបការ',
  marriageFooter: (pct, sex, bucket, area, medianAge) =>
    `${pct}% នៃ${sex === 'male' ? 'បុរស' : 'ស្ត្រី'}អាយុ ${bucket} ឆ្នាំនៅ${
      area === 'urban' ? 'ទីក្រុង' : area === 'rural' ? 'តាមខេត្ត' : 'កម្ពុជា'
    } រៀបការហើយ · អាយុរៀបការជាទូទៅ៖ ${medianAge} ឆ្នាំ`,
  childrenNote: (pct, count, bucket) => {
    const label =
      count === 'none'
        ? 'អត់ទាន់មានកូន'
        : count === 'one_two'
          ? 'មានកូន ១–២ នាក់'
          : 'មានកូន ៣ នាក់ឡើងទៅ';
    return `${pct}% នៃអ្នកអាយុ ${bucket} ឆ្នាំ ${label}។`;
  },

  educationTitle: 'ការសិក្សា',
  educationRankSub: (level, area) => {
    const scope =
      area === 'urban' ? 'នៅទីក្រុង' : area === 'rural' ? 'តាមខេត្ត' : 'នៅកម្ពុជា';
    if (level === 'bachelor_plus') return `មានបរិញ្ញាបត្រ+ ${scope}`;
    if (level === 'secondary') return `រៀនដល់វិទ្យាល័យ+ ${scope}`;
    return `កម្រិតបឋម ឬក្រោមនេះ${scope}`;
  },
  educationHigherThan: (pct, area) =>
    `ខ្ពស់ជាង ${pct}% នៃមនុស្សពេញវ័យ${
      area === 'urban' ? 'នៅភ្នំពេញ' : area === 'rural' ? 'តាមខេត្ត' : 'នៅកម្ពុជា'
    }។`,
  educationPrimaryNote: (pct) =>
    `${pct}% នៃមនុស្សពេញវ័យនៅកម្ពុជាស្ថិតក្នុងកម្រិតនេះ។`,

  assetsTitle: 'ទ្រព្យសម្បត្តិ',
  assetsRarestSub: (asset, pct, area) => {
    const names: Record<AssetKey, string> = {
      smartphone: 'ស្មាតហ្វូន',
      motorbike: 'ម៉ូតូ',
      laptop: 'កុំព្យូទ័រ',
      car: 'ឡាន',
      land: 'ដី ឬផ្ទះផ្ទាល់ខ្លួន',
    };
    const scope =
      area === 'urban'
        ? 'គ្រួសារនៅទីក្រុង'
        : area === 'rural'
          ? 'គ្រួសារតាមខេត្ត'
          : 'គ្រួសារនៅកម្ពុជា';
    return `មានតែ ${pct}% នៃ${scope} ដែលមាន${names[asset]}។`;
  },
  assetsNoneSub: 'ជ្រើសរើសរបស់ប្រើប្រាស់ខាងឆ្វេង ដើម្បីប្រៀបធៀប។',
  assetsFootnote: 'ទិន្នន័យគ្រួសារកម្ពុជា ២០២១–២២',

  regionalTitle: 'បើរកបានប៉ុណ្ណេះនៅប្រទេសក្នុងតំបន់?',
  regionalSubtitle: 'ប្រៀបធៀបចំណូលអ្នកតាមតម្លៃជីវភាពក្នុងតំបន់អាស៊ី។',
  regionalCountryNames: {
    vietnam: 'វៀតណាម',
    malaysia: 'ម៉ាឡេស៊ី',
    japan: 'ជប៉ុន',
    singapore: 'សិង្ហបុរី',
  },
  regionalEquivLabel: 'ស្មើនឹង',
  regionalMedianLabel: 'កម្រិតកណ្តាល',
  regionalMedianTooltip: 'ពាក់កណ្តាលរកបានច្រើនជាង ពាក់កណ្តាលរកបានតិចជាង',

  close: 'បិទ',
  youMarker: 'អ្នក',
  medianMarker: 'កណ្តាល',
  sourceLabel: 'ប្រភព',
  sourceNames: {
    demographics: 'ជំរឿនប្រជាជន (វិទ្យាស្ថានជាតិស្ថិតិ) និងក្រសួងសេដ្ឋកិច្ច',
    health: 'អង្កេតសុខភាពកម្ពុជា ២០២១–២២ និងអង្គការសុខភាពពិភពលោក',
    income: 'អង្កេតសេដ្ឋកិច្ចកម្ពុជា ២០២៤ ក្រសួងការងារ ២០២៧ និងធនាគារពិភពលោក',
    global: 'ធនាគារពិភពលោក និងទិន្នន័យសកល',
  },
  incomeModal: {
    title: 'ព័ត៌មានលម្អិតអំពីចំណូល',
    subtitle: 'ប្រៀបធៀបតាមទិន្នន័យអង្កេតសេដ្ឋកិច្ចកម្ពុជា ២០២៤ និងធនាគារពិភពលោក។',
    nationalRank: 'ទូទាំងប្រទេស',
    urbanRank: 'ភ្នំពេញ',
    ruralRank: 'តាមខេត្ត',
    benchmarksTitle: 'តួលេខគោលនៅកម្ពុជា (២០២៦)',
    minWageLabel: 'ប្រាក់ខែគោលរោងចក្រ (មករា ២០២៧)',
    taxThresholdLabel: 'កម្រិតរួចពន្ធប្រាក់ខែ (០%)',
    nationalMedianLabel: 'ចំណូលកណ្តាលទូទាំងប្រទេស',
    ppAvgLabel: 'ប្រាក់ខែមធ្យមនៅភ្នំពេញ',
    householdNote: 'ការគណនាគ្រួសារផ្អែកលើសមាជិកមធ្យម ៤,១ នាក់ក្នុងមួយគ្រួសារ។',
  },
  heightModal: {
    title: 'ព័ត៌មានលម្អិតអំពីកម្ពស់',
    subtitle: 'ប្រៀបធៀបកម្ពស់អ្នកជាមួយប្រជាជនកម្ពុជា និងពិភពលោក។',
    cambodiaAvg: 'មធ្យមភាគកម្ពុជា',
    worldAvg: 'មធ្យមភាគពិភពលោក',
    tallerThanCambodia: 'ខ្ពស់ជាងអ្នកនៅកម្ពុជា',
    tallerThanWorld: 'ខ្ពស់ជាងអ្នកលើពិភពលោក',
  },
  weightModal: {
    title: 'ព័ត៌មានលម្អិតអំពីទម្ងន់',
    subtitle: 'ប្រៀបធៀបទម្ងន់ធៀបនឹងកម្ពស់របស់អ្នកជាមួយមធ្យមភាគកម្ពុជា។',
    yourBmi: 'កម្រិតរបស់អ្នក',
    cambodiaMedian: 'កម្រិតកណ្តាលកម្ពុជា',
    cdhsBreakdownTitle: 'ទិន្នន័យស្ត្រីអាយុ ១៥–៤៩ ឆ្នាំ (២០២១–២២)',
    disclaimer:
      'កំណត់សម្គាល់៖ ទិន្នន័យសុខភាពកម្ពុជា ២០២១–២២ ផ្តោតលម្អិតលើស្ត្រីអាយុ ១៥–៤៩ ឆ្នាំ (មធ្យម ២២,៩)។ ទិន្នន័យបុរសផ្អែកលើការប៉ាន់ស្មានរបស់អង្គការសុខភាពពិភពលោក។',
  },
  relationshipsModal: {
    title: 'អាពាហ៍ពិពាហ៍ និងកូនតាមវ័យ',
    subtitle: 'ទិន្នន័យពីជំរឿនប្រជាជន និងអង្កេតប្រជាសាស្ត្រកម្ពុជា។',
    medianFirstMarriage: 'អាយុរៀបការដំបូងជាទូទៅ',
    childrenTitle: 'ចំនួនកូនក្នុងក្រុមអាយុនេះ',
  },
  educationModal: {
    title: 'កម្រិតការសិក្សានៅកម្ពុជា',
    subtitle: 'ប្រៀបធៀបការសិក្សាអ្នកជាមួយមនុស្សពេញវ័យក្នុងតំបន់នេះ។',
    insight:
      'ការរៀនចប់វិទ្យាល័យ ឬបរិញ្ញាបត្រ បានដាក់អ្នកឱ្យខ្ពស់ជាងមធ្យមភាគប្រជាជនទូទៅរួចទៅហើយ។',
  },
  assetsModal: {
    title: 'អត្រាគ្រួសារមានទ្រព្យសម្បត្តិ',
    subtitle: 'ភាគរយគ្រួសារកម្ពុជាដែលមានរបស់នីមួយៗ (២០២១–២២)។',
    owned: 'មាន',
    notSelected: 'មិនបានរើស',
  },

  shareModal: {
    title: 'កាតចែករំលែក',
    subtitle: 'ងាយស្រួលផុសលើតេឡេក្រាម ឬហ្វេសប៊ុក — លាក់ប្រាក់ខែជាក់ស្តែងជាស្រេច។',
    hideExactSalary: 'លាក់ចំនួនប្រាក់ខែពិត',
    hideExactSalaryDesc: 'បង្ហាញតែភាគរយ ដើម្បីចែករំលែកដោយស្រួលចិត្ត។',
    downloadPng: 'ទាញយករូបភាព',
    copyText: 'ចម្លងអត្ថបទ',
    copied: 'បានចម្លង',
    cardHeader: 'អ្នកធ្វើបានល្អហើយ។',
    cardTagline: 'ជីវិតពិតនៅកម្ពុជា',
    cardIncomeLine: (topPct, area, exactSalary) => {
      const areaTxt =
        area === 'urban'
          ? 'អ្នកនៅភ្នំពេញ'
          : area === 'rural'
            ? 'អ្នកតាមខេត្ត'
            : 'មនុស្សពេញវ័យនៅកម្ពុជា';
      return exactSalary
        ? `ចំណូល៖ លំដាប់ ${topPct} នៃ${areaTxt} (${exactSalary})`
        : `ចំណូល៖ លំដាប់ ${topPct} នៃ${areaTxt}`;
    },
    cardHeightLine: (tallerPct, sex) =>
      `កម្ពស់៖ ខ្ពស់ជាង ${tallerPct}% នៃ${sex === 'male' ? 'បុរស' : 'ស្ត្រី'}កម្ពុជា`,
    cardEduLine: (higherPct, level) =>
      level === 'primary_or_less'
        ? 'ការសិក្សា៖ ស្ថិតក្នុងមូលដ្ឋានទូទៅនៅកម្ពុជា'
        : `ការសិក្សា៖ ខ្ពស់ជាង ${higherPct}% នៃមនុស្សពេញវ័យ`,
    cardMarriageLine: (pct, status, bucket) => {
      const s =
        status === 'never'
          ? 'នៅលីវ'
          : status === 'now'
            ? 'រៀបការហើយ'
            : 'ធ្លាប់រៀបការ';
      return `អាពាហ៍ពិពាហ៍៖ ${pct}% នៃអ្នកអាយុ ${bucket} ឆ្នាំ ${s}`;
    },
    cardClosing: 'តួលេខគ្រាន់តែជាទស្សនវិស័យ — មិនមែនសម្រាប់ប្រៀបធៀបដាក់សម្ពាធខ្លួនឯងទេ។',
    cardFooter: 'ឯកជនភាព ១០០% · គណនាលើម៉ាស៊ីនអ្នក · ទិន្នន័យស្ថិតិកម្ពុជា',
  },

  sourcesTitle: 'ប្រភពទិន្នន័យ',
  sourcesToggleShow: 'មើលប្រភពទិន្នន័យ',
  sourcesToggleHide: 'លាក់ប្រភព',
  sourcesIntro:
    'ការគណនាទាំងអស់ធ្វើឡើងលើម៉ាស៊ីនអ្នកផ្ទាល់ មិនផ្ញើទិន្នន័យទៅណាឡើយ។',
  sourcesHowItWorksTitle: 'របៀបគណនា',
  sourcesHowItWorksItems: [
    {
      title: 'ចំណូល',
      body: 'បម្លែងចំណូលជាដុល្លារប្រចាំខែ (៤,០៥០ ៛/$) រួចប្រៀបធៀបលើខ្សែកោងចំណូលតាមតំបន់ អាយុ និងផ្ទាល់ខ្លួន ឬគ្រួសារ។ ការប្រៀបធៀបជាមួយពិភពលោក និងអាស៊ី មានលៃតម្រូវតាមតម្លៃជីវភាព (PPP)។',
    },
    {
      title: 'កម្ពស់ និងទម្ងន់',
      body: 'គណនាកម្រិតទម្ងន់ BMI (ទម្ងន់ ÷ កម្ពស់²) ហើយប្រៀបធៀបកម្ពស់ និង BMI ជាមួយមធ្យមភាគ និងគម្លាតស្តង់ដារតាមភេទ ទាំងនៅកម្ពុជា និងពិភពលោក។',
    },
    {
      title: 'ជីវិត ការសិក្សា និងទ្រព្យសម្បត្តិ',
      body: 'ប្រៀបធៀបផ្ទាល់ជាមួយតារាងស្ថិតិប្រជាជនតាមភេទ ក្រុមអាយុ និងតំបន់ ព្រមទាំងបង្ហាញរបស់ប្រើប្រាស់ដែលកម្រជាងគេក្នុងចំណោមរបស់ដែលអ្នកបានរើស។',
    },
  ],
  sourcesRankNote:
    'ចំណាំ៖ «លំដាប់ ១០%» មានន័យថាអ្នកស្ថិតក្នុងក្រុម ១០% ខាងលើ (គណនាចន្លោះ ០,១% ដល់ ៩៩,៩%)។',
  sourcesCaveat:
    'កំណត់សម្គាល់៖ ចំណូលផ្អែកលើអង្កេតសេដ្ឋកិច្ចកម្ពុជា ២០២៤, ប្រាក់ខែគោលរោងចក្រ មករា ២០២៧ ($២១២) និងធនាគារពិភពលោក។ កម្ពស់ និងទម្ងន់ផ្អែកលើអង្កេតសុខភាពកម្ពុជា ២០២១–២២ និងអង្គការសុខភាពពិភពលោក។ អាពាហ៍ពិពាហ៍ និងការសិក្សាផ្អែកលើជំរឿនប្រជាជន។',
  privacyFooter: 'គ្មានការចូលគណនី · មិនរក្សាទុកទិន្នន័យរបស់អ្នក',
  viewSourceCode: 'ចូលមើលកូដ',
  madeBy: 'បង្កើតដោយ',
};
