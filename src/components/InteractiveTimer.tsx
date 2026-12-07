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
        ? 'text-[#D6321E]'
        : 'text-[#FF6B6B]'
      : phase === 'ready'
      ? isBrutal
        ? 'text-[#127A4B]'
        : 'text-[#34D399]'
      : isBrutal
      ? 'text-[#1D2520]'
      : 'text-white';

  const statusText =
    phase === 'holding'
      ? t.sandbox.holdMore
      : phase === 'ready'
      ? t.sandbox.releaseReady
      : phase === 'running'
      ? t.sandbox.running
      : padFocused
      ? t.sandbox.holdPrompt
      : `${t.sandbox.holdPrompt} · ${t.sandbox.spacebarHint}`;

  return (
    <section id="try-timer" className="relative py-8 sm:py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <div className="glass-surface overflow-hidden">
          {/* Retro OS Window Chrome in Brutal Mode */}
          {isBrutal && (
            <div className="flex items-center justify-between border-b-[3px] border-[#1D2520] bg-[#1D2520] px-4 py-2.5 text-[#F6F0DD]">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 border border-[#1D2520] bg-[#FF907F]" />
                <span className="h-3 w-3 border border-[#1D2520] bg-[#FFD269]" />
                <span className="h-3 w-3 border border-[#1D2520] bg-[#D9F369]" />
                <span className="ml-2 font-mono-num text-xs font-bold tracking-wider">
                  {t.sandbox.windowTitle}
                </span>
              </div>
              <span className="font-mono-num text-[11px] font-bold text-[#D9F369]">READY</span>
            </div>
          )}

          <div className="p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span
                  className={`inline-block text-[11px] font-mono-num font-bold uppercase tracking-widest ${
                    isBrutal
                      ? 'rounded-sm border-2 border-[#1D2520] bg-[#FFD269] px-2.5 py-0.5 text-[#1D2520]'
                      : 'text-[#4A8BFF]'
                  }`}
                >
                  {t.sandbox.eyebrow}
                </span>
                <h2
                  className={`mt-1.5 text-xl sm:text-2xl font-bold tracking-tight ${
                    isBrutal ? 'uppercase' : ''
                  }`}
                >
                  {t.sandbox.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setScramble(generate3x3Scramble())}
                className={`brutal-btn inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono-num font-bold cursor-pointer ${
                  isBrutal
                    ? 'bg-[#D9CEFF] text-[#1D2520] uppercase'
                    : 'border border-white/14 bg-white/6 text-[#E2E8F0] hover:bg-white/12'
                }`}
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>{t.sandbox.newScramble}</span>
              </button>
            </div>

            {/* Scramble Bar */}
            <div
              className={`mt-5 px-4 py-3 text-center font-mono-num text-sm sm:text-base font-bold tracking-wide ${
                isBrutal
                  ? 'rounded-sm border-[2.5px] border-[#1D2520] bg-[#D9CEFF] text-[#1D2520] shadow-[4px_4px_0px_#1D2520]'
                  : 'rounded-2xl border border-white/10 bg-white/4 text-[#E2E8F0]'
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
              className={`mt-4 flex flex-col items-center justify-center py-7 sm:py-8 px-4 select-none cursor-pointer touch-none outline-none transition-colors ${
                isBrutal
                  ? 'rounded-sm border-[3px] border-[#1D2520] bg-[#F6F0DD] shadow-[inset_0_0_0_2px_rgba(29,37,32,0.06)] focus-visible:ring-4 focus-visible:ring-[#D9F369]'
                  : 'rounded-3xl border border-white/10 bg-black/30 hover:bg-black/45 focus-visible:ring-2 focus-visible:ring-[#4A8BFF]'
              }`}
            >
              <div
                className={`font-mono-num font-bold tracking-tight transition-colors ${timeColorClass}`}
                style={{ fontSize: 'clamp(3.2rem, 8vw, 5.75rem)', lineHeight: 1 }}
              >
                {displayTime}
              </div>
              <div
                className={`mt-3 text-xs sm:text-sm font-mono-num ${
                  isBrutal ? 'text-[#53574F] font-bold uppercase' : 'text-[#9AA4B2]'
                }`}
              >
                {statusText}
              </div>
            </div>

            {/* Bottom Controls + Mini Stats */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!solves.length}
                  onClick={() => toggleLastPenalty('+2')}
                  className={`brutal-btn px-3 py-1.5 text-xs font-mono-num font-bold cursor-pointer disabled:opacity-40 ${
                    isBrutal
                      ? 'bg-[#FFD269] text-[#1D2520]'
                      : 'border border-white/14 bg-white/6 text-white hover:bg-white/12'
                  }`}
                >
                  +2
                </button>
                <button
                  type="button"
                  disabled={!solves.length}
                  onClick={() => toggleLastPenalty('DNF')}
                  className={`brutal-btn px-3 py-1.5 text-xs font-mono-num font-bold cursor-pointer disabled:opacity-40 ${
                    isBrutal
                      ? 'bg-[#FF907F] text-[#1D2520]'
                      : 'border border-white/14 bg-white/6 text-white hover:bg-white/12'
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
                  className={`brutal-btn inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono-num font-bold cursor-pointer disabled:opacity-40 ${
                    isBrutal
                      ? 'bg-[#FFFBEE] text-[#1D2520]'
                      : 'border border-white/14 bg-white/6 text-[#9AA4B2] hover:text-white'
                  }`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>{t.sandbox.reset}</span>
                </button>
              </div>

              <div className="flex items-center gap-2.5 sm:gap-4 font-mono-num text-xs sm:text-sm">
                <div
                  className={`px-3 py-1.5 ${
                    isBrutal
                      ? 'rounded-sm border-2 border-[#1D2520] bg-[#D9F369] text-[#1D2520] font-extrabold shadow-[3px_3px_0px_#1D2520]'
                      : 'text-[#C7D2E2]'
                  }`}
                >
                  <span className="opacity-70">{t.sandbox.solves}: </span>
                  <span className="font-bold">{stats.count}</span>
                </div>
                <div
                  className={`px-3 py-1.5 ${
                    isBrutal
                      ? 'rounded-sm border-2 border-[#1D2520] bg-[#A8E7CB] text-[#1D2520] font-extrabold shadow-[3px_3px_0px_#1D2520]'
                      : 'text-[#C7D2E2]'
                  }`}
                >
                  <span className="opacity-70">{t.sandbox.best}: </span>
                  <span className="font-bold">{stats.best}</span>
                </div>
                <div
                  className={`px-3 py-1.5 ${
                    isBrutal
                      ? 'rounded-sm border-2 border-[#1D2520] bg-[#F7A56D] text-[#1D2520] font-extrabold shadow-[3px_3px_0px_#1D2520]'
                      : 'text-[#C7D2E2]'
                  }`}
                >
                  <span className="opacity-70">{t.sandbox.ao5}: </span>
                  <span className="font-bold">{stats.ao5}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
