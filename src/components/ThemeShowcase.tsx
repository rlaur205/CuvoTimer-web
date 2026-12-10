import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Trash2, Box, Timer, Inbox, BarChart2, Archive, Settings } from 'lucide-react';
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

function LiveThemeScreen({ theme, lang }: { theme: CuvoTheme; lang: Lang }) {
  const isLight = theme.scheme === 'light';
  const goodColor = isLight ? '#16A34A' : '#4CC38A';
  const badColor = isLight ? '#DC2626' : '#E5484D';

  return (
    <div
      className="flex h-full w-full flex-col justify-between px-3.5 pb-3 pt-9 select-none"
      style={{ backgroundColor: theme.bg, color: theme.text }}
    >
      <div className="flex items-center justify-between">
        <div
          className="flex h-7 w-7 items-center justify-center rounded-full"
          style={{ backgroundColor: theme.surface, border: `1px solid ${theme.line}` }}
        >
          <Trash2 className="h-3.5 w-3.5 stroke-[1.5]" style={{ color: theme.accent }} />
        </div>
        <span className="text-[11px] font-medium opacity-80">3×3</span>
        <div
          className="flex h-7 w-7 items-center justify-center rounded-full"
          style={{ backgroundColor: theme.surface, border: `1px solid ${theme.line}` }}
        >
          <Box className="h-3.5 w-3.5 stroke-[1.5]" style={{ color: theme.accent }} />
        </div>
      </div>

      <div className="mt-3 text-center font-mono-num text-[10px] leading-relaxed tracking-wide opacity-90">
        R U&apos; F2 D L2 B&apos; U2 R&apos; F D2 L&apos; U
      </div>

      <div className="my-auto text-center font-mono-num text-[42px] font-medium leading-none tracking-[-0.03em]">
        0.00
      </div>

      <div className="space-y-2.5">
        <div className="flex items-center justify-between px-1 font-mono-num text-[9px] font-medium">
          <span>14.82</span>
          <span style={{ color: goodColor }}>13.41</span>
          <span>14.19</span>
          <span>15.04</span>
          <span style={{ color: badColor }}>16.12</span>
        </div>

        <div
          className="grid grid-cols-4 gap-1 rounded-xl px-2 py-2 text-center"
          style={{ backgroundColor: theme.surface, border: `1px solid ${theme.line}` }}
        >
          <div>
            <div className="text-[8px] opacity-65">Solves</div>
            <div className="font-mono-num text-[10px] font-medium mt-0.5">120</div>
          </div>
          <div>
            <div className="text-[8px] opacity-65">{lang === 'es' ? 'Media' : 'Mean'}</div>
            <div className="font-mono-num text-[10px] font-medium mt-0.5">14.71</div>
          </div>
          <div>
            <div className="text-[8px] opacity-65">{lang === 'es' ? 'Mejor' : 'Best'}</div>
            <div className="font-mono-num text-[10px] font-medium mt-0.5" style={{ color: goodColor }}>
              12.84
            </div>
          </div>
          <div>
            <div className="text-[8px] opacity-65">{lang === 'es' ? 'Peor' : 'Worst'}</div>
            <div className="font-mono-num text-[10px] font-medium mt-0.5" style={{ color: badColor }}>
              17.05
            </div>
          </div>
        </div>

        <div
          className="flex items-center justify-around rounded-full px-2 py-1.5"
          style={{ backgroundColor: theme.surface, border: `1px solid ${theme.line}` }}
        >
          <span
            className="flex h-6 w-8 items-center justify-center rounded-full"
            style={{ backgroundColor: `${theme.accent}26` }}
          >
            <Timer className="h-3.5 w-3.5 stroke-[1.75]" style={{ color: theme.accent }} />
          </span>
          <Inbox className="h-3.5 w-3.5 stroke-[1.5] opacity-65" />
          <BarChart2 className="h-3.5 w-3.5 stroke-[1.5] opacity-65" />
          <Archive className="h-3.5 w-3.5 stroke-[1.5] opacity-65" />
          <Settings className="h-3.5 w-3.5 stroke-[1.5] opacity-65" />
        </div>
      </div>
    </div>
  );
}

function ThemePhoneFrame({
  theme,
  lang,
  isBrutal,
  className = '',
}: {
  theme: CuvoTheme;
  lang: Lang;
  isBrutal: boolean;
  className?: string;
}) {
  const name = lang === 'es' ? theme.nameEs : theme.nameEn;

  return (
    <div
      className={`relative aspect-[9/19.4] w-full overflow-hidden rounded-[38px] p-2 ${className}`}
      style={{
        backgroundColor: '#12151C',
        border: `${isBrutal || theme.isRetro ? '2px' : '1px'} solid ${
          theme.isRetro ? '#1D2520' : theme.line
        }`,
        boxShadow:
          theme.isRetro || isBrutal
            ? `6px 6px 0px ${theme.isRetro ? '#1D2520' : theme.line}`
            : '0 28px 70px rgba(0,0,0,0.48)',
      }}
    >
      <div className="pointer-events-none absolute left-1/2 top-3.5 z-20 h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-black" />
      <div className="h-full w-full overflow-hidden rounded-[30px] bg-black">
        {theme.screenshot ? (
          <img
            src={theme.screenshot}
            alt={`${name} theme screenshot`}
            className="h-full w-full object-cover"
          />
        ) : (
          <LiveThemeScreen theme={theme} lang={lang} />
        )}
      </div>
    </div>
  );
}

export function ThemeShowcase({ mode, onToggleMode, lang, t }: ThemeShowcaseProps) {
  const isBrutal = mode === 'brutal';
  const [stageIndex, setStageIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selectedTokenTheme, setSelectedTokenTheme] = useState<CuvoTheme | null>(null);

  const stageTheme = FEATURED_STAGE_THEMES[stageIndex];
  const prevStageTheme =
    FEATURED_STAGE_THEMES[(stageIndex - 1 + FEATURED_STAGE_THEMES.length) % FEATURED_STAGE_THEMES.length];
  const nextStageTheme = FEATURED_STAGE_THEMES[(stageIndex + 1) % FEATURED_STAGE_THEMES.length];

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
      className={`site-themes relative pt-20 sm:pt-28 pb-28 sm:pb-36 transition-colors duration-500 outline-none ${
        isBrutal ? 'border-y-[3px] border-[#1D2520]' : ''
      }`}
      style={{
        backgroundColor: displayTheme.bg,
        color: displayTheme.text,
      }}
    >
      {/* Header */}
      <div className="mx-auto max-w-[1520px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-medium opacity-85">
              <span
                className={`h-2.5 w-2.5 ${isBrutal ? 'rounded-none' : 'rounded-[3px]'}`}
                style={{
                  backgroundColor: displayTheme.accent,
                  border: `1.5px solid ${displayTheme.line}`,
                }}
              />
              <span className={isBrutal ? 'font-mono-num font-extrabold uppercase tracking-wider' : ''}>
                {t.themes.eyebrow}
              </span>
            </div>
            <h2
              className={`mt-2.5 text-3xl sm:text-5xl xl:text-6xl tracking-tight ${
                isBrutal ? 'font-extrabold uppercase' : 'font-semibold'
              }`}
            >
              {t.themes.title}
            </h2>
            <p
              className={`mt-3 max-w-xl text-sm sm:text-base leading-relaxed ${
                isBrutal ? 'rounded-2xl px-4 py-2.5 font-medium' : 'lg:text-lg opacity-80'
              }`}
              style={
                isBrutal
                  ? {
                      backgroundColor: displayTheme.surface,
                      border: `2px solid ${displayTheme.line}`,
                      boxShadow: `4px 4px 0px ${displayTheme.line}`,
                    }
                  : undefined
              }
            >
              {t.themes.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onToggleMode}
            className={`inline-flex h-11 items-center self-start md:self-auto px-5 text-xs sm:text-sm cursor-pointer transition-opacity hover:opacity-90 ${
              isBrutal
                ? 'rounded-xl font-mono-num font-extrabold uppercase'
                : 'rounded-xl font-medium'
            }`}
            style={{
              backgroundColor: displayTheme.surface,
              color: displayTheme.text,
              border: `${isBrutal ? '2.5px' : '1px'} solid ${displayTheme.line}`,
              boxShadow: isBrutal ? `4px 4px 0px ${displayTheme.line}` : undefined,
            }}
          >
            {isBrutal ? t.themes.backClassicBtn : t.themes.tryRetroBtn}
          </button>
        </div>
      </div>

      {/* 3-Phone Depth Carousel Stage */}
      <div className="relative mt-10 overflow-hidden py-6 sm:py-8">
        {/* Giant Background Word */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={displayTheme.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 80 }}
              animate={{ opacity: displayTheme.scheme === 'light' ? 0.11 : 0.09, x: 0 }}
              exit={{ opacity: 0, x: -direction * 80 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="whitespace-nowrap font-bold uppercase tracking-[-0.055em]"
              style={{
                fontSize: 'clamp(5rem, 18vw, 17rem)',
                lineHeight: 0.85,
                color: displayTheme.text,
              }}
            >
              {displayName}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 3-Phone Stage + Navigation Arrows */}
        <div className="relative z-10 mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <button
            type="button"
            onClick={() => goTo(stageIndex - 1, -1)}
            aria-label={t.themes.prevTheme}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full cursor-pointer transition-[background-color,opacity] duration-150 hover:opacity-90"
            style={{
              backgroundColor: displayTheme.surface,
              border: `${isBrutal ? '2px' : '1px'} solid ${displayTheme.line}`,
              color: displayTheme.text,
              boxShadow: isBrutal ? `3px 3px 0px ${displayTheme.line}` : undefined,
            }}
          >
            <ChevronLeft className="h-5 w-5 stroke-[1.75]" />
          </button>

          <div className="relative flex flex-1 items-center justify-center gap-6 lg:gap-12">
            {/* Left Flanking Clickable Theme */}
            <button
              type="button"
              onClick={() => goTo(stageIndex - 1, -1)}
              aria-label={t.themes.prevTheme}
              className="hidden md:block w-[180px] lg:w-[216px] xl:w-[236px] -rotate-6 opacity-55 hover:opacity-85 transition-opacity duration-200 cursor-pointer focus:outline-none"
            >
              <ThemePhoneFrame theme={prevStageTheme} lang={lang} isBrutal={isBrutal} />
            </button>

            {/* Center Active Theme */}
            <div className="relative flex flex-col items-center z-20">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={displayTheme.id}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -direction * 40 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="w-[228px] sm:w-[260px] lg:w-[292px] xl:w-[312px]"
                >
                  <ThemePhoneFrame theme={displayTheme} lang={lang} isBrutal={isBrutal} />
                </motion.div>
              </AnimatePresence>

              {/* Token Bar */}
              <div
                className="mt-6 flex flex-wrap items-center justify-center gap-3 rounded-xl px-4 py-2 font-mono-num text-xs"
                style={{
                  backgroundColor: displayTheme.surface,
                  border: `${isBrutal ? '2px' : '1px'} solid ${displayTheme.line}`,
                  boxShadow: isBrutal ? `3px 3px 0px ${displayTheme.line}` : undefined,
                }}
              >
                <span className="font-semibold text-sm">{displayName}</span>
                <span className="inline-flex items-center gap-1.5 opacity-80">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: displayTheme.bg, border: `1px solid ${displayTheme.line}` }}
                  />
                  {t.themes.bgToken} {displayTheme.bg}
                </span>
                <span className="inline-flex items-center gap-1.5 opacity-80">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: displayTheme.accent, border: `1px solid ${displayTheme.line}` }}
                  />
                  {t.themes.accentToken} {displayTheme.accent}
                </span>
              </div>

              {!displayTheme.screenshot && (
                <p className="mt-2 text-xs font-mono-num opacity-70">{t.themes.livePreviewNote}</p>
              )}
            </div>

            {/* Right Flanking Clickable Theme */}
            <button
              type="button"
              onClick={() => goTo(stageIndex + 1, 1)}
              aria-label={t.themes.nextTheme}
              className="hidden md:block w-[180px] lg:w-[216px] xl:w-[236px] rotate-6 opacity-55 hover:opacity-85 transition-opacity duration-200 cursor-pointer focus:outline-none"
            >
              <ThemePhoneFrame theme={nextStageTheme} lang={lang} isBrutal={isBrutal} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => goTo(stageIndex + 1, 1)}
            aria-label={t.themes.nextTheme}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full cursor-pointer transition-[background-color,opacity] duration-150 hover:opacity-90"
            style={{
              backgroundColor: displayTheme.surface,
              border: `${isBrutal ? '2px' : '1px'} solid ${displayTheme.line}`,
              color: displayTheme.text,
              boxShadow: isBrutal ? `3px 3px 0px ${displayTheme.line}` : undefined,
            }}
          >
            <ChevronRight className="h-5 w-5 stroke-[1.75]" />
          </button>
        </div>
      </div>

      {/* All 27 Themes + Retro Matrix */}
      <div className="mx-auto mt-10 max-w-[1520px] px-5 sm:px-8 lg:px-12">
        <div
          className={`p-6 sm:p-8 ${isBrutal ? 'rounded-3xl' : 'rounded-[22px]'}`}
          style={{
            backgroundColor: displayTheme.surface,
            border: `${isBrutal ? '3px' : '1px'} solid ${displayTheme.line}`,
            boxShadow: isBrutal ? `8px 8px 0px ${displayTheme.line}` : undefined,
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <h3
              className={`text-lg sm:text-xl tracking-tight ${
                isBrutal ? 'font-extrabold uppercase' : 'font-semibold'
              }`}
            >
              {t.themes.matrixTitle}
            </h3>
            <span className="font-mono-num text-xs opacity-70">27 Classic + Retro</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <div className="text-xs font-medium opacity-70 mb-3">{t.themes.lightGroup}</div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                {lightThemes.map((theme) => {
                  const active = displayTheme.id === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => handleSelectMatrixTheme(theme)}
                      className="flex items-center gap-2 rounded-[10px] px-3 py-2 text-left text-xs font-medium transition-opacity duration-150 cursor-pointer hover:opacity-90"
                      style={{
                        backgroundColor: theme.bg,
                        color: theme.text,
                        border: active ? `2px solid ${theme.text}` : `1px solid ${theme.line}`,
                      }}
                    >
                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{ backgroundColor: theme.accent }}
                      />
                      <span className="truncate">{lang === 'es' ? theme.nameEs : theme.nameEn}</span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => handleSelectMatrixTheme(RETRO_STAGE_THEME)}
                  className="flex items-center gap-2 rounded-[10px] px-3 py-2 text-left text-xs font-semibold transition-opacity duration-150 cursor-pointer hover:opacity-90"
                  style={{
                    backgroundColor: '#D9F369',
                    color: '#1D2520',
                    border: displayTheme.id === 'retro' ? '2px solid #1D2520' : '1.5px solid #1D2520',
                  }}
                >
                  <span className="h-3 w-3 shrink-0 rounded-full bg-[#1D2520]" />
                  <span className="truncate">Retro</span>
                </button>
              </div>
            </div>

            <div>
              <div className="text-xs font-medium opacity-70 mb-3">{t.themes.darkGroup}</div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                {darkThemes.map((theme) => {
                  const active = displayTheme.id === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => handleSelectMatrixTheme(theme)}
                      className="flex items-center gap-2 rounded-[10px] px-3 py-2 text-left text-xs font-medium transition-opacity duration-150 cursor-pointer hover:opacity-90"
                      style={{
                        backgroundColor: theme.bg,
                        color: theme.text,
                        border: active ? `2px solid ${theme.accent}` : `1px solid ${theme.line}`,
                      }}
                    >
                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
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
