import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RefreshCw, Trash2 } from 'lucide-react';
import { DesignMode, Translations } from '../i18n/translations';
import { generate3x3Scramble } from '../data/puzzles';

interface InteractiveTimerProps {
  mode: DesignMode;
  t: Translations;
}

type TimerPhase = 'idle' | 'holding' | 'ready' | 'running';

interface SolveEntry {
  ms: number;
  penalty: 'none' | '+2' | 'DNF';
}

function formatMs(ms: number): string {
  const totalSec = ms / 1000;
  if (totalSec >= 60) {
    const mins = Math.floor(totalSec / 60);
    const rem = (totalSec % 60).toFixed(2).padStart(5, '0');
    return `${mins}:${rem}`;
  }
  return totalSec.toFixed(2);
}

function effectiveMs(s: SolveEntry): number {
  if (s.penalty === 'DNF') return Infinity;
  return s.penalty === '+2' ? s.ms + 2000 : s.ms;
}

export function InteractiveTimer({ mode, t }: InteractiveTimerProps) {
  const isBrutal = mode === 'brutal';
  const [scramble, setScramble] = useState(() => generate3x3Scramble());
  const [phase, setPhase] = useState<TimerPhase>('idle');
  const [elapsedMs, setElapsedMs] = useState(0);
  const [solves, setSolves] = useState<SolveEntry[]>([]);
  const [padFocused, setPadFocused] = useState(false);

  const phaseRef = useRef<TimerPhase>('idle');
  const holdTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  const setPhaseSync = (next: TimerPhase) => {
    phaseRef.current = next;
    setPhase(next);
  };

  const clearHoldTimeout = () => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  const stopRaf = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const startHolding = useCallback(() => {
    if (phaseRef.current === 'running') {
      stopRaf();
      const finalMs = Math.max(10, Math.round(performance.now() - startTimeRef.current));
      setElapsedMs(finalMs);
      setSolves((prev) => [{ ms: finalMs, penalty: 'none' as const }, ...prev].slice(0, 12));
      setScramble(generate3x3Scramble());
      setPhaseSync('idle');
      return;
    }
    if (phaseRef.current !== 'idle') return;
    setPhaseSync('holding');
    clearHoldTimeout();
    holdTimerRef.current = window.setTimeout(() => {
      if (phaseRef.current === 'holding') {
        setPhaseSync('ready');
      }
    }, 350);
  }, []);

  const releaseHold = useCallback(() => {
    if (phaseRef.current === 'holding') {
      clearHoldTimeout();
      setPhaseSync('idle');
      return;
    }
    if (phaseRef.current === 'ready') {
      clearHoldTimeout();
      startTimeRef.current = performance.now();
      setPhaseSync('running');
      const tick = () => {
        if (phaseRef.current !== 'running') return;
        setElapsedMs(Math.round(performance.now() - startTimeRef.current));
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    }
  }, []);

  useEffect(() => {
    return () => {
      clearHoldTimeout();
      stopRaf();
    };
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.code === 'Space') {
      e.preventDefault();
      if (!e.repeat) startHolding();
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.code === 'Space') {
      e.preventDefault();
      releaseHold();
    }
  };

  const stats = useMemo(() => {
    const valid = solves.map(effectiveMs).filter((v) => Number.isFinite(v));
    const best = valid.length ? formatMs(Math.min(...valid)) : '—';
    let ao5 = '—';
    if (solves.length >= 5) {
      const last5 = solves.slice(0, 5).map(effectiveMs);
      const dnfs = last5.filter((v) => !Number.isFinite(v)).length;
      if (dnfs >= 2) {
        ao5 = 'DNF';
      } else {
        const sorted = [...last5].sort((a, b) => a - b);
        const middle = sorted.slice(1, 4);
        ao5 = formatMs(middle.reduce((a, b) => a + b, 0) / 3);
      }
    }
    return { count: solves.length, best, ao5 };
  }, [solves]);

  const toggleLastPenalty = (penalty: '+2' | 'DNF') => {
    setSolves((prev) => {
      if (!prev.length) return prev;
      const [first, ...rest] = prev;
      return [{ ...first, penalty: first.penalty === penalty ? 'none' : penalty }, ...rest];
    });
  };

  const displayTime = useMemo(() => {
    if (phase === 'idle' && solves.length > 0 && elapsedMs > 0) {
      const latest = solves[0];
      if (latest.penalty === 'DNF') return 'DNF';
      if (latest.penalty === '+2') return `${formatMs(latest.ms + 2000)}+`;
    }
    return formatMs(elapsedMs);
  }, [elapsedMs, phase, solves]);

  const timeColorClass =
    phase === 'holding'
      ? isBrutal
        ? 'text-[#DC2626]'
        : 'text-[#E5484D]'
      : phase === 'ready'
      ? isBrutal
        ? 'text-[#16A34A]'
        : 'text-[#4CC38A]'
      : isBrutal
      ? 'text-[#1D2520]'
      : 'text-[#EEF2F8]';

  return (
    <section id="try-timer" className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <div className="cuvo-surface p-5 sm:p-8">
          {/* Header */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--fg-secondary)]">
                <span
                  className={`h-1.5 w-1.5 rounded-[2px] ${
                    isBrutal ? 'bg-[#1D2520]' : 'bg-[#4A8BFF]'
                  }`}
                />
                <span>{t.sandbox.eyebrow}</span>
              </div>
              <h2 className="mt-2 text-2xl sm:text-3xl font-medium tracking-tight text-[var(--fg)]">
                {t.sandbox.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setScramble(generate3x3Scramble())}
              className={`cuvo-btn inline-flex h-9 items-center gap-2 px-3.5 text-xs font-medium cursor-pointer ${
                isBrutal
                  ? 'bg-[#D9CEFF] text-[#1D2520]'
                  : 'border border-[rgba(238,242,248,0.12)] bg-[#181F2D] text-[#EEF2F8] hover:bg-[#20293B]'
              }`}
            >
              <RefreshCw className="h-3.5 w-3.5 stroke-[1.5]" />
              <span>{t.sandbox.newScramble}</span>
            </button>
          </div>

          {/* Scramble Bar */}
          <div
            className={`mt-6 px-4 py-3 text-center font-mono-num text-sm sm:text-base font-medium tracking-wide ${
              isBrutal
                ? 'rounded-2xl border-2 border-[#1D2520] bg-[#D9CEFF] text-[#1D2520] shadow-[3px_3px_0px_#1D2520]'
                : 'rounded-xl border border-[rgba(238,242,248,0.08)] bg-[#0C1018] text-[#EEF2F8]'
            }`}
          >
            {scramble}
          </div>

          {/* Interactive Pad */}
          <div
            role="button"
            tabIndex={0}
            aria-label={t.sandbox.holdPrompt}
            onFocus={() => setPadFocused(true)}
            onBlur={() => setPadFocused(false)}
            onKeyDown={handleKeyDown}
            onKeyUp={handleKeyUp}
            onPointerDown={(e) => {
              e.currentTarget.focus();
              startHolding();
            }}
            onPointerUp={releaseHold}
            onPointerCancel={releaseHold}
            className={`mt-4 flex flex-col items-center justify-center py-10 sm:py-12 px-4 select-none cursor-pointer touch-none outline-none transition-[background-color,border-color] duration-150 ${
              isBrutal
                ? 'rounded-2xl border-2 border-[#1D2520] bg-[#F6F0DD] focus-visible:ring-2 focus-visible:ring-[#1D2520]'
                : 'rounded-xl border border-[rgba(238,242,248,0.08)] bg-[#090C12] hover:border-[rgba(238,242,248,0.16)] focus-visible:ring-2 focus-visible:ring-[#4A8BFF]'
            }`}
          >
            <div
              className={`font-mono-num font-medium tracking-[-0.03em] transition-colors duration-150 ${timeColorClass}`}
              style={{ fontSize: 'clamp(3.5rem, 8.5vw, 6rem)', lineHeight: 1 }}
            >
              {displayTime}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm text-[var(--fg-secondary)]">
              {phase === 'holding' ? (
                <span>{t.sandbox.holdMore}</span>
              ) : phase === 'ready' ? (
                <span>{t.sandbox.releaseReady}</span>
              ) : phase === 'running' ? (
                <span>{t.sandbox.running}</span>
              ) : (
                <>
                  <span>{t.sandbox.holdPrompt}</span>
                  <kbd
                    className={`rounded-md px-1.5 py-0.5 font-mono-num text-[11px] font-medium ${
                      isBrutal
                        ? 'border border-[#1D2520] bg-[#FFFBEE] text-[#1D2520]'
                        : 'border border-[rgba(238,242,248,0.14)] bg-[#181F2D] text-[#EEF2F8]'
                    }`}
                  >
                    Space
                  </kbd>
                  {!padFocused && (
                    <span className="text-[var(--fg-muted)]">· {t.sandbox.spacebarHint}</span>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Bottom Controls + Stats */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!solves.length}
                onClick={() => toggleLastPenalty('+2')}
                className={`cuvo-btn h-9 px-3.5 text-xs font-mono-num font-medium cursor-pointer disabled:opacity-40 ${
                  isBrutal
                    ? 'bg-[#FFD269] text-[#1D2520]'
                    : 'border border-[rgba(238,242,248,0.12)] bg-[#181F2D] text-[#EEF2F8] hover:bg-[#20293B]'
                }`}
              >
                +2
              </button>
              <button
                type="button"
                disabled={!solves.length}
                onClick={() => toggleLastPenalty('DNF')}
                className={`cuvo-btn h-9 px-3.5 text-xs font-mono-num font-medium cursor-pointer disabled:opacity-40 ${
                  isBrutal
                    ? 'bg-[#FF907F] text-[#1D2520]'
                    : 'border border-[rgba(238,242,248,0.12)] bg-[#181F2D] text-[#EEF2F8] hover:bg-[#20293B]'
                }`}
              >
                DNF
              </button>
              <button
                type="button"
                disabled={!solves.length}
                onClick={() => {
                  setSolves([]);
                  setElapsedMs(0);
                }}
                className={`cuvo-btn inline-flex h-9 items-center gap-1.5 px-3.5 text-xs font-medium cursor-pointer disabled:opacity-40 ${
                  isBrutal
                    ? 'bg-[#FFFBEE] text-[#1D2520]'
                    : 'border border-[rgba(238,242,248,0.12)] bg-[#181F2D] text-[#9BA6B8] hover:text-[#EEF2F8]'
                }`}
              >
                <Trash2 className="h-3.5 w-3.5 stroke-[1.5]" />
                <span>{t.sandbox.reset}</span>
              </button>
            </div>

            <div
              className={`flex items-center gap-5 sm:gap-6 font-mono-num text-xs sm:text-sm ${
                isBrutal
                  ? 'rounded-xl border-2 border-[#1D2520] bg-[#A8E7CB] px-4 py-2 text-[#1D2520] shadow-[2px_2px_0px_#1D2520]'
                  : 'text-[#9BA6B8]'
              }`}
            >
              <div>
                <span className="opacity-75">{t.sandbox.solves} </span>
                <span className="font-medium text-[var(--fg)]">{stats.count}</span>
              </div>
              <div>
                <span className="opacity-75">{t.sandbox.best} </span>
                <span className="font-medium text-[var(--fg)]">{stats.best}</span>
              </div>
              <div>
                <span className="opacity-75">{t.sandbox.ao5} </span>
                <span className="font-medium text-[var(--fg)]">{stats.ao5}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
