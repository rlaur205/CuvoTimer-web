import { useRef } from 'react';
import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { DesignMode, Translations } from '../i18n/translations';

interface ManifestoSectionProps {
  mode: DesignMode;
  t: Translations;
}

function Word({
  word,
  range,
  progress,
  reduced,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
  reduced: boolean | null;
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);

  if (reduced) {
    return <span className="inline-block mr-[0.26em]">{word}</span>;
  }

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
}

export function ManifestoSection({ mode, t }: ManifestoSectionProps) {
  const isBrutal = mode === 'brutal';
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.45'],
  });

  const words = t.manifesto.text.split(' ');

  if (isBrutal) {
    return (
      <section className="relative py-12 sm:py-16 px-5 sm:px-8 lg:px-12">
        <div
          ref={containerRef}
          className="mx-auto max-w-[1520px] overflow-hidden rounded-3xl border-[3px] border-[#1D2520] bg-[#FFFBEE] shadow-[8px_8px_0px_#1D2520]"
        >
          <div className="flex items-center justify-between border-b-[3px] border-[#1D2520] bg-[#FFD269] px-6 py-2.5 text-[#1D2520]">
            <span className="font-mono-num text-xs font-extrabold uppercase tracking-wider">
              // MANIFESTO // CUVOTIMER
            </span>
            <span className="h-3 w-3 rounded-[3px] border-2 border-[#1D2520] bg-[#FFFBEE]" />
          </div>
          <div className="px-6 sm:px-12 py-10 sm:py-14">
            <p
              className="mx-auto max-w-5xl text-center font-extrabold uppercase leading-[1.18] tracking-[-0.03em] text-[#1D2520]"
              style={{ fontSize: 'clamp(1.5rem, 2.8vw, 3rem)' }}
            >
              {words.map((word, idx) => {
                const start = idx / words.length;
                const end = Math.min(1, start + 1.4 / words.length);
                return (
                  <Word
                    key={`${word}-${idx}`}
                    word={word}
                    range={[start, end]}
                    progress={scrollYProgress}
                    reduced={reduced}
                  />
                );
              })}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative">
      <div className="border-y border-white/[0.08] bg-[#070A10]">
        <div className="mx-auto flex max-w-[1520px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 py-4 font-mono-num text-[11px] sm:text-xs tracking-[0.14em] uppercase text-[var(--fg-muted)]">
          <span>{t.manifesto.leftMeta}</span>
          <span className="hidden sm:inline">{t.manifesto.centerMeta}</span>
          <span>{t.manifesto.rightMeta}</span>
        </div>
      </div>

      <div ref={containerRef} className="py-16 sm:py-24 px-5 sm:px-8 lg:px-12">
        <p
          className="mx-auto max-w-5xl text-center font-medium leading-[1.2] tracking-[-0.025em] text-[var(--fg)]"
          style={{ fontSize: 'clamp(1.65rem, 3.1vw, 3.25rem)' }}
        >
          {words.map((word, idx) => {
            const start = idx / words.length;
            const end = Math.min(1, start + 1.4 / words.length);
            return (
              <Word
                key={`${word}-${idx}`}
                word={word}
                range={[start, end]}
                progress={scrollYProgress}
                reduced={reduced}
              />
            );
          })}
        </p>
      </div>
    </section>
  );
}
