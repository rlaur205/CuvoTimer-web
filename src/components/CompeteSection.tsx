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
  const [activeTab, setActiveTab] = useState<'rooms' | 'tournament'>('rooms');
  const [screenIndex, setScreenIndex] = useState(0);

  const content = activeTab === 'rooms' ? t.compete.rooms : t.compete.tournament;
  const screenLabels = activeTab === 'rooms' ? t.compete.roomsScreens : t.compete.tournamentScreens;

  const handleTabChange = (next: 'rooms' | 'tournament') => {
    setActiveTab(next);
    setScreenIndex(0);
  };

  const phoneMedia = (() => {
    if (activeTab === 'rooms') {
      if (screenIndex === 0) {
        return {
          videoSrc: !isBrutal ? '/media/videos/room-classic.mp4' : undefined,
          imageSrc: isBrutal ? '/media/screens/room-retro-timer.png' : undefined,
          posterSrc: '/media/screens/room-classic-timer.png',
          alt: 'CuvoTimer private online room',
        };
      }
      return {
        imageSrc: isBrutal
          ? '/media/screens/room-retro-done.png'
          : '/media/screens/room-classic-done.png',
        alt: 'CuvoTimer private room finished round',
      };
    }

    const tournamentImages = [
      '/media/screens/comp-timer.png',
      '/media/screens/comp-config.png',
      '/media/screens/comp-result.png',
    ];
    return {
      imageSrc: tournamentImages[screenIndex] ?? tournamentImages[0],
      alt: 'CuvoTimer tournament simulator',
    };
  })();

  return (
    <section id="compete" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--fg-secondary)]">
              <span
                className={`h-1.5 w-1.5 rounded-[2px] ${
                  isBrutal ? 'bg-[#1D2520]' : 'bg-[#4A8BFF]'
                }`}
              />
              <span>{t.compete.eyebrow}</span>
            </div>
            <h2 className="mt-2.5 text-3xl sm:text-5xl font-medium tracking-tight text-[var(--fg)]">
              {t.compete.title}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[var(--fg-secondary)]">
              {t.compete.subtitle}
            </p>
          </div>

          {/* Tab Switcher */}
          <div
            className={`inline-flex p-1 self-start ${
              isBrutal
                ? 'rounded-xl border-2 border-[#1D2520] bg-[#FFFBEE] shadow-[3px_3px_0px_#1D2520]'
                : 'rounded-xl border border-[rgba(238,242,248,0.1)] bg-[#111620]'
            }`}
          >
            <button
              type="button"
              onClick={() => handleTabChange('rooms')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'rooms'
                  ? isBrutal
                    ? 'bg-[#D9F369] text-[#1D2520] border border-[#1D2520]'
                    : 'bg-[#EEF2F8] text-[#090C12]'
                  : isBrutal
                  ? 'text-[#4A524C] hover:text-[#1D2520]'
                  : 'text-[#9BA6B8] hover:text-[#EEF2F8]'
              }`}
            >
              <Users className="h-4 w-4 stroke-[1.5]" />
              <span>{t.compete.tabs.rooms}</span>
            </button>
            <button
              type="button"
              onClick={() => handleTabChange('tournament')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'tournament'
                  ? isBrutal
                    ? 'bg-[#FFD269] text-[#1D2520] border border-[#1D2520]'
                    : 'bg-[#EEF2F8] text-[#090C12]'
                  : isBrutal
                  ? 'text-[#4A524C] hover:text-[#1D2520]'
                  : 'text-[#9BA6B8] hover:text-[#EEF2F8]'
              }`}
            >
              <Trophy className="h-4 w-4 stroke-[1.5]" />
              <span>{t.compete.tabs.tournament}</span>
            </button>
          </div>
        </div>

        {/* Content Card */}
        <div className="cuvo-surface mt-10 p-6 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span
                className={`inline-block px-2.5 py-1 text-xs font-medium ${
                  isBrutal
                    ? 'rounded-lg border-2 border-[#1D2520] bg-[#D9CEFF] text-[#1D2520]'
                    : 'rounded-md border border-[rgba(74,139,255,0.3)] bg-[rgba(74,139,255,0.12)] text-[#8AB4FF]'
                }`}
              >
                {content.badge}
              </span>

              <h3 className="mt-4 text-2xl sm:text-4xl font-medium tracking-tight text-[var(--fg)]">
                {content.headline}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[var(--fg-secondary)]">
                {content.desc}
              </p>

              <ul className="mt-6 space-y-3">
                {content.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-3 text-sm sm:text-base text-[var(--fg)]">
                    <Check
                      className={`h-4 w-4 shrink-0 stroke-[1.75] ${
                        isBrutal ? 'text-[#1D2520]' : 'text-[#4A8BFF]'
                      }`}
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              {/* Interactive Screen Selector for the main Phone */}
              <div className="mt-8 flex flex-wrap items-center gap-2">
                {screenLabels.map((label, idx) => {
                  const active = screenIndex === idx;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setScreenIndex(idx)}
                      className={`cuvo-btn h-9 px-3.5 text-xs font-medium cursor-pointer ${
                        active
                          ? isBrutal
                            ? 'bg-[#D9F369] text-[#1D2520]'
                            : 'bg-[#EEF2F8] text-[#090C12]'
                          : isBrutal
                          ? 'bg-[#F6F0DD] text-[#1D2520]'
                          : 'border border-[rgba(238,242,248,0.12)] bg-[#181F2D] text-[#9BA6B8] hover:text-[#EEF2F8]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <PhoneMockup
                mode={mode}
                videoSrc={phoneMedia.videoSrc}
                imageSrc={phoneMedia.imageSrc}
                posterSrc={phoneMedia.posterSrc}
                alt={phoneMedia.alt}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
