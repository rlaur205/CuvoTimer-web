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
      {/* Top App Controls */}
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

      {/* Scramble */}
      <div className="mt-3 text-center font-mono-num text-[10px] leading-relaxed tracking-wide opacity-90">
        R U&apos; F2 D L2 B&apos; U2 R&apos; F D2 L&apos; U
      </div>

      {/* Main Timer Numeral */}
      <div className="my-auto text-center font-mono-num text-[42px] font-medium leading-none tracking-[-0.03em]">
        0.00
      </div>

      {/* Recent Times + Summary Card + Tab Bar */}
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
            <div className="text-[8px] opacity-65">{lang === 'es' ? 'Solves' : 'Solves'}</div>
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

        {/* Bottom Tab Pill */}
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
      className={`relative py-16 sm:py-24 transition-colors duration-500 outline-none ${
        isBrutal ? 'border-y-2 border-[#1D2520]' : ''
      }`}
      style={{
        backgroundColor: displayTheme.bg,
        color: displayTheme.text,
      }}
    >
      {/* Header */}
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-medium opacity-80">
              <span
                className="h-2.5 w-2.5 rounded-[3px]"
                style={{
                  backgroundColor: displayTheme.accent,
                  border: `1px solid ${displayTheme.line}`,
                }}
              />
              <span>{t.themes.eyebrow}</span>
            </div>
            <h2 className="mt-2.5 text-3xl sm:text-5xl font-medium tracking-tight">
              {t.themes.title}
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base opacity-75 leading-relaxed">
              {t.themes.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onToggleMode}
            className="cuvo-btn inline-flex h-10 items-center self-start md:self-auto px-4 text-xs sm:text-sm font-medium cursor-pointer"
            style={{
              backgroundColor: displayTheme.surface,
              color: displayTheme.text,
              border: `${isBrutal ? '2px' : '1px'} solid ${displayTheme.line}`,
              boxShadow: isBrutal ? `3px 3px 0px ${displayTheme.line}` : undefined,
            }}
          >
            {isBrutal ? t.themes.backClassicBtn : t.themes.tryRetroBtn}
          </button>
        </div>
      </div>

      {/* Stage */}
      <div className="relative mt-10 overflow-hidden py-4 sm:py-6">
        {/* Giant Background Word */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={displayTheme.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 64 }}
              animate={{ opacity: displayTheme.scheme === 'light' ? 0.1 : 0.08, x: 0 }}
              exit={{ opacity: 0, x: -direction * 64 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="whitespace-nowrap font-medium uppercase tracking-[-0.05em]"
              style={{
                fontSize: 'clamp(4.5rem, 16vw, 14rem)',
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
            className="cuvo-btn flex h-11 w-11 shrink-0 items-center justify-center rounded-full cursor-pointer transition-[background-color,border-color] duration-150"
            style={{
              backgroundColor: displayTheme.surface,
              border: `${isBrutal ? '2px' : '1px'} solid ${displayTheme.line}`,
              color: displayTheme.text,
              boxShadow: isBrutal ? `3px 3px 0px ${displayTheme.line}` : undefined,
            }}
          >
            <ChevronLeft className="h-5 w-5 stroke-[1.5]" />
          </button>

          <div className="relative flex flex-col items-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={displayTheme.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -direction * 36 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="w-[220px] sm:w-[248px]"
              >
                <div
                  className="relative aspect-[9/19.4] w-full overflow-hidden rounded-[38px] p-2"
                  style={{
                    backgroundColor: '#12151C',
                    border: `${isBrutal || displayTheme.isRetro ? '2px' : '1px'} solid ${
                      displayTheme.isRetro ? '#1D2520' : displayTheme.line
                    }`,
                    boxShadow:
                      displayTheme.isRetro || isBrutal
                        ? `6px 6px 0px ${displayTheme.isRetro ? '#1D2520' : displayTheme.line}`
                        : '0 24px 60px rgba(0,0,0,0.42)',
                  }}
                >
                  <div className="pointer-events-none absolute left-1/2 top-3.5 z-20 h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-black" />
                  <div className="h-full w-full overflow-hidden rounded-[30px] bg-black">
                    {displayTheme.screenshot ? (
                      <img
                        src={displayTheme.screenshot}
                        alt={`${displayName} theme screenshot`}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <LiveThemeScreen theme={displayTheme} lang={lang} />
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Active Theme Token Pill */}
            <div
              className={`mt-6 flex flex-wrap items-center justify-center gap-3 px-4 py-2 font-mono-num text-xs ${
                isBrutal ? 'rounded-xl' : 'rounded-xl'
              }`}
              style={{
                backgroundColor: displayTheme.surface,
                border: `${isBrutal ? '2px' : '1px'} solid ${displayTheme.line}`,
                boxShadow: isBrutal ? `3px 3px 0px ${displayTheme.line}` : undefined,
              }}
            >
              <span className="font-medium text-sm">{displayName}</span>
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

          <button
            type="button"
            onClick={() => goTo(stageIndex + 1, 1)}
            aria-label={t.themes.nextTheme}
            className="cuvo-btn flex h-11 w-11 shrink-0 items-center justify-center rounded-full cursor-pointer transition-[background-color,border-color] duration-150"
            style={{
              backgroundColor: displayTheme.surface,
              border: `${isBrutal ? '2px' : '1px'} solid ${displayTheme.line}`,
              color: displayTheme.text,
              boxShadow: isBrutal ? `3px 3px 0px ${displayTheme.line}` : undefined,
            }}
          >
            <ChevronRight className="h-5 w-5 stroke-[1.5]" />
          </button>
        </div>
      </div>

      {/* All 27 Themes + Retro Matrix */}
      <div className="mx-auto mt-8 max-w-6xl px-4 sm:px-8">
        <div
          className="rounded-[20px] p-5 sm:p-6"
          style={{
            backgroundColor: displayTheme.surface,
            border: `${isBrutal ? '2px' : '1px'} solid ${displayTheme.line}`,
            boxShadow: isBrutal ? `4px 4px 0px ${displayTheme.line}` : undefined,
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h3 className="text-lg sm:text-xl font-medium tracking-tight">{t.themes.matrixTitle}</h3>
            <span className="font-mono-num text-xs opacity-70">27 Classic + Retro</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Light 11 + Retro */}
            <div>
              <div className="text-xs font-medium opacity-70 mb-3">{t.themes.lightGroup}</div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {lightThemes.map((theme) => {
                  const active = displayTheme.id === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => handleSelectMatrixTheme(theme)}
                      className="flex items-center gap-2 rounded-[10px] px-2.5 py-2 text-left text-xs font-medium transition-opacity duration-150 cursor-pointer hover:opacity-90"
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
                {/* Retro Button */}
                <button
                  type="button"
                  onClick={() => handleSelectMatrixTheme(RETRO_STAGE_THEME)}
                  className="flex items-center gap-2 rounded-[10px] px-2.5 py-2 text-left text-xs font-medium transition-opacity duration-150 cursor-pointer hover:opacity-90"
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

            {/* Dark 16 */}
            <div>
              <div className="text-xs font-medium opacity-70 mb-3">{t.themes.darkGroup}</div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {darkThemes.map((theme) => {
                  const active = displayTheme.id === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => handleSelectMatrixTheme(theme)}
                      className="flex items-center gap-2 rounded-[10px] px-2.5 py-2 text-left text-xs font-medium transition-opacity duration-150 cursor-pointer hover:opacity-90"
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
