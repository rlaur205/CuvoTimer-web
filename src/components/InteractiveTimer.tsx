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
  id: number;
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

function formatEntry(s: SolveEntry): string {
  if (s.penalty === 'DNF') return 'DNF';
  if (s.penalty === '+2') return `${formatMs(s.ms + 2000)}+`;
  return formatMs(s.ms);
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
  const nextIdRef = useRef<number>(1);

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
      const id = nextIdRef.current++;
      setSolves((prev) => [{ id, ms: finalMs, penalty: 'none' as const }, ...prev].slice(0, 12));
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
    const minVal = valid.length ? Math.min(...valid) : null;
    const maxVal = valid.length ? Math.max(...valid) : null;
    const best = minVal !== null ? formatMs(minVal) : '—';
    const mean = valid.length
      ? formatMs(valid.reduce((acc, v) => acc + v, 0) / valid.length)
      : '—';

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
    return { count: solves.length, best, ao5, mean, minVal, maxVal };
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
      return formatEntry(solves[0]);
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

  const readinessBarColor =
    phase === 'holding'
      ? '#E5484D'
      : phase === 'ready'
      ? '#4CC38A'
      : phase === 'running'
      ? '#4A8BFF'
      : 'transparent';

  return (
    <section id="try-timer" className="pb-20 sm:pb-28">
      <div className="mx-auto max-w-[1520px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          {/* Left 8 Columns: Stackmat Pad */}
          <div className="xl:col-span-8 studio-card p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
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
                <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[var(--fg)]">
                  {t.sandbox.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setScramble(generate3x3Scramble())}
                className="btn-glass h-10 px-4 text-xs sm:text-sm font-medium cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5 stroke-[1.75]" />
                <span>{t.sandbox.newScramble}</span>
              </button>
            </div>

            {/* Scramble Bar */}
            <div
              className={`mt-6 px-4 py-3.5 text-center font-mono-num text-sm sm:text-base lg:text-lg font-medium tracking-wide ${
                isBrutal
                  ? 'rounded-2xl border-2 border-[#1D2520] bg-[#D9CEFF] text-[#1D2520] shadow-[3px_3px_0px_#1D2520]'
                  : 'rounded-xl border border-white/[0.08] bg-[#070A10] text-[#EEF2F8]'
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
              className={`relative mt-5 flex min-h-[240px] sm:min-h-[290px] lg:min-h-[320px] flex-col items-center justify-center overflow-hidden px-4 py-10 select-none cursor-pointer touch-none outline-none transition-[background-color,border-color] duration-150 ${
                isBrutal
                  ? 'rounded-2xl border-2 border-[#1D2520] bg-[#F6F0DD] focus-visible:ring-2 focus-visible:ring-[#1D2520]'
                  : 'rounded-2xl border border-white/[0.08] bg-[#06080D] hover:border-white/[0.16] focus-visible:ring-2 focus-visible:ring-[#4A8BFF]'
              }`}
            >
              <div
                className={`font-mono-num font-medium tracking-[-0.03em] transition-colors duration-150 ${timeColorClass}`}
                style={{ fontSize: 'clamp(4.2rem, 8.5vw, 7.25rem)', lineHeight: 1 }}
              >
                {displayTime}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm text-[var(--fg-secondary)]">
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
                      className={`rounded-md px-2 py-0.5 font-mono-num text-[11px] font-medium ${
                        isBrutal
                          ? 'border border-[#1D2520] bg-[#FFFBEE] text-[#1D2520]'
                          : 'border border-white/[0.14] bg-[#151C29] text-[#EEF2F8]'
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

              {/* Bottom Readiness Edge Bar */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1 transition-all duration-200"
                style={{
                  backgroundColor: readinessBarColor,
                  width:
                    phase === 'holding'
                      ? '55%'
                      : phase === 'ready' || phase === 'running'
                      ? '100%'
                      : '0%',
                }}
              />
            </div>

            {/* Bottom Controls */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!solves.length}
                  onClick={() => toggleLastPenalty('+2')}
                  className={`h-9 px-3.5 text-xs font-mono-num font-semibold rounded-xl cursor-pointer disabled:opacity-40 transition-colors ${
                    isBrutal
                      ? 'border-2 border-[#1D2520] bg-[#FFD269] text-[#1D2520] shadow-[2px_2px_0px_#1D2520]'
                      : 'border border-white/[0.12] bg-[#151C29] text-[#EEF2F8] hover:bg-[#1E2738]'
                  }`}
                >
                  +2
                </button>
                <button
                  type="button"
                  disabled={!solves.length}
                  onClick={() => toggleLastPenalty('DNF')}
                  className={`h-9 px-3.5 text-xs font-mono-num font-semibold rounded-xl cursor-pointer disabled:opacity-40 transition-colors ${
                    isBrutal
                      ? 'border-2 border-[#1D2520] bg-[#FF907F] text-[#1D2520] shadow-[2px_2px_0px_#1D2520]'
                      : 'border border-white/[0.12] bg-[#151C29] text-[#EEF2F8] hover:bg-[#1E2738]'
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
                  className={`inline-flex h-9 items-center gap-1.5 px-3.5 text-xs font-medium rounded-xl cursor-pointer disabled:opacity-40 transition-colors ${
                    isBrutal
                      ? 'border-2 border-[#1D2520] bg-[#FFFBEE] text-[#1D2520] shadow-[2px_2px_0px_#1D2520]'
                      : 'border border-white/[0.12] bg-[#151C29] text-[#96A2B6] hover:text-[#EEF2F8]'
                  }`}
                >
                  <Trash2 className="h-3.5 w-3.5 stroke-[1.75]" />
                  <span>{t.sandbox.reset}</span>
                </button>
              </div>

              <span className="font-mono-num text-xs text-[var(--fg-muted)]">
                3×3 WCA · 0.01s
              </span>
            </div>
          </div>

          {/* Right 4 Columns: Live Session Telemetry */}
          <div className="xl:col-span-4 studio-card p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base sm:text-lg font-semibold tracking-tight text-[var(--fg)]">
                  {t.sandbox.sessionLog}
                </h3>
                <span
                  className={`rounded-lg px-2.5 py-1 font-mono-num text-[11px] font-medium ${
                    isBrutal
                      ? 'border-2 border-[#1D2520] bg-[#D9F369] text-[#1D2520]'
                      : 'border border-white/[0.08] bg-[#151C29] text-[#96A2B6]'
                  }`}
                >
                  {t.sandbox.readyLabel}
                </span>
              </div>

              {/* 2x2 Metrics Grid */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  { label: t.sandbox.solves, value: String(stats.count), bg: '#D9F369' },
                  { label: t.sandbox.best, value: stats.best, bg: '#A8E7CB' },
                  { label: t.sandbox.ao5, value: stats.ao5, bg: '#FFD269' },
                  { label: t.sandbox.mean, value: stats.mean, bg: '#D9CEFF' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className={`rounded-2xl p-4 ${
                      isBrutal
                        ? 'border-2 border-[#1D2520]'
                        : 'border border-white/[0.07] bg-[#121826]'
                    }`}
                    style={isBrutal ? { backgroundColor: stat.bg } : undefined}
                  >
                    <div
                      className={`text-xs ${
                        isBrutal ? 'text-[#1D2520]/80 font-medium' : 'text-[#647084]'
                      }`}
                    >
                      {stat.label}
                    </div>
                    <div className="mt-1 font-mono-num text-2xl lg:text-3xl font-medium text-[var(--fg)]">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Solves Log */}
            <div
              className={`flex-1 rounded-2xl p-4 min-h-[160px] flex flex-col ${
                isBrutal
                  ? 'border-2 border-[#1D2520] bg-[#F6F0DD]'
                  : 'border border-white/[0.07] bg-[#070A10]'
              }`}
            >
              {solves.length === 0 ? (
                <div className="m-auto text-center text-xs sm:text-sm text-[var(--fg-muted)] max-w-[220px] leading-relaxed">
                  {t.sandbox.emptyLogHint}
                </div>
              ) : (
                <ul className="space-y-2 max-h-[210px] overflow-y-auto pr-1">
                  {solves.map((solve, idx) => {
                    const eff = effectiveMs(solve);
                    const isBest =
                      stats.minVal !== null && Number.isFinite(eff) && eff === stats.minVal && solves.length > 1;
                    const isWorst =
                      stats.maxVal !== null && Number.isFinite(eff) && eff === stats.maxVal && solves.length > 2;

                    return (
                      <li
                        key={solve.id}
                        className={`flex items-center justify-between rounded-xl px-3 py-2 font-mono-num text-sm ${
                          isBrutal
                            ? 'border border-[#1D2520]/20 bg-[#FFFBEE]'
                            : 'bg-[#111622]'
                        }`}
                      >
                        <span className="text-xs text-[var(--fg-muted)]">#{solves.length - idx}</span>
                        <span
                          className={`font-medium ${
                            solve.penalty === 'DNF' || isWorst
                              ? isBrutal
                                ? 'text-[#DC2626]'
                                : 'text-[#E5484D]'
                              : isBest
                              ? isBrutal
                                ? 'text-[#16A34A]'
                                : 'text-[#4CC38A]'
                              : 'text-[var(--fg)]'
                          }`}
                        >
                          {formatEntry(solve)}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
