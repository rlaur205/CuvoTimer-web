import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Zap } from 'lucide-react';
import { DesignMode, Lang, Translations } from '../i18n/translations';
import {
  ALL_THEMES,
  CuvoTheme,
  FEATURED_STAGE_THEMES,
  RETRO_STAGE_THEME,
} from '../data/themes';

interface ThemeShowcaseProps {
  mode: DesignMode;
  onToggleMode: () => void;
  lang: Lang;
  t: Translations;
}

export function ThemeShowcase({ mode, onToggleMode, lang, t }: ThemeShowcaseProps) {
  const isBrutal = mode === 'brutal';
  const [stageIndex, setStageIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selectedTokenTheme, setSelectedTokenTheme] = useState<CuvoTheme | null>(null);

  const stageTheme = FEATURED_STAGE_THEMES[stageIndex];
  const displayTheme = selectedTokenTheme ?? stageTheme;
  const displayName = lang === 'es' ? displayTheme.nameEs : displayTheme.nameEn;

  const goTo = (nextIdx: number, dir: number) => {
    setSelectedTokenTheme(null);
    setDirection(dir);
    setStageIndex((nextIdx + FEATURED_STAGE_THEMES.length) % FEATURED_STAGE_THEMES.length);
  };

  const handleSelectMatrixTheme = (theme: CuvoTheme) => {
    const idx = FEATURED_STAGE_THEMES.findIndex((ft) => ft.id === theme.id);
    if (idx >= 0) {
      goTo(idx, idx >= stageIndex ? 1 : -1);
    } else {
      setSelectedTokenTheme(theme);
    }
  };

  const lightThemes = ALL_THEMES.filter((th) => th.scheme === 'light');
  const darkThemes = ALL_THEMES.filter((th) => th.scheme === 'dark');

  return (
    <section
      id="themes"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') goTo(stageIndex + 1, 1);
        if (e.key === 'ArrowLeft') goTo(stageIndex - 1, -1);
      }}
      className={`relative py-14 sm:py-16 transition-colors duration-500 outline-none ${
        isBrutal ? 'border-y-[3px] border-[#1D2520]' : ''
      }`}
      style={{
        backgroundColor: displayTheme.bg,
        color: displayTheme.text,
      }}
    >
      {/* Top Section Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span
              className={`inline-block font-mono-num text-xs font-bold uppercase tracking-widest px-3 py-1 ${
                isBrutal ? 'rounded-sm' : 'rounded-full'
              }`}
              style={{
                backgroundColor: displayTheme.surface,
                border: `${isBrutal ? '2px' : '1.5px'} solid ${displayTheme.line}`,
                color: displayTheme.accent,
              }}
            >
              {t.themes.eyebrow}
            </span>
            <h2 className={`mt-4 text-3xl sm:text-5xl font-bold tracking-tight ${isBrutal ? 'uppercase' : ''}`}>
              {t.themes.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base opacity-80 leading-relaxed">
              {t.themes.subtitle}
            </p>
          </div>

          {!isBrutal && (
            <button
              type="button"
              onClick={onToggleMode}
              className="brutal-btn inline-flex items-center gap-2 self-start md:self-auto px-4 py-2.5 text-xs sm:text-sm font-mono-num font-bold cursor-pointer"
              style={{
                backgroundColor: '#D9F369',
                color: '#1D2520',
                border: '2px solid #1D2520',
                boxShadow: '4px 4px 0px #1D2520',
              }}
            >
              <Zap className="h-4 w-4" />
              <span>{t.themes.tryRetroBtn}</span>
            </button>
          )}
        </div>
      </div>

      {/* Smoothie-Slider-Inspired Full-Width Stage */}
      <div className="relative mt-8 sm:mt-10 overflow-hidden py-4 sm:py-6">
        {/* Giant Background Word */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={displayTheme.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 90 }}
              animate={{ opacity: displayTheme.isRetro || isBrutal ? 0.22 : 0.14, x: 0 }}
              exit={{ opacity: 0, x: -direction * 90 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="whitespace-nowrap font-bold uppercase tracking-[-0.06em]"
              style={{
                fontSize: 'clamp(4.5rem, 17vw, 15rem)',
                lineHeight: 0.85,
                color: displayTheme.text,
              }}
            >
              {displayName}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Center Phone + Navigation Arrows */}
        <div className="relative z-10 mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 sm:px-8">
          <button
            type="button"
            onClick={() => goTo(stageIndex - 1, -1)}
            aria-label={t.themes.prevTheme}
            className={`brutal-btn flex h-12 w-12 shrink-0 items-center justify-center cursor-pointer transition-transform hover:scale-105 ${
              isBrutal ? 'rounded-sm' : 'rounded-full'
            }`}
            style={{
              backgroundColor: displayTheme.surface,
              border: `${isBrutal ? '2.5px' : '2px'} solid ${displayTheme.line}`,
              color: displayTheme.text,
              boxShadow: isBrutal ? `4px 4px 0px ${displayTheme.line}` : undefined,
            }}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="relative flex flex-col items-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={stageTheme.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 48, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -direction * 48, scale: 0.96 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="w-[210px] sm:w-[240px]"
              >
                <div
                  className="relative aspect-[9/19.4] w-full overflow-hidden rounded-[38px] p-[6px]"
                  style={{
                    backgroundColor: '#12151C',
                    border: `${isBrutal ? '3px' : '2.5px'} solid ${
                      displayTheme.isRetro ? '#1D2520' : displayTheme.line
                    }`,
                    boxShadow:
                      displayTheme.isRetro || isBrutal
                        ? `10px 10px 0px ${displayTheme.isRetro ? '#1D2520' : displayTheme.line}`
                        : '0 28px 70px rgba(0,0,0,0.45)',
                  }}
                >
                  <div className="pointer-events-none absolute left-1/2 top-[14px] z-20 h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-black" />
                  <img
                    src={stageTheme.screenshot}
                    alt={`${displayName} theme screenshot`}
                    className="h-full w-full rounded-[31px] object-cover"
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Active Theme Token Pill Bar */}
            <div
              className={`mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-4 py-2.5 font-mono-num text-xs ${
                isBrutal ? 'rounded-sm' : 'rounded-2xl'
              }`}
              style={{
                backgroundColor: displayTheme.surface,
                border: `${isBrutal ? '2.5px' : '1.5px'} solid ${displayTheme.line}`,
                boxShadow: isBrutal ? `4px 4px 0px ${displayTheme.line}` : undefined,
              }}
            >
              <span className="font-bold text-sm mr-1">{displayName}</span>
              <span className="inline-flex items-center gap-1.5 opacity-85">
                <span
                  className="h-3 w-3 rounded-full border border-black/20"
                  style={{ backgroundColor: displayTheme.bg }}
                />
                {t.themes.bgToken} {displayTheme.bg}
              </span>
              <span className="inline-flex items-center gap-1.5 opacity-85">
                <span
                  className="h-3 w-3 rounded-full border border-black/20"
                  style={{ backgroundColor: displayTheme.accent }}
                />
                {t.themes.accentToken} {displayTheme.accent}
              </span>
            </div>

            {selectedTokenTheme && !selectedTokenTheme.screenshot && (
              <p className="mt-2 text-xs font-mono-num opacity-75">{t.themes.noShotNote}</p>
            )}
          </div>

          <button
            type="button"
            onClick={() => goTo(stageIndex + 1, 1)}
            aria-label={t.themes.nextTheme}
            className={`brutal-btn flex h-12 w-12 shrink-0 items-center justify-center cursor-pointer transition-transform hover:scale-105 ${
              isBrutal ? 'rounded-sm' : 'rounded-full'
            }`}
            style={{
              backgroundColor: displayTheme.surface,
              border: `${isBrutal ? '2.5px' : '2px'} solid ${displayTheme.line}`,
              color: displayTheme.text,
              boxShadow: isBrutal ? `4px 4px 0px ${displayTheme.line}` : undefined,
            }}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* All 27 Themes + Retro Matrix */}
      <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-8">
        <div
          className={`p-4 sm:p-5 ${isBrutal ? 'rounded-sm' : 'rounded-3xl'}`}
          style={{
            backgroundColor: displayTheme.surface,
            border: `${isBrutal ? '3px' : '2px'} solid ${displayTheme.line}`,
            boxShadow: isBrutal ? `8px 8px 0px ${displayTheme.line}` : undefined,
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h3 className={`text-lg sm:text-xl font-bold tracking-tight ${isBrutal ? 'uppercase' : ''}`}>
              {t.themes.matrixTitle}
            </h3>
            <span className="font-mono-num text-xs opacity-70">27 Classic + Retro</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Light 11 */}
            <div>
              <div className="text-xs font-mono-num font-bold uppercase tracking-wider opacity-70 mb-3">
                {t.themes.lightGroup}
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                {lightThemes.map((theme) => {
                  const active = displayTheme.id === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => handleSelectMatrixTheme(theme)}
                      className={`group flex items-center gap-2 px-2 py-1.5 text-left text-[11px] font-semibold transition-transform cursor-pointer hover:scale-[1.02] ${
                        isBrutal ? 'rounded-sm' : 'rounded-xl'
                      } ${active ? 'ring-2 ring-offset-2' : ''}`}
                      style={{
                        backgroundColor: theme.bg,
                        color: theme.text,
                        border: `1.5px solid ${theme.line}`,
                      }}
                    >
                      <span
                        className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
                        style={{ backgroundColor: theme.accent }}
                      />
                      <span className="truncate">{lang === 'es' ? theme.nameEs : theme.nameEn}</span>
                    </button>
                  );
                })}
                {/* Retro Pill */}
                <button
                  type="button"
                  onClick={() => handleSelectMatrixTheme(RETRO_STAGE_THEME)}
                  className={`flex items-center gap-2 px-2.5 py-2 text-left text-xs font-extrabold transition-transform cursor-pointer hover:scale-[1.02] ${
                    isBrutal ? 'rounded-sm' : 'rounded-xl'
                  } ${displayTheme.id === 'retro' ? 'ring-2 ring-[#1D2520]' : ''}`}
                  style={{
                    backgroundColor: '#D9F369',
                    color: '#1D2520',
                    border: '2px solid #1D2520',
                  }}
                >
                  <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-[#1D2520]" />
                  <span className="truncate">Retro</span>
                </button>
              </div>
            </div>

            {/* Dark 16 */}
            <div>
              <div className="text-xs font-mono-num font-bold uppercase tracking-wider opacity-70 mb-3">
                {t.themes.darkGroup}
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                {darkThemes.map((theme) => {
                  const active = displayTheme.id === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => handleSelectMatrixTheme(theme)}
                      className={`group flex items-center gap-2 px-2 py-1.5 text-left text-[11px] font-semibold transition-transform cursor-pointer hover:scale-[1.02] ${
                        isBrutal ? 'rounded-sm' : 'rounded-xl'
                      } ${active ? 'ring-2 ring-white/80' : ''}`}
                      style={{
                        backgroundColor: theme.bg,
                        color: theme.text,
                        border: `1.5px solid ${theme.line}`,
                      }}
                    >
                      <span
                        className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/20"
                        style={{ backgroundColor: theme.accent }}
                      />
                      <span className="truncate">{lang === 'es' ? theme.nameEs : theme.nameEn}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
