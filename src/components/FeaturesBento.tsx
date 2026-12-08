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
      span: 'lg:col-span-7',
      wide: true,
      data: t.features.cards.wca,
      retroTagBg: '#D9F369',
      img: isBrutal ? '/media/screens-cropped/detail-retro.png' : '/media/screens-cropped/detail-classic.png',
      showPuzzles: true,
    },
    {
      key: 'stats',
      span: 'lg:col-span-5',
      wide: false,
      data: t.features.cards.stats,
      retroTagBg: '#FFD269',
      img: isBrutal ? '/media/screens-cropped/stats-retro.png' : '/media/screens-cropped/stats-classic.png',
      showPuzzles: false,
    },
    {
      key: 'importExport',
      span: 'lg:col-span-5',
      wide: false,
      data: t.features.cards.importExport,
      retroTagBg: '#D9CEFF',
      img: isBrutal ? '/media/screens-cropped/sessions-retro.png' : '/media/screens-cropped/sessions-classic.png',
      showPuzzles: false,
    },
    {
      key: 'history',
      span: 'lg:col-span-7',
      wide: true,
      data: t.features.cards.history,
      retroTagBg: '#A8E7CB',
      img: isBrutal ? '/media/screens-cropped/times-retro.png' : '/media/screens-cropped/times-classic.png',
      showPuzzles: false,
    },
  ];

  return (
    <section id="features" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--fg-secondary)]">
            <span
              className={`h-1.5 w-1.5 rounded-[2px] ${
                isBrutal ? 'bg-[#1D2520]' : 'bg-[#4A8BFF]'
              }`}
            />
            <span>{t.features.eyebrow}</span>
          </div>
          <h2 className="mt-2.5 text-3xl sm:text-5xl font-medium tracking-tight text-[var(--fg)]">
            {t.features.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[var(--fg-secondary)]">
            {t.features.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {cards.map((card) => (
            <div key={card.key} className={`cuvo-surface overflow-hidden ${card.span}`}>
              {card.wide ? (
                <div className="grid h-full grid-cols-1 md:grid-cols-12">
                  {/* Left Copy */}
                  <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div>
                      <span
                        className={`inline-block px-2.5 py-1 text-xs font-medium ${
                          isBrutal
                            ? 'rounded-lg border-2 border-[#1D2520] text-[#1D2520]'
                            : 'rounded-md border border-[rgba(238,242,248,0.1)] bg-[#181F2D] text-[#9BA6B8]'
                        }`}
                        style={isBrutal ? { backgroundColor: card.retroTagBg } : undefined}
                      >
                        {card.data.tag}
                      </span>

                      <h3 className="mt-4 text-xl sm:text-2xl font-medium tracking-tight text-[var(--fg)]">
                        {card.data.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[var(--fg-secondary)]">
                        {card.data.desc}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {card.data.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-center gap-2.5 text-sm text-[var(--fg)]">
                            <Check
                              className={`h-4 w-4 shrink-0 stroke-[1.75] ${
                                isBrutal ? 'text-[#1D2520]' : 'text-[#4A8BFF]'
                              }`}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {card.showPuzzles && (
                      <div className="flex flex-wrap gap-1.5">
                        {PUZZLE_CATEGORIES.map((p) => (
                          <span
                            key={p.id}
                            className={`px-2 py-1 text-[11px] font-mono-num font-medium ${
                              isBrutal
                                ? 'rounded-md border border-[#1D2520] bg-[#F6F0DD] text-[#1D2520]'
                                : 'rounded-md border border-[rgba(238,242,248,0.08)] bg-[#0C1018] text-[#9BA6B8]'
                            }`}
                          >
                            {p.label}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right Bottom-Anchored Phone Top-Crop */}
                  <div className="md:col-span-5 px-6 pt-2 md:pt-8 md:pr-6 md:pl-0 flex items-end justify-center">
                    <div
                      className={`w-[216px] sm:w-[228px] h-[288px] sm:h-[316px] overflow-hidden rounded-t-[28px] p-1.5 pb-0 ${
                        isBrutal
                          ? 'border-2 border-b-0 border-[#1D2520] bg-[#1D2520]'
                          : 'border border-b-0 border-white/12 bg-[#0B0F17]'
                      }`}
                    >
                      <img
                        src={card.img}
                        alt={card.data.title}
                        loading="lazy"
                        className="h-full w-full rounded-t-[22px] object-cover object-top"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex h-full flex-col justify-between">
                  <div className="p-6 sm:p-8 pb-4">
                    <span
                      className={`inline-block px-2.5 py-1 text-xs font-medium ${
                        isBrutal
                          ? 'rounded-lg border-2 border-[#1D2520] text-[#1D2520]'
                          : 'rounded-md border border-[rgba(238,242,248,0.1)] bg-[#181F2D] text-[#9BA6B8]'
                      }`}
                      style={isBrutal ? { backgroundColor: card.retroTagBg } : undefined}
                    >
                      {card.data.tag}
                    </span>

                    <h3 className="mt-4 text-xl sm:text-2xl font-medium tracking-tight text-[var(--fg)]">
                      {card.data.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[var(--fg-secondary)]">
                      {card.data.desc}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {card.data.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-center gap-2.5 text-sm text-[var(--fg)]">
                          <Check
                            className={`h-4 w-4 shrink-0 stroke-[1.75] ${
                              isBrutal ? 'text-[#1D2520]' : 'text-[#4A8BFF]'
                            }`}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom-Anchored Phone Top-Crop */}
                  <div className="px-6 pt-2 flex justify-center items-end">
                    <div
                      className={`w-[224px] sm:w-[236px] h-[236px] sm:h-[256px] overflow-hidden rounded-t-[28px] p-1.5 pb-0 ${
                        isBrutal
                          ? 'border-2 border-b-0 border-[#1D2520] bg-[#1D2520]'
                          : 'border border-b-0 border-white/12 bg-[#0B0F17]'
                      }`}
                    >
                      <img
                        src={card.img}
                        alt={card.data.title}
                        loading="lazy"
                        className="h-full w-full rounded-t-[22px] object-cover object-top"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
