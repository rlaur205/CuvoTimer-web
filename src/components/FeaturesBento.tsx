import { useModeScreens } from '../data/modeScreens';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { DesignMode, Translations } from '../i18n/translations';
import { PUZZLE_CATEGORIES } from '../data/puzzles';

interface FeaturesBentoProps {
  mode: DesignMode;
  t: Translations;
}

const RETRO_CHIP_BG = ['#D9F369', '#FFD269', '#D9CEFF', '#A8E7CB', '#FF907F', '#FFFBEE'];

export function FeaturesBento({ mode, t }: FeaturesBentoProps) {
  const isBrutal = mode === 'brutal';
  const screens = useModeScreens();

  const cards = [
    {
      key: 'wca',
      num: '01',
      span: 'lg:col-span-7',
      wide: true,
      data: t.features.cards.wca,
      retroTagBg: '#D9F369',
      img: screens['detail-cropped'] ?? screens.detail ?? (isBrutal ? '/media/screens-cropped/detail-retro.png' : '/media/screens-cropped/detail-classic.png'),
      showPuzzles: true,
    },
    {
      key: 'stats',
      num: '02',
      span: 'lg:col-span-5',
      wide: false,
      data: t.features.cards.stats,
      retroTagBg: '#FFD269',
      img: screens['stats-cropped'] ?? screens.stats ?? (isBrutal ? '/media/screens-cropped/stats-retro.png' : '/media/screens-cropped/stats-classic.png'),
      showPuzzles: false,
    },
    {
      key: 'importExport',
      num: '03',
      span: 'lg:col-span-5',
      wide: false,
      data: t.features.cards.importExport,
      retroTagBg: '#D9CEFF',
      img: screens['sessions-cropped'] ?? screens.sessions ?? (isBrutal ? '/media/screens-cropped/sessions-retro.png' : '/media/screens-cropped/sessions-classic.png'),
      showPuzzles: false,
    },
    {
      key: 'history',
      num: '04',
      span: 'lg:col-span-7',
      wide: true,
      data: t.features.cards.history,
      retroTagBg: '#A8E7CB',
      img: screens['times-cropped'] ?? screens.times ?? (isBrutal ? '/media/screens-cropped/times-retro.png' : '/media/screens-cropped/times-classic.png'),
      showPuzzles: false,
    },
  ];

  return (
    <section
      id="features"
      className={
        isBrutal
          ? 'features-surface relative z-10 py-20 sm:py-28'
          : 'features-surface relative z-10 -mt-10 sm:-mt-14 rounded-t-[36px] sm:rounded-t-[52px] border-t border-white/[0.08] bg-[var(--bg)] py-20 sm:py-28'
      }
    >
      <div className="mx-auto max-w-[1520px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            {isBrutal ? (
              <span className="inline-block rounded-xl border-[2.5px] border-[#1D2520] bg-[#D9F369] px-3.5 py-1 font-mono-num text-xs font-extrabold uppercase tracking-wider text-[#1D2520] shadow-[4px_4px_0px_#1D2520]">
                02 // {t.features.eyebrow}
              </span>
            ) : (
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--fg-secondary)]">
                <span className="eyebrow-dot h-1.5 w-1.5 rounded-[2px] bg-[#4A8BFF]" />
                <span>{t.features.eyebrow}</span>
              </div>
            )}
            <h2
              className={`mt-3 tracking-[-0.03em] leading-[1.04] text-[var(--fg)] ${
                isBrutal ? 'font-extrabold uppercase' : 'font-semibold'
              }`}
              style={{ fontSize: 'clamp(2.25rem, 4.2vw, 4rem)' }}
            >
              {t.features.titlePrefix}{' '}
              {isBrutal ? (
                <span className="inline-block rounded-2xl border-[2.5px] border-[#1D2520] bg-[#FFD269] px-3 py-0.5 text-[#1D2520] shadow-[4px_4px_0px_#1D2520]">
                  {t.features.titleAccent}
                </span>
              ) : (
                <em className="font-serif-italic text-[#6CA3FF]">{t.features.titleAccent}</em>
              )}{' '}
              {t.features.titleSuffix}
            </h2>
          </div>

          <p
            className={`max-w-md leading-relaxed ${
              isBrutal
                ? 'rounded-2xl border-[2.5px] border-[#1D2520] bg-[#FFFBEE] px-4 py-3 font-mono-num text-sm font-bold text-[#1D2520] shadow-[4px_4px_0px_#1D2520]'
                : 'text-base sm:text-lg text-[var(--fg-secondary)]'
            }`}
          >
            {t.features.subtitle}
          </p>
        </div>

        {/* 4-Card Studio Bento */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {cards.map((card, idx) => (
            <motion.div
              key={card.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className={`studio-card overflow-hidden flex flex-col ${card.span}`}
            >
              {/* Full-bleed Colorful Retro Window Bar */}
              {isBrutal && (
                <div
                  className="flex items-center justify-between border-b-[3px] border-[#1D2520] px-6 py-2.5"
                  style={{ backgroundColor: card.retroTagBg }}
                >
                  <span className="font-mono-num text-xs font-extrabold uppercase tracking-wider text-[#1D2520]">
                    {card.num} // {card.data.tag}
                  </span>
                  <span className="h-3 w-3 rounded-[3px] border-2 border-[#1D2520] bg-[#FFFBEE]" />
                </div>
              )}

              {card.wide ? (
                <div className="grid flex-1 grid-cols-1 md:grid-cols-12">
                  {/* Left Copy */}
                  <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                    <div>
                      {!isBrutal && (
                        <span className="feature-tag inline-block rounded-md border border-white/[0.1] bg-[#151C29] px-2.5 py-1 text-xs font-medium text-[#96A2B6]">
                          {card.data.tag}
                        </span>
                      )}

                      <h3
                        className={`text-xl sm:text-2xl lg:text-3xl tracking-tight text-[var(--fg)] ${
                          isBrutal ? 'font-extrabold uppercase' : 'mt-4 font-semibold'
                        }`}
                      >
                        {card.data.title}
                      </h3>
                      <p
                        className={`mt-3 text-sm sm:text-base leading-relaxed ${
                          isBrutal
                            ? 'rounded-xl border-2 border-[#1D2520] bg-[#F6F0DD] px-3.5 py-2.5 font-medium text-[#1D2520]'
                            : 'text-[var(--fg-secondary)]'
                        }`}
                      >
                        {card.data.desc}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {card.data.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className={`flex items-center gap-2.5 text-sm font-medium text-[var(--fg)] ${
                              isBrutal
                                ? 'rounded-xl border-2 border-[#1D2520] bg-[#FFFBEE] px-3 py-2 shadow-[2px_2px_0px_#1D2520]'
                                : ''
                            }`}
                          >
                            {isBrutal ? (
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-[#1D2520] bg-[#D9F369] text-[#1D2520]">
                                <Check className="h-3 w-3 stroke-[2.5]" />
                              </span>
                            ) : (
                              <Check className="feature-check h-4 w-4 shrink-0 stroke-[1.75] text-[#4A8BFF]" />
                            )}
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {card.showPuzzles && (
                      <div className="flex flex-wrap gap-1.5">
                        {PUZZLE_CATEGORIES.map((p, pIdx) => (
                          <span
                            key={p.id}
                            className={`puzzle-chip px-2.5 py-1 text-[11px] font-mono-num ${
                              isBrutal
                                ? 'rounded-lg border-2 border-[#1D2520] font-extrabold text-[#1D2520]'
                                : 'rounded-md border border-white/[0.08] bg-[#070A10] font-medium text-[#96A2B6]'
                            }`}
                            style={
                              isBrutal
                                ? { backgroundColor: RETRO_CHIP_BG[pIdx % RETRO_CHIP_BG.length] }
                                : undefined
                            }
                          >
                            {p.label}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right Bottom-Anchored Phone Top-Crop */}
                  <div className="feature-phone md:col-span-5 px-6 pt-2 md:pt-8 md:pr-6 md:pl-0 flex items-end justify-center">
                    <div
                      className={`w-[236px] sm:w-[256px] xl:w-[276px] h-[300px] sm:h-[330px] overflow-hidden rounded-t-[30px] p-1.5 pb-0 ${
                        isBrutal
                          ? 'border-[3px] border-b-0 border-[#1D2520] bg-[#1D2520]'
                          : 'border border-b-0 border-white/[0.14] bg-[#0A0E17]'
                      }`}
                    >
                      <img
                        src={card.img}
                        alt={card.data.title}
                        loading="lazy"
                        className="h-full w-full rounded-t-[24px] object-cover object-top"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-1 flex-col justify-between">
                  <div className="p-6 sm:p-8 lg:p-10 pb-4">
                    {!isBrutal && (
                      <span className="feature-tag inline-block rounded-md border border-white/[0.1] bg-[#151C29] px-2.5 py-1 text-xs font-medium text-[#96A2B6]">
                        {card.data.tag}
                      </span>
                    )}

                    <h3
                      className={`text-xl sm:text-2xl lg:text-3xl tracking-tight text-[var(--fg)] ${
                        isBrutal ? 'font-extrabold uppercase' : 'mt-4 font-semibold'
                      }`}
                    >
                      {card.data.title}
                    </h3>
                    <p
                      className={`mt-3 text-sm sm:text-base leading-relaxed ${
                        isBrutal
                          ? 'rounded-xl border-2 border-[#1D2520] bg-[#F6F0DD] px-3.5 py-2.5 font-medium text-[#1D2520]'
                          : 'text-[var(--fg-secondary)]'
                      }`}
                    >
                      {card.data.desc}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {card.data.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className={`flex items-center gap-2.5 text-sm font-medium text-[var(--fg)] ${
                            isBrutal
                              ? 'rounded-xl border-2 border-[#1D2520] bg-[#FFFBEE] px-3 py-2 shadow-[2px_2px_0px_#1D2520]'
                              : ''
                          }`}
                        >
                          {isBrutal ? (
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-[#1D2520] bg-[#D9F369] text-[#1D2520]">
                              <Check className="h-3 w-3 stroke-[2.5]" />
                            </span>
                          ) : (
                            <Check className="feature-check h-4 w-4 shrink-0 stroke-[1.75] text-[#4A8BFF]" />
                          )}
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom-Anchored Phone Top-Crop */}
                  <div className="feature-phone px-6 pt-2 flex justify-center items-end">
                    <div
                      className={`w-[244px] sm:w-[264px] h-[268px] sm:h-[296px] overflow-hidden rounded-t-[30px] p-1.5 pb-0 ${
                        isBrutal
                          ? 'border-[3px] border-b-0 border-[#1D2520] bg-[#1D2520]'
                          : 'border border-b-0 border-white/[0.14] bg-[#0A0E17]'
                      }`}
                    >
                      <img
                        src={card.img}
                        alt={card.data.title}
                        loading="lazy"
                        className="h-full w-full rounded-t-[24px] object-cover object-top"
                      />
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
