import { useModeScreens } from '../data/modeScreens';
import { useState } from 'react';
import { Check, Trophy, Users } from 'lucide-react';
import { DesignMode, Translations } from '../i18n/translations';
import { PhoneMockup } from './PhoneMockup';

interface CompeteSectionProps {
  mode: DesignMode;
  t: Translations;
}

export function CompeteSection({ mode, t }: CompeteSectionProps) {
  const isBrutal = mode === 'brutal';
  const screens = useModeScreens();
  const [activeTab, setActiveTab] = useState<'rooms' | 'tournament'>('rooms');
  const [screenIndex, setScreenIndex] = useState(0);

  const content = activeTab === 'rooms' ? t.compete.rooms : t.compete.tournament;
  const screenLabels = activeTab === 'rooms' ? t.compete.roomsScreens : t.compete.tournamentScreens;

  const handleTabChange = (next: 'rooms' | 'tournament') => {
    setActiveTab(next);
    setScreenIndex(0);
  };

  const getMediaForIndex = (idx: number) => {
    if (activeTab === 'rooms') {
      if (idx === 0) {
        return {
          videoSrc: !screens['room-timer'] && !isBrutal ? '/media/videos/room-classic.mp4' : undefined,
          imageSrc: screens['room-timer'] ?? (isBrutal ? '/media/screens/room-retro-timer.png' : undefined),
          posterSrc: screens['room-timer'] ?? '/media/screens/room-classic-timer.png',
          alt: 'CuvoTimer private online room',
        };
      }
      return {
        imageSrc: screens['room-done'] ?? (isBrutal
          ? '/media/screens/room-retro-done.png'
          : '/media/screens/room-classic-done.png'),
        alt: 'CuvoTimer private room finished round',
      };
    }

    const tournamentImages = [
      screens['comp-timer'] ?? '/media/screens/comp-timer.png',
      screens['comp-config'] ?? '/media/screens/comp-config.png',
      screens['comp-result'] ?? '/media/screens/comp-result.png',
    ];
    return {
      imageSrc: tournamentImages[idx] ?? tournamentImages[0],
      alt: 'CuvoTimer tournament simulator',
    };
  };

  const primaryMedia = getMediaForIndex(screenIndex);
  const secondaryIndex = (screenIndex + 1) % screenLabels.length;
  const secondaryMedia = getMediaForIndex(secondaryIndex);

  return (
    <section id="compete" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1520px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            {isBrutal ? (
              <span className="inline-block rounded-xl border-[2.5px] border-[#1D2520] bg-[#FF907F] px-3.5 py-1 font-mono-num text-xs font-extrabold uppercase tracking-wider text-[#1D2520] shadow-[4px_4px_0px_#1D2520]">
                03 // {t.compete.eyebrow}
              </span>
            ) : (
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--fg-secondary)]">
                <span className="eyebrow-dot h-1.5 w-1.5 rounded-[2px] bg-[#4A8BFF]" />
                <span>{t.compete.eyebrow}</span>
              </div>
            )}
            <h2
              className={`mt-3 text-3xl sm:text-5xl xl:text-6xl tracking-tight text-[var(--fg)] ${
                isBrutal ? 'font-extrabold uppercase' : 'font-semibold'
              }`}
            >
              {t.compete.title}
            </h2>
            <p
              className={`mt-3 leading-relaxed ${
                isBrutal
                  ? 'rounded-2xl border-[2.5px] border-[#1D2520] bg-[#FFFBEE] px-4 py-3 font-mono-num text-sm font-bold text-[#1D2520] shadow-[4px_4px_0px_#1D2520]'
                  : 'text-base sm:text-lg text-[var(--fg-secondary)]'
              }`}
            >
              {t.compete.subtitle}
            </p>
          </div>

          {/* Tab Switcher */}
          <div
            className={`compete-tabs inline-flex p-1.5 self-start ${
              isBrutal
                ? 'rounded-2xl border-[2.5px] border-[#1D2520] bg-[#FFFBEE] shadow-[5px_5px_0px_#1D2520]'
                : 'rounded-xl border border-white/[0.1] bg-[#0D111A]'
            }`}
          >
            <button
              type="button"
              data-active={activeTab === 'rooms'}
              onClick={() => handleTabChange('rooms')}
              className={`compete-tab inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm transition-colors cursor-pointer ${
                isBrutal ? 'rounded-xl font-mono-num font-extrabold uppercase' : 'rounded-lg font-medium'
              } ${
                activeTab === 'rooms'
                  ? isBrutal
                    ? 'bg-[#D9F369] text-[#1D2520] border-2 border-[#1D2520]'
                    : 'bg-[#EEF2F8] text-[#05070B]'
                  : isBrutal
                  ? 'text-[#53574F] hover:text-[#1D2520]'
                  : 'text-[#96A2B6] hover:text-[#EEF2F8]'
              }`}
            >
              <Users className="h-4 w-4 stroke-[1.75]" />
              <span>{t.compete.tabs.rooms}</span>
            </button>
            <button
              type="button"
              data-active={activeTab === 'tournament'}
              onClick={() => handleTabChange('tournament')}
              className={`compete-tab inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm transition-colors cursor-pointer ${
                isBrutal ? 'rounded-xl font-mono-num font-extrabold uppercase' : 'rounded-lg font-medium'
              } ${
                activeTab === 'tournament'
                  ? isBrutal
                    ? 'bg-[#FFD269] text-[#1D2520] border-2 border-[#1D2520]'
                    : 'bg-[#EEF2F8] text-[#05070B]'
                  : isBrutal
                  ? 'text-[#53574F] hover:text-[#1D2520]'
                  : 'text-[#96A2B6] hover:text-[#EEF2F8]'
              }`}
            >
              <Trophy className="h-4 w-4 stroke-[1.75]" />
              <span>{t.compete.tabs.tournament}</span>
            </button>
          </div>
        </div>

        {/* Wide Dual-Phone Stage Card */}
        <div className="studio-card mt-10 overflow-hidden">
          {isBrutal && (
            <div className="flex items-center justify-between border-b-[3px] border-[#1D2520] bg-[#D9CEFF] px-6 py-2.5">
              <span className="font-mono-num text-xs font-extrabold uppercase tracking-wider text-[#1D2520]">
                {activeTab === 'rooms' ? 'MODE // ONLINE ROOMS' : 'MODE // WCA TOURNAMENT'}
              </span>
              <span className="rounded-xl border-2 border-[#1D2520] bg-[#FFFBEE] px-2.5 py-0.5 font-mono-num text-[11px] font-extrabold uppercase text-[#1D2520]">
                {content.badge}
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 items-center gap-10 p-6 sm:p-10 lg:p-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              {!isBrutal && (
                <span className="compete-badge inline-block rounded-md border border-[rgba(74,139,255,0.3)] bg-[rgba(74,139,255,0.12)] px-2.5 py-1 text-xs font-medium text-[#8AB4FF]">
                  {content.badge}
                </span>
              )}

              {isBrutal ? (
                <div
                  className={`inline-block rounded-2xl border-[2.5px] border-[#1D2520] px-4 py-2 shadow-[5px_5px_0px_#1D2520] ${
                    activeTab === 'rooms' ? 'bg-[#FFD269]' : 'bg-[#D9F369]'
                  }`}
                >
                  <h3 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#1D2520]">
                    {content.headline}
                  </h3>
                </div>
              ) : (
                <h3 className="mt-4 text-2xl sm:text-4xl font-semibold tracking-tight text-[var(--fg)]">
                  {content.headline}
                </h3>
              )}

              {isBrutal ? (
                <div className="mt-5 overflow-hidden rounded-2xl border-[2.5px] border-[#1D2520] bg-[#FFFBEE] shadow-[4px_4px_0px_#1D2520]">
                  <div className="flex items-center justify-between border-b-2 border-[#1D2520] bg-[#A8E7CB] px-3.5 py-1.5 font-mono-num text-[11px] font-extrabold uppercase tracking-wider text-[#1D2520]">
                    <span>{activeTab === 'rooms' ? 'SYNC // HEAD-TO-HEAD' : 'WCA // MULTI-ROUND'}</span>
                    <span>READY</span>
                  </div>
                  <p className="px-4 py-3 text-base font-semibold leading-relaxed text-[#1D2520]">
                    {content.desc}
                  </p>
                </div>
              ) : (
                <p className="mt-3 text-base leading-relaxed text-[var(--fg-secondary)]">
                  {content.desc}
                </p>
              )}

              <ul className="mt-6 space-y-2.5">
                {content.points.map((pt, i) => {
                  const rowBgs = ['#D9F369', '#A8E7CB', '#FFD269'];
                  const rowBg = rowBgs[i % rowBgs.length];
                  return (
                    <li
                      key={pt}
                      style={isBrutal ? { backgroundColor: rowBg } : undefined}
                      className={`flex items-center gap-3 text-sm sm:text-base text-[var(--fg)] ${
                        isBrutal
                          ? 'rounded-2xl border-[2.5px] border-[#1D2520] px-4 py-2.5 font-bold text-[#1D2520] shadow-[3px_3px_0px_#1D2520]'
                          : 'font-medium'
                      }`}
                    >
                      {isBrutal ? (
                        <span className="flex h-6 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#1D2520] bg-[#1D2520] font-mono-num text-[11px] font-extrabold text-[#D9F369]">
                          0{i + 1}
                        </span>
                      ) : (
                        <Check className="compete-check h-4 w-4 shrink-0 stroke-[1.75] text-[#4A8BFF]" />
                      )}
                      <span>{pt}</span>
                    </li>
                  );
                })}
              </ul>

              {isBrutal && (
                <div className="mt-6 flex items-center justify-between rounded-2xl border-[2.5px] border-[#1D2520] bg-[#1D2520] px-4 py-2.5 font-mono-num text-xs font-extrabold uppercase text-[#D9F369] shadow-[4px_4px_0px_#FFD269]">
                  <span>{activeTab === 'rooms' ? 'CODE: CUVO-3X3' : 'ROUNDS: 1–4'}</span>
                  <span className="text-[#FFFBEE]">
                    {activeTab === 'rooms' ? 'LIVE SYNC 100%' : 'OFFICIAL +2 / DNF'}
                  </span>
                </div>
              )}

              {/* Screen Selector */}
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                {screenLabels.map((label, idx) => {
                  const active = screenIndex === idx;
                  return (
                    <button
                      key={label}
                      type="button"
                      data-active={active}
                      onClick={() => setScreenIndex(idx)}
                      className={`compete-screen-btn cursor-pointer transition-colors ${
                        isBrutal
                          ? 'h-10 rounded-xl border-[2.5px] border-[#1D2520] px-4 font-mono-num text-xs font-extrabold uppercase shadow-[3px_3px_0px_#1D2520]'
                          : 'h-9 rounded-xl px-3.5 text-xs font-medium'
                      } ${
                        active
                          ? isBrutal
                            ? 'bg-[#FF907F] text-[#1D2520]'
                            : 'bg-[#EEF2F8] text-[#05070B]'
                          : isBrutal
                          ? 'bg-[#D9CEFF] text-[#1D2520]'
                          : 'border border-white/[0.12] bg-[#151C29] text-[#96A2B6] hover:text-[#EEF2F8]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dual-Phone Depth Stage */}
            <div className="lg:col-span-7 flex items-center justify-center">
              <div
                className={
                  isBrutal
                    ? 'relative flex items-center justify-center rounded-3xl border-[2.5px] border-[#1D2520] bg-[#F6F0DD] p-6 sm:p-8 shadow-[5px_5px_0px_#1D2520]'
                    : 'relative flex items-center justify-center'
                }
              >
                <div className="relative z-20">
                  {isBrutal && (
                    <div
                      aria-hidden="true"
                      className={`hidden sm:block absolute -top-3 -left-5 z-30 -rotate-3 rounded-xl border-[2.5px] border-[#1D2520] px-3 py-1 font-mono-num text-[11px] font-extrabold uppercase text-[#1D2520] shadow-[3px_3px_0px_#1D2520] ${
                        activeTab === 'rooms' ? 'bg-[#D9F369]' : 'bg-[#FF907F]'
                      }`}
                    >
                      {activeTab === 'rooms' ? 'LIVE SYNC' : 'WCA SIM'}
                    </div>
                  )}
                  <PhoneMockup
                    mode={mode}
                    size="md"
                    videoSrc={primaryMedia.videoSrc}
                    imageSrc={primaryMedia.imageSrc}
                    posterSrc={primaryMedia.posterSrc}
                    alt={primaryMedia.alt}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setScreenIndex(secondaryIndex)}
                  aria-label={screenLabels[secondaryIndex]}
                  className="hidden sm:block relative z-10 -ml-12 lg:-ml-14 rotate-8 scale-[0.76] opacity-60 hover:opacity-90 transition-opacity duration-200 cursor-pointer focus:outline-none"
                >
                  <PhoneMockup
                    mode={mode}
                    size="md"
                    subdued
                    imageSrc={secondaryMedia.imageSrc ?? secondaryMedia.posterSrc}
                    alt={secondaryMedia.alt}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
