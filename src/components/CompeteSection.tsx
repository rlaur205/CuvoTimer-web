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

  const content = activeTab === 'rooms' ? t.compete.rooms : t.compete.tournament;

  return (
    <section id="compete" className="py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span
              className={`inline-block text-xs font-mono-num font-bold uppercase tracking-widest ${
                isBrutal
                  ? 'rounded-sm border-[2.5px] border-[#1D2520] bg-[#FF907F] px-3 py-1 text-[#1D2520] shadow-[4px_4px_0px_#1D2520]'
                  : 'text-[#4A8BFF]'
              }`}
            >
              {t.compete.eyebrow}
            </span>
            <h2 className={`mt-4 text-3xl sm:text-5xl font-bold tracking-tight ${isBrutal ? 'uppercase' : ''}`}>
              {t.compete.title}
            </h2>
            <p className={`mt-3 text-base sm:text-lg ${isBrutal ? 'text-[#53574F]' : 'text-[#9AA4B2]'}`}>
              {t.compete.subtitle}
            </p>
          </div>

          {/* Tab Switcher */}
          <div
            className={`inline-flex p-1.5 self-start ${
              isBrutal
                ? 'rounded-sm border-[2.5px] border-[#1D2520] bg-[#FFFBEE] shadow-[5px_5px_0px_#1D2520]'
                : 'rounded-full border border-white/14 bg-white/5 backdrop-blur-md'
            }`}
          >
            <button
              type="button"
              onClick={() => setActiveTab('rooms')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                isBrutal ? 'rounded-sm font-mono-num uppercase' : 'rounded-full'
              } ${
                activeTab === 'rooms'
                  ? isBrutal
                    ? 'bg-[#D9F369] text-[#1D2520] border-2 border-[#1D2520]'
                    : 'bg-white text-[#070A0F]'
                  : isBrutal
                  ? 'text-[#53574F] hover:text-[#1D2520]'
                  : 'text-[#9AA4B2] hover:text-white'
              }`}
            >
              <Users className="h-4 w-4" />
              <span>{t.compete.tabs.rooms}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('tournament')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                isBrutal ? 'rounded-sm font-mono-num uppercase' : 'rounded-full'
              } ${
                activeTab === 'tournament'
                  ? isBrutal
                    ? 'bg-[#FFD269] text-[#1D2520] border-2 border-[#1D2520]'
                    : 'bg-white text-[#070A0F]'
                  : isBrutal
                  ? 'text-[#53574F] hover:text-[#1D2520]'
                  : 'text-[#9AA4B2] hover:text-white'
              }`}
            >
              <Trophy className="h-4 w-4" />
              <span>{t.compete.tabs.tournament}</span>
            </button>
          </div>
        </div>

        {/* Content Card */}
        <div className="glass-surface mt-10 overflow-hidden">
          {isBrutal && (
            <div className="flex items-center justify-between border-b-[3px] border-[#1D2520] bg-[#D9CEFF] px-6 py-2.5">
              <span className="font-mono-num text-xs font-extrabold uppercase tracking-wider text-[#1D2520]">
                {activeTab === 'rooms' ? 'MODE // ONLINE ROOMS' : 'MODE // WCA TOURNAMENT'}
              </span>
              <span className="rounded-sm border-2 border-[#1D2520] bg-[#FFFBEE] px-2 py-0.5 font-mono-num text-[11px] font-extrabold text-[#1D2520]">
                {content.badge}
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 items-center gap-7 p-5 sm:p-7 lg:grid-cols-12">
            <div className="lg:col-span-6">
              {!isBrutal && (
                <span className="inline-block px-3 py-1 text-[11px] font-mono-num font-bold uppercase tracking-wider rounded-full border border-[#4A8BFF]/40 bg-[#4A8BFF]/15 text-[#9EC0FF]">
                  {content.badge}
                </span>
              )}
              <h3 className={`text-2xl sm:text-4xl font-bold tracking-tight ${isBrutal ? 'uppercase' : 'mt-4'}`}>
                {content.headline}
              </h3>
              <p className={`mt-3 text-base leading-relaxed ${isBrutal ? 'text-[#53574F]' : 'text-[#9AA4B2]'}`}>
                {content.desc}
              </p>

              <ul className="mt-6 space-y-3">
                {content.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-3 text-sm sm:text-base font-medium">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center ${
                        isBrutal
                          ? 'rounded-sm border-2 border-[#1D2520] bg-[#D9F369] text-[#1D2520]'
                          : 'rounded-full bg-[#4A8BFF]/20 text-[#4A8BFF]'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              {/* Cropped Secondary Previews (no iOS status bar) */}
              <div className="mt-6 flex items-center gap-3">
                <img
                  src={
                    activeTab === 'rooms'
                      ? isBrutal
                        ? '/media/screens-cropped/room-retro-done.png'
                        : '/media/screens-cropped/room-classic-done.png'
                      : '/media/screens-cropped/comp-result.png'
                  }
                  alt={content.headline}
                  loading="lazy"
                  className={`h-24 w-auto object-cover ${
                    isBrutal
                      ? 'rounded-sm border-[2.5px] border-[#1D2520] shadow-[4px_4px_0px_#1D2520]'
                      : 'rounded-xl border border-white/14'
                  }`}
                />
                <img
                  src={
                    activeTab === 'rooms'
                      ? isBrutal
                        ? '/media/screens-cropped/room-retro-timer.png'
                        : '/media/screens-cropped/room-classic-timer.png'
                      : '/media/screens-cropped/comp-config.png'
                  }
                  alt={content.headline}
                  loading="lazy"
                  className={`h-24 w-auto object-cover ${
                    isBrutal
                      ? 'rounded-sm border-[2.5px] border-[#1D2520] shadow-[4px_4px_0px_#1D2520]'
                      : 'rounded-xl border border-white/14'
                  }`}
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              {activeTab === 'rooms' ? (
                <PhoneMockup
                  mode={mode}
                  videoSrc={!isBrutal ? '/media/videos/room-classic.mp4' : undefined}
                  imageSrc={isBrutal ? '/media/screens/room-retro-timer.png' : undefined}
                  posterSrc="/media/screens/room-classic-timer.png"
                  alt="CuvoTimer private online room"
                  stampLabel={isBrutal ? 'ONLINE ROOM' : undefined}
                />
              ) : (
                <PhoneMockup
                  mode={mode}
                  imageSrc="/media/screens/comp-timer.png"
                  alt="CuvoTimer tournament simulator"
                  stampLabel={isBrutal ? 'WCA SIM' : undefined}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
