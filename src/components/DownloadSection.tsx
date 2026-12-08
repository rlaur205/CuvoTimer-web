import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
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
    <section id="download" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="text-center max-w-xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--fg-secondary)]">
            <span
              className={`h-1.5 w-1.5 rounded-[2px] ${
                isBrutal ? 'bg-[#1D2520]' : 'bg-[#4A8BFF]'
              }`}
            />
            <span>{t.download.eyebrow}</span>
          </div>
          <h2 className="mt-2.5 text-3xl sm:text-5xl font-medium tracking-tight text-[var(--fg)]">
            {t.download.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[var(--fg-secondary)]">
            {t.download.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* iOS Card */}
          <div className="cuvo-surface p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <span
                className={`inline-block px-2.5 py-1 text-xs font-medium ${
                  isBrutal
                    ? 'rounded-lg border-2 border-[#1D2520] bg-[#D9F369] text-[#1D2520]'
                    : 'rounded-md border border-[rgba(74,139,255,0.3)] bg-[rgba(74,139,255,0.12)] text-[#8AB4FF]'
                }`}
              >
                {t.download.ios.badge}
              </span>

              <h3 className="mt-4 text-2xl sm:text-3xl font-medium tracking-tight text-[var(--fg)]">
                {t.download.ios.title}
              </h3>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--fg-secondary)]">
                {t.download.ios.desc}
              </p>

              <ul className="mt-5 space-y-2.5">
                {t.download.ios.specs.map((spec) => (
                  <li key={spec} className="flex items-center gap-2.5 text-sm text-[var(--fg)]">
                    <Check
                      className={`h-4 w-4 shrink-0 stroke-[1.75] ${
                        isBrutal ? 'text-[#1D2520]' : 'text-[#4A8BFF]'
                      }`}
                    />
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
                  className={`cuvo-btn inline-flex h-11 items-center gap-2 px-6 text-sm font-medium ${
                    isBrutal
                      ? 'bg-[#D9F369] text-[#1D2520]'
                      : 'bg-[#EEF2F8] text-[#090C12] hover:bg-white'
                  }`}
                >
                  <span>{t.download.ios.primaryBtn}</span>
                  <ArrowUpRight className="h-4 w-4 stroke-[1.75]" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setIosNotice((v) => !v)}
                  className={`cuvo-btn inline-flex h-11 items-center gap-2 px-6 text-sm font-medium cursor-pointer ${
                    isBrutal
                      ? 'bg-[#D9F369] text-[#1D2520]'
                      : 'bg-[#EEF2F8] text-[#090C12] hover:bg-white'
                  }`}
                >
                  <span>{t.download.ios.primaryBtn}</span>
                  <ArrowUpRight className="h-4 w-4 stroke-[1.75]" />
                </button>
              )}

              {iosNotice && !LINKS.iosAppStoreUrl && (
                <p
                  className={`mt-3 text-xs font-mono-num ${
                    isBrutal ? 'text-[#1D2520]' : 'text-[#8AB4FF]'
                  }`}
                >
                  {t.download.ios.comingSoonNote}
                </p>
              )}
            </div>
          </div>

          {/* Android Card */}
          <div className="cuvo-surface p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <span
                className={`inline-block px-2.5 py-1 text-xs font-medium ${
                  isBrutal
                    ? 'rounded-lg border-2 border-[#1D2520] bg-[#D9CEFF] text-[#1D2520]'
                    : 'rounded-md border border-[rgba(238,242,248,0.1)] bg-[#181F2D] text-[#9BA6B8]'
                }`}
              >
                {t.download.android.badge}
              </span>

              <h3 className="mt-4 text-2xl sm:text-3xl font-medium tracking-tight text-[var(--fg)]">
                {t.download.android.title}
              </h3>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--fg-secondary)]">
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
                  className={`h-11 flex-1 px-4 text-sm outline-none transition-colors ${
                    isBrutal
                      ? 'rounded-xl border-2 border-[#1D2520] bg-[#F6F0DD] text-[#1D2520] placeholder:text-[#676F69] font-mono-num focus-visible:ring-2 focus-visible:ring-[#1D2520]'
                      : 'rounded-[10px] border border-[rgba(238,242,248,0.12)] bg-[#090C12] text-[#EEF2F8] placeholder:text-[#6E7A8E] focus:border-[#4A8BFF]'
                  }`}
                />
                <button
                  type="submit"
                  className={`cuvo-btn h-11 px-5 text-sm font-medium whitespace-nowrap cursor-pointer ${
                    isBrutal
                      ? 'bg-[#D9CEFF] text-[#1D2520]'
                      : 'bg-[#4A8BFF] text-white hover:bg-[#3A7BF0]'
                  }`}
                >
                  {t.download.android.submitBtn}
                </button>
              </form>

              {status === 'saved' && (
                <p
                  className={`mt-3 text-xs font-mono-num ${
                    isBrutal ? 'text-[#16A34A]' : 'text-[#4CC38A]'
                  }`}
                >
                  {t.download.android.successMsg}
                </p>
              )}
              {status === 'error' && (
                <p
                  className={`mt-3 text-xs font-mono-num ${
                    isBrutal ? 'text-[#DC2626]' : 'text-[#E5484D]'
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
    </section>
  );
}
