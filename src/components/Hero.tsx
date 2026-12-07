import { motion } from 'framer-motion';
import { ArrowUpRight, Smartphone, Zap } from 'lucide-react';
import { DesignMode, Translations } from '../i18n/translations';
import { PhoneMockup } from './PhoneMockup';

interface HeroProps {
  mode: DesignMode;
  onToggleMode: () => void;
  t: Translations;
}

export function Hero({ mode, onToggleMode, t }: HeroProps) {
  const isBrutal = mode === 'brutal';

  return (
    <section
      className={`relative overflow-hidden pt-20 pb-12 sm:pt-24 sm:pb-14 lg:min-h-[min(90svh,760px)] lg:flex lg:items-center ${
        isBrutal ? 'brutal-grid-bg border-b-[3px] border-[#1D2520]' : ''
      }`}
    >
      {/* Classic Precision Dot-Matrix & Architectural Hairlines */}
      {!isBrutal && (
        <div className="pointer-events-none absolute inset-0 z-0">
          <div className="classic-dot-grid absolute inset-0" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 65% 45% at 50% 0%, rgba(74, 139, 255, 0.08), transparent 70%)',
            }}
          />
          <div className="mx-auto hidden h-full max-w-7xl border-x border-white/[0.06] lg:block" />
        </div>
      )}

      {/* Brutal Registration Corner Crosshairs */}
      {isBrutal && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-5 top-20 font-mono-num text-xl font-bold text-[#1D2520]/40 select-none"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-5 top-20 font-mono-num text-xl font-bold text-[#1D2520]/40 select-none"
          >
            +
          </span>
        </>
      )}

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:gap-6">
        {/* Left Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Eyebrow */}
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono-num font-bold uppercase tracking-wider ${
              isBrutal
                ? 'rounded-sm border-[2.5px] border-[#1D2520] bg-[#FFD269] text-[#1D2520] shadow-[4px_4px_0px_#1D2520]'
                : 'rounded-full border border-white/14 bg-white/[0.05] text-[#C7D2E2] backdrop-blur-md'
            }`}
          >
            <span
              className={`h-2 w-2 ${
                isBrutal ? 'bg-[#1D2520]' : 'rounded-full bg-[#4A8BFF]'
              }`}
            />
            <span>{t.hero.eyebrow}</span>
          </div>

          {/* H1 */}
          <h1
            className={`mt-5 font-bold tracking-[-0.04em] leading-[0.92] ${
              isBrutal ? 'uppercase text-[#1D2520]' : 'text-[#F5F7FA]'
            }`}
            style={{ fontSize: 'clamp(2.6rem, 5.8vw, 4.8rem)' }}
          >
            <span className="block">{t.hero.titleLine1}</span>
            <span
              className={`mt-2 inline-block ${
                isBrutal
                  ? 'bg-[#D9F369] px-3.5 py-1 border-[3px] border-[#1D2520] shadow-[7px_7px_0px_#1D2520] -rotate-1'
                  : 'text-[#4A8BFF]'
              }`}
            >
              {t.hero.titleLine2}
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className={`mt-6 max-w-xl text-base sm:text-lg leading-relaxed ${
              isBrutal ? 'text-[#1D2520] font-medium' : 'text-[#B4BECB]'
            }`}
          >
            {t.hero.subtitle}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#download"
              className={`brutal-btn inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-bold ${
                isBrutal
                  ? 'bg-[#D9F369] text-[#1D2520] uppercase font-mono-num'
                  : 'bg-white text-[#070A0F] hover:bg-[#E9EFF8]'
              }`}
            >
              <Smartphone className="h-4 w-4" />
              <span>{t.hero.ctaIos}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href="#download"
              className={`brutal-btn inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold ${
                isBrutal
                  ? 'bg-[#D9CEFF] text-[#1D2520] uppercase font-mono-num font-bold'
                  : 'border border-white/16 bg-white/[0.05] text-white backdrop-blur-md hover:bg-white/12'
              }`}
            >
              <span>{t.hero.ctaAndroid}</span>
            </a>
          </div>

          {/* Brutal Mode Nudge */}
          <button
            type="button"
            onClick={onToggleMode}
            className={`mt-5 inline-flex items-center gap-2 text-left text-xs sm:text-sm font-mono-num transition-opacity cursor-pointer ${
              isBrutal
                ? 'font-bold text-[#1D2520] bg-[#A8E7CB] px-3 py-1.5 rounded-sm border-[2.5px] border-[#1D2520] shadow-[4px_4px_0px_#1D2520]'
                : 'text-[#9AA4B2] hover:text-[#D9F369]'
            }`}
          >
            <Zap className="h-3.5 w-3.5 shrink-0" />
            <span>{isBrutal ? t.hero.brutalNudgeBrutal : t.hero.brutalNudgeClassic}</span>
          </button>

          {/* 3-metric strip: Clean hairline in Classic, Exposed Bordered Grid Cells in Brutal */}
          {isBrutal ? (
            <div className="mt-7 grid max-w-lg grid-cols-3 border-[2.5px] border-[#1D2520] bg-[#FFFBEE] shadow-[6px_6px_0px_#1D2520]">
              <div className="border-r-[2.5px] border-[#1D2520] p-3.5">
                <div className="h-1.5 w-full bg-[#D9F369] border border-[#1D2520] mb-2" />
                <div className="text-2xl sm:text-3xl font-extrabold font-mono-num">27</div>
                <div className="text-[11px] font-mono-num font-bold uppercase text-[#53574F] mt-0.5">
                  {t.hero.metrics.themes}
                </div>
              </div>
              <div className="border-r-[2.5px] border-[#1D2520] p-3.5">
                <div className="h-1.5 w-full bg-[#D9CEFF] border border-[#1D2520] mb-2" />
                <div className="text-2xl sm:text-3xl font-extrabold font-mono-num">14</div>
                <div className="text-[11px] font-mono-num font-bold uppercase text-[#53574F] mt-0.5">
                  {t.hero.metrics.puzzles}
                </div>
              </div>
              <div className="p-3.5">
                <div className="h-1.5 w-full bg-[#FFD269] border border-[#1D2520] mb-2" />
                <div className="text-2xl sm:text-3xl font-extrabold font-mono-num">2</div>
                <div className="text-[11px] font-mono-num font-bold uppercase text-[#53574F] mt-0.5">
                  {t.hero.metrics.designs}
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-7 grid max-w-lg grid-cols-3 gap-4 pt-5 border-t border-white/12">
              <div>
                <div className="text-2xl sm:text-3xl font-bold font-mono-num">27</div>
                <div className="text-xs mt-0.5 text-[#9AA4B2]">{t.hero.metrics.themes}</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold font-mono-num">14</div>
                <div className="text-xs mt-0.5 text-[#9AA4B2]">{t.hero.metrics.puzzles}</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold font-mono-num">2</div>
                <div className="text-xs mt-0.5 text-[#9AA4B2]">{t.hero.metrics.designs}</div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Right Phone Video Column */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5 flex justify-center"
        >
          {isBrutal && (
            <>
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -left-2 bottom-16 z-20 -rotate-6 rounded-sm border-[2.5px] border-[#1D2520] bg-[#FF907F] px-3 py-1 font-mono-num text-xs font-extrabold uppercase text-[#1D2520] shadow-[4px_4px_0px_#1D2520]"
              >
                0.01s PRECISION
              </div>
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -right-1 bottom-32 z-20 rotate-6 rounded-sm border-[2.5px] border-[#1D2520] bg-[#D9CEFF] px-3 py-1 font-mono-num text-xs font-extrabold uppercase text-[#1D2520] shadow-[4px_4px_0px_#1D2520]"
              >
                WCA READY
              </div>
            </>
          )}
          <PhoneMockup
            mode={mode}
            videoSrc={isBrutal ? '/media/videos/timer-retro.mp4' : '/media/videos/timer-classic.mp4'}
            posterSrc={isBrutal ? '/media/themes/retro-light.png' : '/media/themes/cosmic.png'}
            alt="CuvoTimer iOS timer preview"
            stampLabel={isBrutal ? 'RETRO ENGINE' : undefined}
          />
        </motion.div>
      </div>

      {/* Brutal Ticker Tape */}
      {isBrutal && (
        <div className="mt-10 lg:mt-0 lg:absolute lg:bottom-0 inset-x-0 border-y-[3px] border-[#1D2520] bg-[#D9F369] py-2 overflow-hidden">
          <div className="animate-marquee flex whitespace-nowrap font-mono-num text-xs font-extrabold uppercase tracking-widest text-[#1D2520]">
            <span>{t.hero.marqueeTape}</span>
            <span>{t.hero.marqueeTape}</span>
            <span>{t.hero.marqueeTape}</span>
            <span>{t.hero.marqueeTape}</span>
          </div>
        </div>
      )}
    </section>
  );
}
