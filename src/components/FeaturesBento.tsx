import { motion } from 'framer-motion';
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
    <section
      id="features"
      className={`relative z-10 -mt-10 sm:-mt-14 rounded-t-[36px] sm:rounded-t-[52px] bg-[var(--bg)] py-20 sm:py-28 ${
        isBrutal ? 'border-t-2 border-[#1D2520]' : 'border-t border-white/[0.08]'
      }`}
    >
      <div className="mx-auto max-w-[1520px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--fg-secondary)]">
              <span
                className={`h-1.5 w-1.5 rounded-[2px] ${
                  isBrutal ? 'bg-[#1D2520]' : 'bg-[#4A8BFF]'
                }`}
              />
              <span>{t.features.eyebrow}</span>
            </div>
            <h2
              className="mt-3 font-semibold tracking-[-0.03em] leading-[1.02] text-[var(--fg)]"
              style={{ fontSize: 'clamp(2.25rem, 4.2vw, 4rem)' }}
            >
              {t.features.titlePrefix}{' '}
              <em
                className={`font-serif-italic ${
                  isBrutal ? 'underline decoration-[#D9F369] decoration-4 underline-offset-4' : 'text-[#6CA3FF]'
                }`}
              >
                {t.features.titleAccent}
              </em>{' '}
              {t.features.titleSuffix}
            </h2>
          </div>

          <p className="max-w-md text-base sm:text-lg text-[var(--fg-secondary)] leading-relaxed">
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
              className={`studio-card overflow-hidden ${card.span}`}
            >
              {card.wide ? (
                <div className="grid h-full grid-cols-1 md:grid-cols-12">
                  {/* Left Copy */}
                  <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                    <div>
                      <span
                        className={`inline-block px-2.5 py-1 text-xs font-medium ${
                          isBrutal
                            ? 'rounded-lg border-2 border-[#1D2520] text-[#1D2520]'
                            : 'rounded-md border border-white/[0.1] bg-[#151C29] text-[#96A2B6]'
                        }`}
                        style={isBrutal ? { backgroundColor: card.retroTagBg } : undefined}
                      >
                        {card.data.tag}
                      </span>

                      <h3 className="mt-4 text-xl sm:text-2xl lg:text-3xl font-semibold tracking-tight text-[var(--fg)]">
                        {card.data.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--fg-secondary)]">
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
                            className={`px-2.5 py-1 text-[11px] font-mono-num font-medium ${
                              isBrutal
                                ? 'rounded-md border border-[#1D2520] bg-[#F6F0DD] text-[#1D2520]'
                                : 'rounded-md border border-white/[0.08] bg-[#070A10] text-[#96A2B6]'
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
                      className={`w-[236px] sm:w-[256px] xl:w-[276px] h-[300px] sm:h-[330px] overflow-hidden rounded-t-[30px] p-1.5 pb-0 ${
                        isBrutal
                          ? 'border-2 border-b-0 border-[#1D2520] bg-[#1D2520]'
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
                <div className="flex h-full flex-col justify-between">
                  <div className="p-6 sm:p-8 lg:p-10 pb-4">
                    <span
                      className={`inline-block px-2.5 py-1 text-xs font-medium ${
                        isBrutal
                          ? 'rounded-lg border-2 border-[#1D2520] text-[#1D2520]'
                          : 'rounded-md border border-white/[0.1] bg-[#151C29] text-[#96A2B6]'
                      }`}
                      style={isBrutal ? { backgroundColor: card.retroTagBg } : undefined}
                    >
                      {card.data.tag}
                    </span>

                    <h3 className="mt-4 text-xl sm:text-2xl lg:text-3xl font-semibold tracking-tight text-[var(--fg)]">
                      {card.data.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--fg-secondary)]">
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
                      className={`w-[244px] sm:w-[264px] h-[268px] sm:h-[296px] overflow-hidden rounded-t-[30px] p-1.5 pb-0 ${
                        isBrutal
                          ? 'border-2 border-b-0 border-[#1D2520] bg-[#1D2520]'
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
