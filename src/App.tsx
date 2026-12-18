import { useEffect, useMemo, useState, type CSSProperties } from 'react';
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
import { DetailsModal } from './components/DetailsModal';
import { ShareCardModal } from './components/ShareCardModal';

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
  const [shareOpen, setShareOpen] = useState(false);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [presetIndex, setPresetIndex] = useState<number>(-1);

  useEffect(() => {
    document.documentElement.lang = 'km';
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota issues
    }
  }, [profile]);

  const stats = useMemo(() => computePerspective(profile), [profile]);

  const handleProfileChange = (next: UserProfile) => {
    setProfile(next);
    setPresetIndex(-1);
  };

  const handleReset = () => {
    setProfile(DEFAULT_PROFILE);
    setPresetIndex(-1);
  };

  const handleRandomProfile = () => {
    const samples = statsData.sampleProfiles;
    const nextIndex = (presetIndex + 1) % samples.length;
    const sample = samples[nextIndex];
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
  };

  const activePresetLabel =
    presetIndex >= 0 ? statsData.sampleProfiles[presetIndex].labelKm : null;

  return (
    <div className="min-h-screen bg-[#F6F6F3] text-[#1A1A18] flex flex-col">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="w-full border-b border-[#E6E6DF] bg-[#F6F6F3]/95 backdrop-blur-xs">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-8">
          {/* Zone 1: Single-line brand lockup */}
          <a
            href="#overview"
            className="text-[15.5px] sm:text-[17px] font-bold text-[#133424] whitespace-nowrap min-w-0 truncate focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#133424] rounded-md"
          >
            {t.brand}
          </a>

          {/* Zone 2: Clean single-line Khmer nav links */}
          <nav className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#52524B]">
            <a
              href="#overview"
              className="hover:text-[#133424] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navOverview}
            </a>
            <a
              href="#regional"
              className="hover:text-[#133424] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navRegional}
            </a>
            <a
              href="#sources"
              onClick={() => setSourcesOpen(true)}
              className="hover:text-[#133424] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navSources}
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setShareOpen(true)}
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
            onOpenShare={() => setShareOpen(true)}
            activePresetLabel={activePresetLabel}
            t={t}
          />

          <PerspectiveCards
            profile={profile}
            stats={stats}
            onOpenDetails={(topic) => setDetailTopic(topic)}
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
                className="font-medium text-[#173324] hover:text-[#2A5C40] hover:underline underline-offset-4 transition-colors duration-[var(--duration-quick)] ease-[var(--ease-smooth-out)] whitespace-nowrap py-1 sm:py-0"
              >
                {t.viewSourceCode}
              </a>
            </div>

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

                <p className="text-[12px] text-[#66665E] leading-relaxed max-w-4xl">
                  {t.sourcesCaveat}
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <DetailsModal
        topic={detailTopic}
        onClose={() => setDetailTopic(null)}
        profile={profile}
        stats={stats}
        t={t}
      />

      <ShareCardModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        profile={profile}
        stats={stats}
      />
    </div>
  );
}
