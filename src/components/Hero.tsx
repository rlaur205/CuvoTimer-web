import { useModeScreens } from '../data/modeScreens';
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
  const screens = useModeScreens();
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
      className="relative overflow-hidden pt-24 sm:pt-28 pb-0 lg:min-h-[min(100svh,960px)] flex flex-col justify-between gap-4"
    >
      {/* Architectural Container Hairlines / Brutal Crosshairs */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {!isBrutal && (
          <div
            className="hero-spotlight absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 45% 45% at 50% 42%, rgba(74, 139, 255, 0.22), rgba(74, 139, 255, 0.04) 52%, transparent 72%)',
            }}
          />
        )}
        <div
          className={`hero-hairlines mx-auto hidden h-full max-w-[1520px] xl:block border-x ${
            isBrutal ? 'border-[#1D2520]/[0.1]' : 'border-white/[0.05]'
          }`}
        />
      </div>

      {isBrutal && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-6 top-24 font-mono-num text-xl font-bold text-[#1D2520]/45 select-none"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-6 top-24 font-mono-num text-xl font-bold text-[#1D2520]/45 select-none"
          >
            +
          </span>
        </>
      )}

      {/* Upper Monumental Stage: Giant CUVO Wordmark + Dominant Center Phone */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-8 pt-3 pb-2 min-h-[320px] sm:min-h-[380px] lg:min-h-0">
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
              isBrutal ? 'text-[#1D2520]/[0.07]' : 'hero-wordmark-classic'
            }`}
            style={{ fontSize: 'clamp(7rem, 23vw, 27rem)' }}
          >
            CUVO
          </span>
        </div>

        {/* 5-Phone Graduated Depth Fan: Center Phone Clearly Dominates */}
        <div className="relative z-20 flex items-center justify-center gap-3 md:gap-5 xl:gap-6 2xl:gap-7">
          {/* Far-Left Outer Flanking Screen */}
          <motion.div
            initial={{ opacity: 0, x: 36, y: 24 }}
            animate={{ opacity: isBrutal ? 0.78 : 0.66, x: 0, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={`hidden xl:block translate-y-4 z-0 ${
              isBrutal ? 'saturate-[0.85]' : 'blur-[0.5px] brightness-85'
            }`}
          >
            <div
              className="origin-bottom-right"
              style={{
                transform:
                  'translate3d(calc(var(--mx) * 5px), calc(var(--my) * 2px), 0) rotate(-3deg)',
              }}
            >
              <PhoneMockup
                mode={mode}
                size="heroOuter"
                subdued
                imageSrc={screens.sessions ?? (isBrutal ? '/media/screens/sessions-retro.png' : '/media/screens/sessions-classic.png')}
                alt="CuvoTimer unlimited sessions preview"
              />
            </div>
          </motion.div>

          {/* Inner-Left Receding Flanking Screen */}
          <motion.div
            initial={{ opacity: 0, x: 24, y: 16 }}
            animate={{ opacity: isBrutal ? 0.9 : 0.82, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={`hidden md:block translate-y-2 z-10 ${
              isBrutal ? 'saturate-95' : 'brightness-90'
            }`}
          >
            <div
              className="origin-bottom-right"
              style={{
                transform:
                  'translate3d(calc(var(--mx) * 12px), calc(var(--my) * 5px), 0) rotate(-1.5deg)',
              }}
            >
              <PhoneMockup
                mode={mode}
                size="heroSide"
                subdued
                imageSrc={screens.detail ?? (isBrutal ? '/media/screens/detail-retro.png' : '/media/screens/detail-classic.png')}
                alt="CuvoTimer scramble and 2D diagram preview"
              />
            </div>
          </motion.div>

          {/* Center Dominant Hero Live Video Phone */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-30"
          >
            <div
              style={{
                transform: 'translate3d(calc(var(--mx) * 24px), calc(var(--my) * 10px), 0)',
              }}
            >
              {/* Tilted Neo-Brutalist Stickers around the Hero Phone */}
              {isBrutal && (
                <>
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute top-6 -right-5 z-40 rotate-3 rounded-xl border-[2.5px] border-[#1D2520] bg-[#D9F369] px-3 py-1 font-mono-num text-[11px] font-extrabold uppercase tracking-wider text-[#1D2520] shadow-[4px_4px_0px_#1D2520]"
                  >
                    RETRO ENGINE
                  </div>
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute -left-5 bottom-16 z-40 -rotate-6 rounded-xl border-[2.5px] border-[#1D2520] bg-[#FF907F] px-3 py-1 font-mono-num text-[11px] font-extrabold uppercase text-[#1D2520] shadow-[4px_4px_0px_#1D2520]"
                  >
                    0.01S PRECISION
                  </div>
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute -right-5 bottom-28 z-40 rotate-6 rounded-xl border-[2.5px] border-[#1D2520] bg-[#D9CEFF] px-3 py-1 font-mono-num text-[11px] font-extrabold uppercase text-[#1D2520] shadow-[4px_4px_0px_#1D2520]"
                  >
                    WCA READY
                  </div>
                </>
              )}

              <PhoneMockup
                mode={mode}
                size="hero"
                videoSrc={screens.timer ? undefined : (isBrutal ? '/media/videos/timer-retro.mp4' : '/media/videos/timer-classic.mp4')}
                imageSrc={screens.timer}
                posterSrc={screens.timer ?? (isBrutal ? '/media/themes/retro-light.png' : '/media/themes/dark.png')}
                alt="CuvoTimer iOS live timer preview"
              />
            </div>
          </motion.div>

          {/* Inner-Right Receding Flanking Screen */}
          <motion.div
            initial={{ opacity: 0, x: -24, y: 16 }}
            animate={{ opacity: isBrutal ? 0.9 : 0.82, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className={`hidden md:block translate-y-2 z-10 ${
              isBrutal ? 'saturate-95' : 'brightness-90'
            }`}
          >
            <div
              className="origin-bottom-left"
              style={{
                transform:
                  'translate3d(calc(var(--mx) * 12px), calc(var(--my) * 5px), 0) rotate(1.5deg)',
              }}
            >
              <PhoneMockup
                mode={mode}
                size="heroSide"
                subdued
                imageSrc={screens.stats ?? (isBrutal ? '/media/screens/stats-retro.png' : '/media/screens/stats-classic.png')}
                alt="CuvoTimer statistics and averages preview"
              />
            </div>
          </motion.div>

          {/* Far-Right Outer Flanking Screen */}
          <motion.div
            initial={{ opacity: 0, x: -36, y: 24 }}
            animate={{ opacity: isBrutal ? 0.78 : 0.66, x: 0, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className={`hidden xl:block translate-y-4 z-0 ${
              isBrutal ? 'saturate-[0.85]' : 'blur-[0.5px] brightness-85'
            }`}
          >
            <div
              className="origin-bottom-left"
              style={{
                transform:
                  'translate3d(calc(var(--mx) * 5px), calc(var(--my) * 2px), 0) rotate(3deg)',
              }}
            >
              <PhoneMockup
                mode={mode}
                size="heroOuter"
                subdued
                imageSrc={screens['room-timer'] ?? (isBrutal ? '/media/screens/room-retro-timer.png' : '/media/screens/room-classic-timer.png')}
                alt="CuvoTimer live online rooms preview"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom 4-Corner Editorial Bar */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className={`relative z-30 mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12 pt-3 ${
          isBrutal ? 'pb-4 sm:pb-6' : 'pb-8 sm:pb-10'
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-8">
          {/* Bottom-Left: Headline + Sub + CTAs */}
          <div className="lg:col-span-7">
            {isBrutal && (
              <div className="mb-3.5 inline-flex items-center gap-2 rounded-xl border-[2.5px] border-[#1D2520] bg-[#FFD269] px-3.5 py-1 font-mono-num text-xs font-extrabold uppercase tracking-wider text-[#1D2520] shadow-[4px_4px_0px_#1D2520]">
                <span className="h-2 w-2 rounded-[2px] bg-[#1D2520]" />
                <span>{t.hero.eyebrow}</span>
              </div>
            )}

            <h1
              className={`tracking-[-0.035em] leading-[0.96] text-[var(--fg)] ${
                isBrutal ? 'font-extrabold uppercase' : 'font-semibold'
              }`}
              style={{ fontSize: 'clamp(2.3rem, 3.8vw, 4.25rem)' }}
            >
              <span>{t.hero.titleLine1} </span>
              {isBrutal ? (
                <span className="mt-1 inline-block -rotate-1 rounded-2xl border-[3px] border-[#1D2520] bg-[#D9F369] px-4 py-0.5 text-[#1D2520] shadow-[6px_6px_0px_#1D2520]">
                  {t.hero.titleLine2}
                </span>
              ) : (
                <em className="font-serif-italic text-[#6CA3FF]">{t.hero.titleLine2}</em>
              )}
            </h1>

            <p
              className={`mt-4 max-w-xl text-sm sm:text-base leading-relaxed ${
                isBrutal
                  ? 'rounded-2xl border-[2.5px] border-[#1D2520] bg-[#FFFBEE] px-4 py-3 font-medium text-[#1D2520] shadow-[4px_4px_0px_#1D2520]'
                  : 'lg:text-lg text-[var(--fg-secondary)]'
              }`}
            >
              {t.hero.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <a href="#download" className="btn-chrome h-12 px-6 text-sm sm:text-[15px]">
                <span>{t.hero.ctaIos}</span>
                <ArrowUpRight className="h-4 w-4 stroke-[2]" />
              </a>

              <a href="#try-timer" className="btn-glass h-12 px-5 text-sm sm:text-[15px]">
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>

          {/* Bottom-Right: Platform Eyebrow + 3-Metric Strip */}
          <div className="lg:col-span-5 lg:flex lg:flex-col lg:items-end">
            {!isBrutal && (
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-[var(--fg-secondary)]">
                <span className="eyebrow-dot h-2 w-2 rounded-[2px] bg-[#4A8BFF]" />
                <span>{t.hero.eyebrow}</span>
              </div>
            )}

            {isBrutal ? (
              <div className="mt-2 grid w-full max-w-md grid-cols-3 overflow-hidden rounded-2xl border-[3px] border-[#1D2520] bg-[#FFFBEE] shadow-[6px_6px_0px_#1D2520]">
                <div className="border-r-[3px] border-[#1D2520] p-3.5">
                  <div className="h-1.5 w-full rounded-full bg-[#D9F369] border border-[#1D2520] mb-2" />
                  <div className="text-2xl sm:text-3xl font-extrabold font-mono-num">27</div>
                  <div className="text-[11px] font-mono-num font-bold uppercase text-[#53574F] mt-0.5">
                    {t.hero.metrics.themes}
                  </div>
                </div>
                <div className="border-r-[3px] border-[#1D2520] p-3.5">
                  <div className="h-1.5 w-full rounded-full bg-[#D9CEFF] border border-[#1D2520] mb-2" />
                  <div className="text-2xl sm:text-3xl font-extrabold font-mono-num">15</div>
                  <div className="text-[11px] font-mono-num font-bold uppercase text-[#53574F] mt-0.5">
                    {t.hero.metrics.puzzles}
                  </div>
                </div>
                <div className="p-3.5">
                  <div className="h-1.5 w-full rounded-full bg-[#FFD269] border border-[#1D2520] mb-2" />
                  <div className="text-2xl sm:text-3xl font-extrabold font-mono-num">4</div>
                  <div className="text-[11px] font-mono-num font-bold uppercase text-[#53574F] mt-0.5">
                    {t.hero.metrics.designs}
                  </div>
                </div>
              </div>
            ) : (
              <div className="hero-metrics-bar mt-4 grid w-full max-w-md grid-cols-3 gap-6 pt-4 border-t border-white/[0.1]">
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
                    4
                  </div>
                  <div className="text-xs text-[#647084] mt-1">{t.hero.metrics.designs}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Radical Neo-Brutalist Lime Marquee Ticker Tape */}
      {isBrutal && (
        <div className="relative z-30 border-y-[3px] border-[#1D2520] bg-[#D9F369] py-2.5 overflow-hidden">
          <div className="animate-marquee flex w-max whitespace-nowrap font-mono-num text-xs font-extrabold uppercase tracking-widest text-[#1D2520]">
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
