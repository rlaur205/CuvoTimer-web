import { useEffect, useRef } from 'react';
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
  const sceneRef = useRef<HTMLElement | null>(null);

  // Smooth rAF pointer parallax for the 3-phone stage on desktop fine pointers
  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    if (
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let raf = 0;

    const tick = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      el.style.setProperty('--mx', x.toFixed(4));
      el.style.setProperty('--my', y.toFixed(4));
      if (Math.abs(tx - x) > 0.0005 || Math.abs(ty - y) > 0.0005) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sceneRef}
      style={{ ['--mx' as string]: '0', ['--my' as string]: '0' }}
      className="relative overflow-hidden pt-20 sm:pt-24 pb-8 sm:pb-12 lg:min-h-[820px] lg:h-[min(100svh,1020px)] flex flex-col justify-between"
    >
      {/* Architectural Container Hairlines */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {!isBrutal && (
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 52% 48% at 50% 42%, rgba(74, 139, 255, 0.16), rgba(74, 139, 255, 0.03) 50%, transparent 72%)',
            }}
          />
        )}
        <div
          className={`mx-auto hidden h-full max-w-[1520px] xl:block border-x ${
            isBrutal ? 'border-[#1D2520]/[0.08]' : 'border-white/[0.05]'
          }`}
        />
      </div>

      {/* Upper Monumental Stage: Giant CUVO Wordmark + 3-Phone Depth Fan */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-8 pt-2 pb-4 min-h-[340px] sm:min-h-[400px] lg:min-h-0">
        {/* Giant Background Architectural Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
          style={{
            transform: 'translate3d(calc(var(--mx) * -18px), calc(var(--my) * -6px), 0)',
          }}
        >
          <span
            className={`whitespace-nowrap font-bold uppercase tracking-[-0.06em] leading-[0.8] ${
              isBrutal ? 'text-[#1D2520]/[0.06]' : 'hero-wordmark-classic'
            }`}
            style={{ fontSize: 'clamp(7rem, 23vw, 27rem)' }}
          >
            CUVO
          </span>
        </div>

        {/* 3-Phone Depth Fan */}
        <div className="relative z-20 flex items-center justify-center gap-0 md:gap-4 xl:gap-8">
          {/* Left Flanking Screen */}
          <motion.div
            initial={{ opacity: 0, x: 24, y: 18 }}
            animate={{ opacity: 0.78, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:block -mr-10 lg:-mr-12 origin-bottom-right"
            style={{
              transform:
                'translate3d(calc(var(--mx) * 14px), calc(var(--my) * 6px), 0) rotate(-8deg) scale(0.82)',
            }}
          >
            <PhoneMockup
              mode={mode}
              size="lg"
              imageSrc={isBrutal ? '/media/screens/detail-retro.png' : '/media/screens/detail-classic.png'}
              alt="CuvoTimer scramble and 2D diagram preview"
            />
          </motion.div>

          {/* Center Hero Live Video Phone */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-30"
            style={{
              transform: 'translate3d(calc(var(--mx) * 24px), calc(var(--my) * 10px), 0)',
            }}
          >
            <PhoneMockup
              mode={mode}
              size="lg"
              videoSrc={isBrutal ? '/media/videos/timer-retro.mp4' : '/media/videos/timer-classic.mp4'}
              posterSrc={isBrutal ? '/media/themes/retro-light.png' : '/media/themes/dark.png'}
              alt="CuvoTimer iOS live timer preview"
            />
          </motion.div>

          {/* Right Flanking Screen */}
          <motion.div
            initial={{ opacity: 0, x: -24, y: 18 }}
            animate={{ opacity: 0.78, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:block -ml-10 lg:-ml-12 origin-bottom-left"
            style={{
              transform:
                'translate3d(calc(var(--mx) * 14px), calc(var(--my) * 6px), 0) rotate(8deg) scale(0.82)',
            }}
          >
            <PhoneMockup
              mode={mode}
              size="lg"
              imageSrc={isBrutal ? '/media/screens/stats-retro.png' : '/media/screens/stats-classic.png'}
              alt="CuvoTimer statistics and averages preview"
            />
          </motion.div>
        </div>
      </div>

      {/* Bottom 4-Corner Editorial Bar */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-30 mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12 pt-6 lg:pt-4"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-8">
          {/* Bottom-Left: Headline + Sub + CTAs */}
          <div className="lg:col-span-7">
            <h1
              className="font-semibold tracking-[-0.035em] leading-[0.98] text-[var(--fg)]"
              style={{ fontSize: 'clamp(2.5rem, 4.4vw, 4.75rem)' }}
            >
              <span>{t.hero.titleLine1} </span>
              <em
                className={
                  isBrutal
                    ? 'font-serif-italic inline-block rounded-2xl border-2 border-[#1D2520] bg-[#D9F369] px-4 py-0.5 text-[#1D2520] shadow-[4px_4px_0px_#1D2520]'
                    : 'font-serif-italic text-[#6CA3FF]'
                }
              >
                {t.hero.titleLine2}
              </em>
            </h1>

            <p className="mt-4 max-w-xl text-sm sm:text-base lg:text-lg leading-relaxed text-[var(--fg-secondary)]">
              {t.hero.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#download" className="btn-chrome h-12 px-6 text-sm sm:text-[15px] font-medium">
                <span>{t.hero.ctaIos}</span>
                <ArrowUpRight className="h-4 w-4 stroke-[2]" />
              </a>

              <a href="#try-timer" className="btn-glass h-12 px-5 text-sm sm:text-[15px] font-medium">
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>

          {/* Bottom-Right: Platform Eyebrow + 3-Metric Proof Strip */}
          <div className="lg:col-span-5 lg:flex lg:flex-col lg:items-end">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-[var(--fg-secondary)]">
              <span
                className={`h-2 w-2 rounded-[2px] ${
                  isBrutal ? 'bg-[#1D2520]' : 'bg-[#4A8BFF]'
                }`}
              />
              <span>{t.hero.eyebrow}</span>
            </div>

            {isBrutal ? (
              <div className="mt-4 grid w-full max-w-md grid-cols-3 overflow-hidden rounded-2xl border-2 border-[#1D2520] bg-[#FFFBEE] shadow-[4px_4px_0px_#1D2520]">
                <div className="border-r-2 border-[#1D2520] p-3.5 sm:p-4">
                  <div className="text-2xl sm:text-3xl font-semibold font-mono-num">27</div>
                  <div className="text-xs text-[#4A524C] mt-0.5">{t.hero.metrics.themes}</div>
                </div>
                <div className="border-r-2 border-[#1D2520] p-3.5 sm:p-4">
                  <div className="text-2xl sm:text-3xl font-semibold font-mono-num">15</div>
                  <div className="text-xs text-[#4A524C] mt-0.5">{t.hero.metrics.puzzles}</div>
                </div>
                <div className="p-3.5 sm:p-4">
                  <div className="text-2xl sm:text-3xl font-semibold font-mono-num">2</div>
                  <div className="text-xs text-[#4A524C] mt-0.5">{t.hero.metrics.designs}</div>
                </div>
              </div>
            ) : (
              <div className="mt-4 grid w-full max-w-md grid-cols-3 gap-6 pt-4 border-t border-white/[0.1]">
                <div>
                  <div className="text-2xl sm:text-3xl xl:text-4xl font-medium font-mono-num text-[#EEF2F8]">
                    27
                  </div>
                  <div className="text-xs text-[#647084] mt-1">{t.hero.metrics.themes}</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl xl:text-4xl font-medium font-mono-num text-[#EEF2F8]">
                    15
                  </div>
                  <div className="text-xs text-[#647084] mt-1">{t.hero.metrics.puzzles}</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl xl:text-4xl font-medium font-mono-num text-[#EEF2F8]">
                    2
                  </div>
                  <div className="text-xs text-[#647084] mt-1">{t.hero.metrics.designs}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
