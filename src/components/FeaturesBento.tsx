import { Check } from 'lucide-react';
import { DesignMode, Translations } from '../i18n/translations';
import { PUZZLE_CATEGORIES } from '../data/puzzles';

interface FeaturesBentoProps {
  mode: DesignMode;
  t: Translations;
}

export function FeaturesBento({ mode, t }: FeaturesBentoProps) {
  const isBrutal = mode === 'brutal';

  const cards = [
    {
      key: 'wca',
      num: '01',
      span: 'lg:col-span-7',
      data: t.features.cards.wca,
      brutalTagBg: '#D9F369',
      img: isBrutal ? '/media/screens-cropped/detail-retro.png' : '/media/screens-cropped/detail-classic.png',
      showPuzzles: true,
    },
    {
      key: 'stats',
      num: '02',
      span: 'lg:col-span-5',
      data: t.features.cards.stats,
      brutalTagBg: '#FFD269',
      img: isBrutal ? '/media/screens-cropped/stats-retro.png' : '/media/screens-cropped/stats-classic.png',
      showPuzzles: false,
    },
    {
      key: 'importExport',
      num: '03',
      span: 'lg:col-span-5',
      data: t.features.cards.importExport,
      brutalTagBg: '#D9CEFF',
      img: isBrutal ? '/media/screens-cropped/sessions-retro.png' : '/media/screens-cropped/sessions-classic.png',
      showPuzzles: false,
    },
    {
      key: 'history',
      num: '04',
      span: 'lg:col-span-7',
      data: t.features.cards.history,
      brutalTagBg: '#A8E7CB',
      img: isBrutal ? '/media/screens-cropped/times-retro.png' : '/media/screens-cropped/times-classic.png',
      showPuzzles: false,
    },
  ];

  return (
    <section id="features" className="py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="max-w-2xl">
          <span
            className={`inline-block text-xs font-mono-num font-bold uppercase tracking-widest ${
              isBrutal
                ? 'rounded-sm border-[2.5px] border-[#1D2520] bg-[#D9F369] px-3 py-1 text-[#1D2520] shadow-[4px_4px_0px_#1D2520]'
                : 'text-[#4A8BFF]'
            }`}
          >
            {t.features.eyebrow}
          </span>
          <h2 className={`mt-4 text-3xl sm:text-5xl font-bold tracking-tight ${isBrutal ? 'uppercase' : ''}`}>
            {t.features.title}
          </h2>
          <p className={`mt-3 text-base sm:text-lg ${isBrutal ? 'text-[#53574F]' : 'text-[#9AA4B2]'}`}>
            {t.features.subtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {cards.map((card) => (
            <div
              key={card.key}
              className={`glass-surface overflow-hidden flex flex-col justify-between ${card.span}`}
            >
              {/* Full-bleed colored Retro Window Bar in Brutal Mode */}
              {isBrutal && (
                <div
                  className="flex items-center justify-between border-b-[2.5px] border-[#1D2520] px-5 py-2.5"
                  style={{ backgroundColor: card.brutalTagBg }}
                >
                  <span className="font-mono-num text-xs font-extrabold uppercase tracking-wider text-[#1D2520]">
                    {card.num} // {card.data.tag}
                  </span>
                  <span className="h-3 w-3 border-2 border-[#1D2520] bg-[#FFFBEE]" />
                </div>
              )}

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  {!isBrutal && (
                    <span className="inline-block px-3 py-1 text-[11px] font-mono-num font-bold uppercase tracking-wider rounded-full border border-white/14 bg-white/6 text-[#9EC0FF]">
                      {card.data.tag}
                    </span>
                  )}

                  <h3 className={`text-xl sm:text-2xl font-bold tracking-tight ${isBrutal ? 'uppercase' : 'mt-4'}`}>
                    {card.data.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm sm:text-base leading-relaxed ${
                      isBrutal ? 'text-[#53574F]' : 'text-[#9AA4B2]'
                    }`}
                  >
                    {card.data.desc}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {card.data.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2.5 text-sm font-medium">
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center ${
                            isBrutal
                              ? 'rounded-sm border-2 border-[#1D2520] bg-[#D9F369] text-[#1D2520]'
                              : 'rounded-full bg-[#4A8BFF]/20 text-[#4A8BFF]'
                          }`}
                        >
                          <Check className="h-3 w-3 stroke-[2.5]" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {card.showPuzzles && (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {PUZZLE_CATEGORIES.map((p) => (
                        <span
                          key={p.id}
                          className={`px-2.5 py-1 text-[11px] font-mono-num font-semibold ${
                            isBrutal
                              ? 'rounded-sm border-[1.5px] border-[#1D2520] bg-[#F6F0DD] text-[#1D2520]'
                              : 'rounded-lg border border-white/10 bg-white/5 text-[#C7D2E2]'
                          }`}
                        >
                          {p.label}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Cropped Screenshot Preview (no iOS status bar) */}
                <div
                  className={`relative mt-2 overflow-hidden ${
                    isBrutal
                      ? 'rounded-sm border-[2.5px] border-[#1D2520] bg-[#F6F0DD] p-2.5 shadow-[4px_4px_0px_#1D2520]'
                      : 'rounded-2xl border border-white/10 bg-black/35 p-2.5'
                  }`}
                >
                  <img
                    src={card.img}
                    alt={card.data.title}
                    loading="lazy"
                    className={`mx-auto max-h-[240px] w-auto object-contain ${
                      isBrutal ? 'rounded-sm border border-[#1D2520]/20' : 'rounded-xl'
                    }`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
