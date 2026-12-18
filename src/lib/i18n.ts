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
  sourcesCaveat: string;
  privacyFooter: string;
}

export const km: Translations = {
  brand: 'អ្នកកំពុងដើរលើផ្លូវត្រូវ · កម្ពុជា',
  navOverview: 'ទិដ្ឋភាពទូទៅ',
  navRegional: 'តំបន់អាស៊ាន',
  navSources: 'ប្រភពទិន្នន័យ',
  navShareCta: 'កាតចែករំលែក',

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
  monthUnit: 'ខែ',
  currencyUsd: 'ដុល្លារ ($)',
  currencyKhr: 'រៀល (៛)',
  individual: 'បុគ្គល',
  household: 'គ្រួសារ',
  taxExemptAbove: 'លើសកម្រិតលើកលែងពន្ធប្រាក់បៀវត្ស ១,៥ លានរៀល',
  taxExemptBelow: 'ស្ថិតក្នុងកម្រិតលើកលែងពន្ធ ១,៥ លានរៀល',
  height: 'កម្ពស់',
  heightUnitCm: 'ស.ម',
  heightUnitFtIn: 'ហ្វីត / អ៊ីញ',
  unitFt: 'ហ្វីត',
  unitIn: 'អ៊ីញ',
  weight: 'ទម្ងន់',
  weightUnitKg: 'គ.ក្រ',
  weightUnitLb: 'ផោន',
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
  priceAdjusted: 'គិតតាមអំណាចទិញ',
  nominal: 'គិតជាដុល្លារជាក់ស្តែង',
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

  weightTitle: 'ទម្ងន់ និងសន្ទស្សន៍ម៉ាសរាងកាយ',
  ofSexByBmi: (sex) =>
    `នៃ${sex === 'male' ? 'បុរស' : 'ស្ត្រី'}នៅកម្ពុជាតាមសន្ទស្សន៍ម៉ាសរាងកាយ`,
  bmiLabel: 'សន្ទស្សន៍ម៉ាស',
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
    `${pct}% នៃមនុស្សពេញវ័យនៅកម្ពុជាស្ថិតក្នុងកម្រិតនេះ។`,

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
      area === 'urban'
        ? 'គ្រួសារនៅទីក្រុង'
        : area === 'rural'
          ? 'គ្រួសារតាមខេត្ត'
          : 'គ្រួសារនៅកម្ពុជា';
    return `មានតែ ${pct}% នៃ${scope}ប៉ុណ្ណោះដែលមាន${names[asset]}។`;
  },
  assetsNoneSub:
    'ជ្រើសរើសទ្រព្យសម្បត្តិខាងឆ្វេង ដើម្បីប្រៀបធៀបជាមួយទិន្នន័យគ្រួសារកម្ពុជា។',
  assetsFootnote: 'ទិន្នន័យអង្កេតប្រជាសាស្ត្រ និងសុខភាពកម្ពុជា ២០២១–២២',

  regionalTitle: 'ចុះបើអ្នករកបានប្រាក់ចំណូលនេះនៅប្រទេសជិតខាង?',
  regionalSubtitle:
    'ប្រៀបធៀបអំណាចទិញជាក់ស្តែងនៃប្រាក់ខែអ្នកជាមួយប្រទេសក្នុងតំបន់អាស៊ាន។',
  regionalCountryNames: {
    vietnam: 'វៀតណាម',
    thailand: 'ថៃ',
    malaysia: 'ម៉ាឡេស៊ី',
    singapore: 'សិង្ហបុរី',
  },
  regionalEquivLabel: 'សមមូលអំណាចទិញ',

  close: 'បិទ',
  youMarker: 'អ្នក',
  medianMarker: 'មេដ្យាន',
  sourceLabel: 'ប្រភព',
  sourceNames: {
    demographics: 'ជំរឿនប្រជាជនទូទៅ (វិទ្យាស្ថានជាតិស្ថិតិ) និងទិន្នន័យក្រសួងសេដ្ឋកិច្ច',
    health: 'អង្កេតប្រជាសាស្ត្រ និងសុខភាពកម្ពុជា ២០២១–២២ និងអង្គការសុខភាពពិភពលោក',
    income: 'អង្កេតសេដ្ឋកិច្ចសង្គមកម្ពុជា ២០២៤ ក្រសួងការងារ ២០២៦ និងធនាគារពិភពលោក',
    global: 'ធនាគារពិភពលោក និងទិន្នន័យប្រៀបធៀបសកល',
  },
  incomeModal: {
    title: 'ព័ត៌មានលម្អិតអំពីប្រាក់ចំណូលនៅកម្ពុជា',
    subtitle:
      'គណនាតាមការបែងចែកលោការីតពីទិន្នន័យអង្កេតសេដ្ឋកិច្ចសង្គមកម្ពុជា ២០២៤ និងធនាគារពិភពលោក។',
    nationalRank: 'ទូទាំងប្រទេស',
    urbanRank: 'ភ្នំពេញ / ទីក្រុង',
    ruralRank: 'តាមខេត្ត / ជនបទ',
    benchmarksTitle: 'តួលេខគោលសំខាន់ៗនៅកម្ពុជា (២០២៦)',
    minWageLabel: 'ប្រាក់ឈ្នួលអប្បបរមាវិស័យកាត់ដេរ (មករា ២០២៦)',
    taxThresholdLabel: 'កម្រិតលើកលែងពន្ធលើប្រាក់បៀវត្ស (០%)',
    nationalMedianLabel: 'ប្រាក់ចំណូលមេដ្យានបុគ្គលទូទាំងប្រទេស',
    ppAvgLabel: 'ប្រាក់ខែមធ្យមក្នុងវិស័យផ្លូវការនៅភ្នំពេញ',
    householdNote:
      'របៀបគណនាគ្រួសារផ្អែកលើទំហំគ្រួសារមធ្យម ៤,១ នាក់នៅកម្ពុជា។',
  },
  heightModal: {
    title: 'ការបែងចែកកម្ពស់',
    subtitle: 'គណនាតាមខ្សែកោងធម្មតាពីទិន្នន័យសុខភាពកម្ពុជា និងទិន្នន័យសកល។',
    cambodiaAvg: 'មធ្យមភាគកម្ពុជា',
    worldAvg: 'មធ្យមភាគពិភពលោក',
    tallerThanCambodia: 'ខ្ពស់ជាងមនុស្សនៅកម្ពុជា',
    tallerThanWorld: 'ខ្ពស់ជាងមនុស្សលើពិភពលោក',
  },
  weightModal: {
    title: 'ទម្ងន់ និងសន្ទស្សន៍ម៉ាសរាងកាយ',
    subtitle: 'ប្រៀបធៀបសន្ទស្សន៍ម៉ាសរាងកាយរបស់អ្នកជាមួយមធ្យមភាគមនុស្សពេញវ័យនៅកម្ពុជា។',
    yourBmi: 'សន្ទស្សន៍ម៉ាសរបស់អ្នក',
    cambodiaMedian: 'មេដ្យានកម្ពុជា',
    cdhsBreakdownTitle: 'ទិន្នន័យស្ត្រីអាយុ ១៥–៤៩ ឆ្នាំ (អង្កេតសុខភាពកម្ពុជា ២០២១–២២)',
    disclaimer:
      'កំណត់សម្គាល់៖ តារាងអង្កេតសុខភាពកម្ពុជា ២០២១–២២ បោះពុម្ពផ្សាយលម្អិតចម្បងសម្រាប់ស្ត្រីអាយុ ១៥–៤៩ ឆ្នាំ (មធ្យម ២២,៩)។ ទិន្នន័យបុរសផ្អែកលើការប៉ាន់ស្មានអង្គការសុខភាពពិភពលោក។',
  },
  relationshipsModal: {
    title: 'អាពាហ៍ពិពាហ៍ និងគ្រួសារតាមក្រុមអាយុ',
    subtitle: 'ទិន្នន័យពីជំរឿនប្រជាជនទូទៅ និងអង្កេតប្រជាសាស្ត្រកម្ពុជា ២០២១–២២។',
    medianFirstMarriage: 'អាយុមេដ្យានពេលរៀបការដំបូង',
    childrenTitle: 'ចំនួនកូនតាមក្រុមអាយុ',
  },
  educationModal: {
    title: 'កម្រិតវប្បធម៌នៅកម្ពុជា',
    subtitle: 'ប្រៀបធៀបការសិក្សារបស់អ្នកជាមួយប្រជាជនក្នុងតំបន់ដែលបានជ្រើស។',
    insight:
      'ការបញ្ចប់វិទ្យាល័យ ឬបរិញ្ញាបត្រ បានដាក់អ្នកឱ្យស្ថិតក្នុងក្រុមខ្ពស់ជាងមធ្យមភាគថ្នាក់ជាតិរួចទៅហើយ។',
  },
  assetsModal: {
    title: 'អត្រាគ្រួសារដែលមានទ្រព្យសម្បត្តិ',
    subtitle: 'ភាគរយគ្រួសារនៅកម្ពុជាដែលមានសម្ភារៈនីមួយៗតាមអង្កេតឆ្នាំ ២០២១–២២។',
    owned: 'មាន',
    notSelected: 'មិនបានជ្រើស',
  },

  shareModal: {
    title: 'កាតសង្ខេបទិដ្ឋភាពជីវិត',
    subtitle:
      'រួចរាល់សម្រាប់ចែករំលែកលើតេឡេក្រាម ឬ ហ្វេសប៊ុក — លាក់ប្រាក់ខែជាក់ស្តែងជាលំនាំដើម។',
    hideExactSalary: 'លាក់ចំនួនប្រាក់ខែជាក់ស្តែង',
    hideExactSalaryDesc:
      'បង្ហាញតែភាគរយចំណាត់ថ្នាក់ ដើម្បីចែករំលែកដោយទំនុកចិត្ត។',
    downloadPng: 'ទាញយករូបភាព',
    copyText: 'ចម្លងអត្ថបទ',
    copied: 'បានចម្លង',
    cardHeader: 'អ្នកកំពុងធ្វើបានល្អណាស់។',
    cardTagline: 'ទិដ្ឋភាពជីវិតនៅកម្ពុជា',
    cardIncomeLine: (topPct, area, exactSalary) => {
      const areaTxt =
        area === 'urban'
          ? 'អ្នកទីក្រុងភ្នំពេញ'
          : area === 'rural'
            ? 'អ្នកតាមខេត្ត'
            : 'មនុស្សពេញវ័យនៅកម្ពុជា';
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
    cardFooter: 'ឯកជនភាព ១០០% · គណនាលើឧបករណ៍អ្នក · ទិន្នន័យស្ថិតិជាតិកម្ពុជា',
  },

  sourcesTitle: 'ប្រភពទិន្នន័យ និងវិធីសាស្ត្រ',
  sourcesToggleShow: 'បង្ហាញប្រភពទិន្នន័យ',
  sourcesToggleHide: 'លាក់ប្រភពទិន្នន័យ',
  sourcesIntro:
    'ការគណនាទាំងអស់ដំណើរការក្នុងកម្មវិធីរុករករបស់អ្នកផ្ទាល់ ដោយមិនផ្ញើទិន្នន័យទៅម៉ាស៊ីនមេណាមួយឡើយ។',
  sourcesCaveat:
    'កំណត់សម្គាល់៖ ចំណាត់ថ្នាក់ប្រាក់ចំណូលផ្អែកលើអង្កេតសេដ្ឋកិច្ចសង្គមកម្ពុជា ២០២៤, ប្រាក់ឈ្នួលអប្បបរមាវិស័យកាត់ដេរ មករា ២០២៦ ($២១០) និងធនាគារពិភពលោក។ កម្ពស់ និងសន្ទស្សន៍ម៉ាសរាងកាយផ្អែកលើអង្កេតសុខភាពកម្ពុជា ២០២១–២២ (ស្ត្រី ១៥–៤៩ ឆ្នាំ) និងទិន្នន័យអង្គការសុខភាពពិភពលោក។ ស្ថានភាពអាពាហ៍ពិពាហ៍ និងការសិក្សាផ្អែកលើជំរឿនប្រជាជនទូទៅ។',
  privacyFooter:
    'គ្មានការចូលគណនី · គ្មានការតាមដាន · ទិន្នន័យមិនចាកចេញពីឧបករណ៍អ្នកឡើយ',
};
