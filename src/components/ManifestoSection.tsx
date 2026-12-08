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

  return (
    <section className="relative">
      {/* Classic Metadata Divider Bar (Brutal mode has the Lime Marquee Ticker directly above) */}
      {!isBrutal && (
        <div className="border-y border-white/[0.08] bg-[#070A10]">
          <div className="mx-auto flex max-w-[1520px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 py-4 font-mono-num text-[11px] sm:text-xs tracking-[0.14em] uppercase text-[var(--fg-muted)]">
            <span>{t.manifesto.leftMeta}</span>
            <span className="hidden sm:inline">{t.manifesto.centerMeta}</span>
            <span>{t.manifesto.rightMeta}</span>
          </div>
        </div>
      )}

      {/* Scroll-Driven Word-Fill Manifesto */}
      <div ref={containerRef} className="py-16 sm:py-24 px-5 sm:px-8 lg:px-12">
        <p
          className={`mx-auto max-w-5xl text-center leading-[1.18] tracking-[-0.03em] text-[var(--fg)] ${
            isBrutal ? 'font-extrabold uppercase' : 'font-medium'
          }`}
          style={{ fontSize: 'clamp(1.6rem, 3vw, 3.2rem)' }}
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
