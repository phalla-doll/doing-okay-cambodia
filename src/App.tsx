import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { ChevronDown, ExternalLink, Lock } from 'lucide-react';
import {
  type UserProfile,
  computePerspective,
  statsData,
} from './lib/stats';
import { km as t } from './lib/i18n';
import { ProfileSidebar } from './components/ProfileSidebar';
import {
  type DetailModalTopic,
  PerspectiveCards,
} from './components/PerspectiveCards';

const DetailsModal = lazy(() =>
  import('./components/DetailsModal').then((m) => ({ default: m.DetailsModal }))
);
const ShareCardModal = lazy(() =>
  import('./components/ShareCardModal').then((m) => ({ default: m.ShareCardModal }))
);

const STORAGE_KEY = 'doing_okay_kh_profile_v1';

const DEFAULT_PROFILE: UserProfile = {
  area: 'national',
  age: 28,
  sex: 'male',
  incomeAmount: 500,
  currency: 'USD',
  period: 'monthly',
  incomeScope: 'individual',
  heightCm: 170,
  weightKg: 66,
  marriage: 'never',
  children: 'none',
  education: 'bachelor_plus',
  assets: ['smartphone', 'motorbike', 'laptop'],
};

function loadSavedProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_PROFILE, ...parsed };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export default function App() {
  const [profile, setProfile] = useState<UserProfile>(loadSavedProfile);
  const [detailTopic, setDetailTopic] = useState<DetailModalTopic | null>(null);
  const [hasOpenedDetails, setHasOpenedDetails] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [hasOpenedShare, setHasOpenedShare] = useState(false);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [presetIndex, setPresetIndex] = useState<number>(-1);
  const presetIndexRef = useRef<number>(-1);

  useEffect(() => {
    document.documentElement.lang = 'km';
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
      } catch {
        // Ignore storage quota issues
      }
    }, 250);
    return () => window.clearTimeout(timer);
  }, [profile]);

  const stats = useMemo(() => computePerspective(profile), [profile]);

  const handleProfileChange = useCallback((next: UserProfile) => {
    setProfile(next);
    presetIndexRef.current = -1;
    setPresetIndex(-1);
  }, []);

  const handleReset = useCallback(() => {
    setProfile(DEFAULT_PROFILE);
    presetIndexRef.current = -1;
    setPresetIndex(-1);
  }, []);

  const handleRandomProfile = useCallback(() => {
    const samples = statsData.sampleProfiles;
    const nextIndex = (presetIndexRef.current + 1) % samples.length;
    const sample = samples[nextIndex];
    presetIndexRef.current = nextIndex;
    setPresetIndex(nextIndex);
    setProfile({
      area: sample.area as UserProfile['area'],
      age: sample.age,
      sex: sample.sex as UserProfile['sex'],
      incomeAmount: sample.incomeAmount,
      currency: sample.currency as UserProfile['currency'],
      period: sample.period as UserProfile['period'],
      incomeScope: sample.incomeScope as UserProfile['incomeScope'],
      heightCm: sample.heightCm,
      weightKg: sample.weightKg,
      marriage: sample.marriage as UserProfile['marriage'],
      children: sample.children as UserProfile['children'],
      education: sample.education as UserProfile['education'],
      assets: sample.assets as UserProfile['assets'],
    });
  }, []);

  const handleOpenShare = useCallback(() => {
    setHasOpenedShare(true);
    setShareOpen(true);
  }, []);

  const handleCloseShare = useCallback(() => {
    setShareOpen(false);
  }, []);

  const handleOpenDetails = useCallback((topic: DetailModalTopic) => {
    setHasOpenedDetails(true);
    setDetailTopic(topic);
  }, []);

  const handleCloseDetails = useCallback(() => {
    setDetailTopic(null);
  }, []);

  const activePresetLabel =
    presetIndex >= 0 ? statsData.sampleProfiles[presetIndex].labelKm : null;

  return (
    <div className="min-h-screen bg-[#F6F6F3] text-[#1A1A18] flex flex-col">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="w-full border-b border-[#E6E6DF] bg-[#F6F6F3]/95 backdrop-blur-xs">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-8">
          {/* Zone 1: Single-line brand lockup */}
          <h1 className="text-[15.5px] sm:text-[17px] font-bold text-[#133424] whitespace-nowrap min-w-0 truncate">
            <a
              href="#overview"
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#133424] rounded-md"
            >
              {t.brand}
            </a>
          </h1>

          {/* Primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleOpenShare}
              className="min-h-[40px] sm:min-h-0 px-3.5 sm:px-4 py-2 rounded-full bg-[#133424] hover:bg-[#1E4733] text-[#D8F871] text-[13px] font-semibold motion-control cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#133424]"
            >
              {t.navShareCta}
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Workspace */}
      <main className="flex-1 w-full max-w-[1320px] mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[368px_minmax(0,1fr)] gap-4 sm:gap-6 items-start">
          <ProfileSidebar
            profile={profile}
            onChange={handleProfileChange}
            onReset={handleReset}
            onRandomProfile={handleRandomProfile}
            onOpenShare={handleOpenShare}
            activePresetLabel={activePresetLabel}
            t={t}
          />

          <PerspectiveCards
            profile={profile}
            stats={stats}
            onOpenDetails={handleOpenDetails}
            t={t}
          />
        </div>
      </main>

      {/* Collapsible Data Transparency Footer */}
      <footer
        id="sources"
        className="w-full border-t border-[#E6E6DF] bg-[#F1F1EC] mt-8 sm:mt-10"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:py-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5">
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px] text-[#55554E]">
              <Lock className="w-3.5 h-3.5 text-[#173324] shrink-0" />
              <span>{t.privacyFooter}</span>
              <span aria-hidden="true">·</span>
              <a
                href="https://github.com/phalla-doll/doing-okay-cambodia"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#173324] hover:text-[#2A5C40] hover:underline underline-offset-4 transition-colors duration-[var(--duration-quick)] ease-[var(--ease-smooth-out)] whitespace-nowrap py-1 sm:py-0"
              >
                <svg
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  aria-hidden="true"
                  className="w-3.5 h-3.5 shrink-0"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M8 0C3.58 0 0 3.58 0 8C0 11.54 2.29 14.53 5.47 15.59C5.87 15.66 6.02 15.42 6.02 15.21C6.02 15.02 6.01 14.39 6.01 13.72C4 14.09 3.48 13.23 3.32 12.78C3.23 12.55 2.84 11.84 2.5 11.65C2.22 11.5 1.82 11.13 2.49 11.12C3.12 11.11 3.57 11.7 3.72 11.94C4.44 13.15 5.59 12.81 6.05 12.6C6.12 12.08 6.33 11.73 6.56 11.53C4.78 11.33 2.92 10.64 2.92 7.58C2.92 6.71 3.23 5.99 3.74 5.43C3.66 5.23 3.38 4.41 3.82 3.31C3.82 3.31 4.49 3.1 6.02 4.13C6.66 3.95 7.34 3.86 8.02 3.86C8.7 3.86 9.38 3.95 10.02 4.13C11.55 3.09 12.22 3.31 12.22 3.31C12.66 4.41 12.38 5.23 12.3 5.43C12.81 5.99 13.12 6.7 13.12 7.58C13.12 10.65 11.25 11.33 9.47 11.53C9.76 11.78 10.01 12.26 10.01 13.01C10.01 14.08 10 14.94 10 15.21C10 15.42 10.15 15.67 10.55 15.59C13.71 14.53 16 11.53 16 8C16 3.58 12.42 0 8 0Z"
                  />
                </svg>
                {t.viewSourceCode}
              </a>
            </div>

            <div className="flex items-center gap-x-1.5 text-[13px] text-[#55554E]">
              <span className="whitespace-nowrap">
                {t.madeBy}{' '}
                <a
                  href="https://manthaa.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#173324] hover:text-[#2A5C40] hover:underline underline-offset-4 transition-colors duration-[var(--duration-quick)] ease-[var(--ease-smooth-out)] py-1 sm:py-0"
                >
                  Mantha
                </a>
              </span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setSourcesOpen((prev) => !prev)}
                aria-expanded={sourcesOpen}
                className="inline-flex items-center gap-1.5 min-h-[40px] sm:min-h-0 py-1.5 sm:py-0 text-[13px] font-semibold text-[#173324] hover:text-[#2A5C40] transition-colors duration-[var(--duration-quick)] ease-[var(--ease-smooth-out)] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span key={sourcesOpen ? 'hide' : 'show'} className="animate-text-swap">
                  {sourcesOpen ? t.sourcesToggleHide : t.sourcesToggleShow}
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-in-out)] ${
                    sourcesOpen ? 'rotate-180' : 'rotate-0'
                  }`}
                />
              </button>
            </div>
          </div>

          <div
            className="motion-accordion"
            data-open={sourcesOpen}
            aria-hidden={!sourcesOpen}
          >
            <div className="motion-accordion-inner">
              <div className="pt-4 border-t border-[#E2E2DA] flex flex-col gap-4 text-[13px] text-[#4E4E47]">
                <div className="flex flex-col gap-1">
                  <h2 className="text-[15px] font-bold text-[#181816]">
                    {t.sourcesTitle}
                  </h2>
                  <p className="text-[#5E5E56] max-w-3xl">{t.sourcesIntro}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {Object.entries(statsData.meta.sources).map(([key, src], idx) => (
                    <div
                      key={key}
                      className="motion-stagger-item h-full"
                      style={{ '--stagger-index': idx } as CSSProperties}
                    >
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noreferrer"
                        tabIndex={sourcesOpen ? 0 : -1}
                        className="group h-full rounded-[14px] bg-white border border-[#E4E4DC] hover:border-[#173324]/40 p-4 flex flex-col justify-between gap-2 motion-hover-lift"
                      >
                        <div className="font-semibold text-[#181816] group-hover:text-[#173324] transition-colors duration-[var(--duration-quick)] ease-[var(--ease-smooth-out)] leading-snug">
                          {t.sourceNames[key] || src.name}
                        </div>
                        <div className="flex items-center justify-between text-[12px] text-[#707068]">
                          <span className="tabular-nums">{src.year}</span>
                          <ExternalLink className="w-3.5 h-3.5 motion-hover-nudge" />
                        </div>
                      </a>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-[#E6E6DE] flex flex-col gap-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-[14px] font-bold text-[#181816]">
                      {t.sourcesHowItWorksTitle}
                    </h3>
                    <p className="text-[12px] text-[#66665E]">
                      {t.sourcesRankNote}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {t.sourcesHowItWorksItems.map((item, idx) => (
                      <div
                        key={item.title}
                        className="motion-stagger-item rounded-[14px] bg-[#FAFAF7] border border-[#E6E6DE] p-3.5 sm:p-4 flex flex-col gap-1.5"
                        style={{ '--stagger-index': idx + 4 } as CSSProperties}
                      >
                        <div className="font-semibold text-[#173324] text-[13px]">
                          {item.title}
                        </div>
                        <p className="text-[12.5px] text-[#55554E] leading-relaxed">
                          {item.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="text-[12px] text-[#66665E] leading-relaxed max-w-4xl">
                  {t.sourcesCaveat}
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Modals (code-split and mounted lazily on first open) */}
      <Suspense fallback={null}>
        {hasOpenedDetails && (
          <DetailsModal
            topic={detailTopic}
            onClose={handleCloseDetails}
            profile={profile}
            stats={stats}
            t={t}
          />
        )}
        {hasOpenedShare && (
          <ShareCardModal
            open={shareOpen}
            onClose={handleCloseShare}
            profile={profile}
            stats={stats}
          />
        )}
      </Suspense>
    </div>
  );
}
