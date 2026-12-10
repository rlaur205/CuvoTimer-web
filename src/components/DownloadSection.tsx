import { useState } from 'react';
import { ArrowUpRight, Bell, Check, Smartphone } from 'lucide-react';
import { DesignMode, Translations } from '../i18n/translations';
import { LINKS } from '../config/links';

interface DownloadSectionProps {
  mode: DesignMode;
  t: Translations;
}

export function DownloadSection({ mode, t }: DownloadSectionProps) {
  const isBrutal = mode === 'brutal';
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'saved' | 'error'>('idle');
  const [iosNotice, setIosNotice] = useState(false);

  const handleWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }
    try {
      const existing = JSON.parse(localStorage.getItem('cuvo_android_waitlist') || '[]') as string[];
      if (!existing.includes(trimmed)) {
        existing.push(trimmed);
        localStorage.setItem('cuvo_android_waitlist', JSON.stringify(existing));
      }
    } catch {
      // Ignore storage errors in private browsing
    }
    setStatus('saved');
    setEmail('');
  };

  return (
    <section id="download" className="relative overflow-hidden py-20 sm:py-28">
      {/* Subtle Top Cobalt Spotlight in Classic */}
      {!isBrutal && (
        <div
          aria-hidden="true"
          className="download-spotlight pointer-events-none absolute inset-x-0 top-0 h-96"
          style={{
            background:
              'radial-gradient(ellipse 55% 60% at 50% 0%, rgba(74, 139, 255, 0.14), transparent 72%)',
          }}
        />
      )}

      {/* Subtle Giant Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-12 flex justify-center overflow-hidden select-none"
      >
        <span
          className={`font-bold uppercase tracking-[-0.06em] leading-none ${
            isBrutal ? 'text-[#1D2520]/[0.05]' : 'text-white/[0.025]'
          }`}
          style={{ fontSize: 'clamp(6rem, 18vw, 18rem)' }}
        >
          CUVO
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-[1520px] px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto">
          {isBrutal ? (
            <span className="inline-block rounded-xl border-[2.5px] border-[#1D2520] bg-[#D9F369] px-3.5 py-1 font-mono-num text-xs font-extrabold uppercase tracking-wider text-[#1D2520] shadow-[4px_4px_0px_#1D2520]">
              04 // {t.download.eyebrow}
            </span>
          ) : (
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--fg-secondary)]">
              <span className="eyebrow-dot h-1.5 w-1.5 rounded-[2px] bg-[#4A8BFF]" />
              <span>{t.download.eyebrow}</span>
            </div>
          )}

          <h2
            className={`mt-3 tracking-[-0.03em] leading-[1.02] text-[var(--fg)] ${
              isBrutal ? 'font-extrabold uppercase' : 'font-semibold'
            }`}
            style={{ fontSize: 'clamp(2.25rem, 4.5vw, 4.25rem)' }}
          >
            {t.download.titlePrefix}{' '}
            {isBrutal ? (
              <span className="inline-block rounded-2xl border-[2.5px] border-[#1D2520] bg-[#FFD269] px-3 py-0.5 text-[#1D2520] shadow-[4px_4px_0px_#1D2520]">
                {t.download.titleAccent}
              </span>
            ) : (
              <em className="font-serif-italic text-[#6CA3FF]">{t.download.titleAccent}</em>
            )}
          </h2>
          <p
            className={`mt-4 leading-relaxed ${
              isBrutal
                ? 'inline-block rounded-2xl border-[2.5px] border-[#1D2520] bg-[#FFFBEE] px-5 py-2.5 font-mono-num text-sm font-bold text-[#1D2520] shadow-[4px_4px_0px_#1D2520]'
                : 'text-base sm:text-lg text-[var(--fg-secondary)]'
            }`}
          >
            {t.download.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* iOS Card */}
          <div className="studio-card overflow-hidden flex flex-col justify-between">
            {isBrutal && (
              <div className="flex items-center justify-between border-b-[3px] border-[#1D2520] bg-[#D9F369] px-6 py-2.5">
                <span className="font-mono-num text-xs font-extrabold uppercase tracking-wider text-[#1D2520]">
                  {t.download.ios.brutalBanner}
                </span>
                <Smartphone className="h-4 w-4 text-[#1D2520]" />
              </div>
            )}

            <div className="p-6 sm:p-8 lg:p-10 flex-1 flex flex-col justify-between gap-8">
              <div>
                {!isBrutal && (
                  <span className="download-badge inline-block rounded-md border border-[rgba(74,139,255,0.3)] bg-[rgba(74,139,255,0.12)] px-2.5 py-1 text-xs font-medium text-[#8AB4FF]">
                    {t.download.ios.badge}
                  </span>
                )}

                <h3
                  className={`text-2xl sm:text-3xl tracking-tight text-[var(--fg)] ${
                    isBrutal ? 'font-extrabold uppercase' : 'mt-4 font-semibold'
                  }`}
                >
                  {t.download.ios.title}
                </h3>
                <p
                  className={`mt-2.5 text-sm sm:text-base leading-relaxed ${
                    isBrutal
                      ? 'rounded-xl border-2 border-[#1D2520] bg-[#F6F0DD] px-4 py-3 font-medium text-[#1D2520]'
                      : 'text-[var(--fg-secondary)]'
                  }`}
                >
                  {t.download.ios.desc}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {t.download.ios.specs.map((spec) => (
                    <li
                      key={spec}
                      className={`flex items-center gap-2.5 text-sm font-medium text-[var(--fg)] ${
                        isBrutal
                          ? 'rounded-xl border-2 border-[#1D2520] bg-[#FFFBEE] px-3 py-2 shadow-[2px_2px_0px_#1D2520]'
                          : ''
                      }`}
                    >
                      {isBrutal ? (
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-[#1D2520] bg-[#A8E7CB] text-[#1D2520]">
                          <Check className="h-3 w-3 stroke-[2.5]" />
                        </span>
                      ) : (
                        <Check className="download-check h-4 w-4 shrink-0 stroke-[1.75] text-[#4A8BFF]" />
                      )}
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                {LINKS.iosAppStoreUrl ? (
                  <a
                    href={LINKS.iosAppStoreUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-chrome h-12 px-6 text-sm"
                  >
                    <span>{t.download.ios.primaryBtn}</span>
                    <ArrowUpRight className="h-4 w-4 stroke-[2]" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIosNotice((v) => !v)}
                    className="btn-chrome h-12 px-6 text-sm cursor-pointer"
                  >
                    <span>{t.download.ios.primaryBtn}</span>
                    <ArrowUpRight className="h-4 w-4 stroke-[2]" />
                  </button>
                )}

                {iosNotice && !LINKS.iosAppStoreUrl && (
                  <p
                    className={`mt-3 text-xs font-mono-num font-bold ${
                      isBrutal ? 'text-[#1D2520]' : 'text-[#8AB4FF]'
                    }`}
                  >
                    {t.download.ios.comingSoonNote}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Android Card */}
          <div className="studio-card overflow-hidden flex flex-col justify-between">
            {isBrutal && (
              <div className="brutal-stripes border-b-[3px] border-[#1D2520] px-6 py-2 flex items-center justify-between">
                <span className="rounded-xl border-2 border-[#1D2520] bg-[#FFD269] px-3 py-0.5 font-mono-num text-[11px] font-extrabold uppercase tracking-wider text-[#1D2520]">
                  {t.download.android.badge}
                </span>
                <Bell className="h-5 w-5 rounded-lg bg-[#FFD269] p-0.5 border-2 border-[#1D2520] text-[#1D2520]" />
              </div>
            )}

            <div className="p-6 sm:p-8 lg:p-10 flex-1 flex flex-col justify-between gap-8">
              <div>
                {!isBrutal && (
                  <span className="download-badge inline-block rounded-md border border-white/[0.1] bg-[#151C29] px-2.5 py-1 text-xs font-medium text-[#96A2B6]">
                    {t.download.android.badge}
                  </span>
                )}

                <h3
                  className={`text-2xl sm:text-3xl tracking-tight text-[var(--fg)] ${
                    isBrutal ? 'font-extrabold uppercase' : 'mt-4 font-semibold'
                  }`}
                >
                  {t.download.android.title}
                </h3>
                <p
                  className={`mt-2.5 text-sm sm:text-base leading-relaxed ${
                    isBrutal
                      ? 'rounded-xl border-2 border-[#1D2520] bg-[#F6F0DD] px-4 py-3 font-medium text-[#1D2520]'
                      : 'text-[var(--fg-secondary)]'
                  }`}
                >
                  {t.download.android.desc}
                </p>
              </div>

              <div>
                <form onSubmit={handleWaitlist} className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    placeholder={t.download.android.placeholder}
                    aria-label={t.download.android.placeholder}
                    className={`download-input h-12 flex-1 px-4 text-sm outline-none transition-colors ${
                      isBrutal
                        ? 'rounded-xl border-[2.5px] border-[#1D2520] bg-[#F6F0DD] text-[#1D2520] placeholder:text-[#53574F] font-mono-num focus-visible:ring-2 focus-visible:ring-[#1D2520]'
                        : 'rounded-xl border border-white/[0.12] bg-[#070A10] text-[#EEF2F8] placeholder:text-[#647084] focus:border-[#4A8BFF]'
                    }`}
                  />
                  <button
                    type="submit"
                    className={`download-submit h-12 px-6 text-sm whitespace-nowrap cursor-pointer transition-colors ${
                      isBrutal
                        ? 'btn-glass'
                        : 'rounded-xl bg-[#4A8BFF] font-medium text-white hover:bg-[#3A7BF0]'
                    }`}
                  >
                    {t.download.android.submitBtn}
                  </button>
                </form>

                {status === 'saved' && (
                  <p
                    data-status="saved"
                    className={`download-status mt-3 text-xs font-mono-num font-bold ${
                      isBrutal ? 'text-[#127A4B]' : 'text-[#4CC38A]'
                    }`}
                  >
                    {t.download.android.successMsg}
                  </p>
                )}
                {status === 'error' && (
                  <p
                    data-status="error"
                    className={`download-status mt-3 text-xs font-mono-num font-bold ${
                      isBrutal ? 'text-[#D6321E]' : 'text-[#E5484D]'
                    }`}
                  >
                    {t.download.android.errorMsg}
                  </p>
                )}

                <p className="mt-3 text-xs text-[var(--fg-muted)]">{t.download.android.note}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
