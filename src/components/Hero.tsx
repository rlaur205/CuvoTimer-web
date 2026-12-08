import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { DesignMode, Translations } from '../i18n/translations';
import { PhoneMockup } from './PhoneMockup';

interface HeroProps {
  mode: DesignMode;
  t: Translations;
}

export function Hero({ mode, t }: HeroProps) {
  const isBrutal = mode === 'brutal';

  return (
    <section
      className={`relative pt-8 pb-14 sm:pt-12 sm:pb-20 lg:py-16 lg:min-h-[calc(100svh-64px)] lg:flex lg:items-center ${
        isBrutal ? 'border-b-2 border-[#1D2520]' : ''
      }`}
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Quiet Eyebrow with Cuvo square accent */}
          <div className="inline-flex items-center gap-2.5 text-sm text-[var(--fg-secondary)]">
            <span
              className={`h-2 w-2 rounded-[2px] ${
                isBrutal ? 'bg-[#1D2520]' : 'bg-[#4A8BFF]'
              }`}
            />
            <span>{t.hero.eyebrow}</span>
          </div>

          {/* H1 */}
          <h1
            className="mt-4 font-medium tracking-[-0.03em] leading-[1.02] text-[var(--fg)]"
            style={{ fontSize: 'clamp(2.65rem, 5.5vw, 4.5rem)' }}
          >
            <span className="block">{t.hero.titleLine1}</span>
            <span
              className={
                isBrutal
                  ? 'mt-1.5 inline-block rounded-2xl border-2 border-[#1D2520] bg-[#D9F369] px-3.5 py-0.5 shadow-[4px_4px_0px_#1D2520]'
                  : 'block text-[#4A8BFF]'
              }
            >
              {t.hero.titleLine2}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 max-w-lg text-base sm:text-lg leading-relaxed text-[var(--fg-secondary)]">
            {t.hero.subtitle}
          </p>

          {/* Primary + Secondary CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#download"
              className={`cuvo-btn inline-flex h-12 items-center gap-2 px-6 text-sm sm:text-[15px] font-medium ${
                isBrutal
                  ? 'bg-[#D9F369] text-[#1D2520]'
                  : 'bg-[#EEF2F8] text-[#090C12] hover:bg-white'
              }`}
            >
              <span>{t.hero.ctaIos}</span>
              <ArrowUpRight className="h-4 w-4 stroke-[1.75]" />
            </a>

            <a
              href="#try-timer"
              className={`cuvo-btn inline-flex h-12 items-center px-5 text-sm sm:text-[15px] font-medium ${
                isBrutal
                  ? 'bg-[#FFFBEE] text-[#1D2520]'
                  : 'border border-[rgba(238,242,248,0.14)] bg-[#181F2D] text-[#EEF2F8] hover:bg-[#1E2637]'
              }`}
            >
              {t.hero.ctaSecondary}
            </a>
          </div>

          {/* 3-Metric Strip */}
          {isBrutal ? (
            <div className="mt-8 sm:mt-10 grid max-w-md grid-cols-3 overflow-hidden rounded-2xl border-2 border-[#1D2520] bg-[#FFFBEE] shadow-[4px_4px_0px_#1D2520]">
              <div className="border-r-2 border-[#1D2520] p-4">
                <div className="h-1 w-8 rounded-full bg-[#D9F369] border border-[#1D2520] mb-2" />
                <div className="text-2xl sm:text-3xl font-medium font-mono-num">27</div>
                <div className="text-xs text-[#4A524C] mt-0.5">{t.hero.metrics.themes}</div>
              </div>
              <div className="border-r-2 border-[#1D2520] p-4">
                <div className="h-1 w-8 rounded-full bg-[#D9CEFF] border border-[#1D2520] mb-2" />
                <div className="text-2xl sm:text-3xl font-medium font-mono-num">15</div>
                <div className="text-xs text-[#4A524C] mt-0.5">{t.hero.metrics.puzzles}</div>
              </div>
              <div className="p-4">
                <div className="h-1 w-8 rounded-full bg-[#FFD269] border border-[#1D2520] mb-2" />
                <div className="text-2xl sm:text-3xl font-medium font-mono-num">2</div>
                <div className="text-xs text-[#4A524C] mt-0.5">{t.hero.metrics.designs}</div>
              </div>
            </div>
          ) : (
            <div className="mt-8 sm:mt-10 grid max-w-md grid-cols-3 gap-6 pt-6 border-t border-[rgba(238,242,248,0.08)]">
              <div>
                <div className="text-2xl sm:text-3xl font-medium font-mono-num">27</div>
                <div className="text-xs text-[#6E7A8E] mt-1">{t.hero.metrics.themes}</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-medium font-mono-num">15</div>
                <div className="text-xs text-[#6E7A8E] mt-1">{t.hero.metrics.puzzles}</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-medium font-mono-num">2</div>
                <div className="text-xs text-[#6E7A8E] mt-1">{t.hero.metrics.designs}</div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Right Phone Video Column */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center"
        >
          <PhoneMockup
            mode={mode}
            videoSrc={isBrutal ? '/media/videos/timer-retro.mp4' : '/media/videos/timer-classic.mp4'}
            posterSrc={isBrutal ? '/media/themes/retro-light.png' : '/media/themes/dark.png'}
            alt="CuvoTimer iOS timer preview"
          />
        </motion.div>
      </div>
    </section>
  );
}
