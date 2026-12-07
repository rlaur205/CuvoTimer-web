import { useState } from 'react';
import { ArrowUpRight, Check, Smartphone, Bell } from 'lucide-react';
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
    <section id="download" className="py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span
            className={`inline-block text-xs font-mono-num font-bold uppercase tracking-widest ${
              isBrutal
                ? 'rounded-sm border-[2.5px] border-[#1D2520] bg-[#D9F369] px-3 py-1 text-[#1D2520] shadow-[4px_4px_0px_#1D2520]'
                : 'text-[#4A8BFF]'
            }`}
          >
            {t.download.eyebrow}
          </span>
          <h2 className={`mt-4 text-3xl sm:text-5xl font-bold tracking-tight ${isBrutal ? 'uppercase' : ''}`}>
            {t.download.title}
          </h2>
          <p className={`mt-3 text-base sm:text-lg ${isBrutal ? 'text-[#53574F]' : 'text-[#9AA4B2]'}`}>
            {t.download.subtitle}
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* iOS Card */}
          <div className="glass-surface overflow-hidden flex flex-col justify-between">
            {isBrutal && (
              <div className="flex items-center justify-between border-b-[3px] border-[#1D2520] bg-[#D9F369] px-6 py-2.5">
                <span className="font-mono-num text-xs font-extrabold uppercase tracking-wider text-[#1D2520]">
                  {t.download.ios.brutalBanner}
                </span>
                <Smartphone className="h-4 w-4 text-[#1D2520]" />
              </div>
            )}

            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                {!isBrutal && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-block px-3 py-1 text-[11px] font-mono-num font-bold uppercase tracking-wider rounded-full border border-[#4A8BFF]/40 bg-[#4A8BFF]/15 text-[#9EC0FF]">
                      {t.download.ios.badge}
                    </span>
                    <Smartphone className="h-5 w-5 opacity-70" />
                  </div>
                )}

                <h3 className={`text-2xl sm:text-3xl font-bold tracking-tight ${isBrutal ? 'uppercase' : 'mt-4'}`}>
                  {t.download.ios.title}
                </h3>
                <p
                  className={`mt-2 text-sm sm:text-base leading-relaxed ${
                    isBrutal ? 'text-[#53574F]' : 'text-[#9AA4B2]'
                  }`}
                >
                  {t.download.ios.desc}
                </p>

                <ul className="mt-5 space-y-2">
                  {t.download.ios.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2.5 text-sm font-medium">
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center ${
                          isBrutal
                            ? 'rounded-sm border-2 border-[#1D2520] bg-[#A8E7CB] text-[#1D2520]'
                            : 'rounded-full bg-[#4A8BFF]/20 text-[#4A8BFF]'
                        }`}
                      >
                        <Check className="h-3 w-3 stroke-[2.5]" />
                      </span>
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                {LINKS.iosAppStoreUrl ? (
                  <a
                    href={LINKS.iosAppStoreUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`brutal-btn inline-flex items-center gap-2 px-6 py-3 text-sm font-bold ${
                      isBrutal
                        ? 'bg-[#D9F369] text-[#1D2520] uppercase font-mono-num'
                        : 'bg-white text-[#070A0F] hover:bg-[#E8EEF8]'
                    }`}
                  >
                    <span>{t.download.ios.primaryBtn}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIosNotice((v) => !v)}
                    className={`brutal-btn inline-flex items-center gap-2 px-6 py-3 text-sm font-bold cursor-pointer ${
                      isBrutal
                        ? 'bg-[#D9F369] text-[#1D2520] uppercase font-mono-num'
                        : 'bg-white text-[#070A0F] hover:bg-[#E8EEF8]'
                    }`}
                  >
                    <span>{t.download.ios.primaryBtn}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                )}

                {iosNotice && !LINKS.iosAppStoreUrl && (
                  <p
                    className={`mt-3 text-xs font-mono-num font-semibold ${
                      isBrutal ? 'text-[#1D2520]' : 'text-[#9EC0FF]'
                    }`}
                  >
                    {t.download.ios.comingSoonNote}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Android Card */}
          <div className="glass-surface overflow-hidden flex flex-col justify-between">
            {isBrutal && (
              <div className="brutal-stripes border-b-[3px] border-[#1D2520] px-6 py-2 flex items-center justify-between">
                <span className="border-2 border-[#1D2520] bg-[#FFD269] px-2.5 py-0.5 font-mono-num text-[11px] font-extrabold uppercase tracking-wider text-[#1D2520]">
                  {t.download.android.badge}
                </span>
                <Bell className="h-4 w-4 bg-[#FFD269] p-0.5 border border-[#1D2520] text-[#1D2520]" />
              </div>
            )}

            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                {!isBrutal && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-block px-3 py-1 text-[11px] font-mono-num font-bold uppercase tracking-wider rounded-full border border-white/14 bg-white/6 text-[#E2E8F0]">
                      {t.download.android.badge}
                    </span>
                    <Bell className="h-5 w-5 opacity-70" />
                  </div>
                )}

                <h3 className={`text-2xl sm:text-3xl font-bold tracking-tight ${isBrutal ? 'uppercase' : 'mt-4'}`}>
                  {t.download.android.title}
                </h3>
                <p
                  className={`mt-2 text-sm sm:text-base leading-relaxed ${
                    isBrutal ? 'text-[#53574F]' : 'text-[#9AA4B2]'
                  }`}
                >
                  {t.download.android.desc}
                </p>
              </div>

              <div className="mt-6">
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
                    className={`flex-1 px-4 py-3 text-sm outline-none ${
                      isBrutal
                        ? 'rounded-sm border-[2.5px] border-[#1D2520] bg-[#F6F0DD] text-[#1D2520] placeholder:text-[#53574F] font-mono-num'
                        : 'rounded-full border border-white/14 bg-black/35 text-white placeholder:text-[#6B7685] focus:border-[#4A8BFF]'
                    }`}
                  />
                  <button
                    type="submit"
                    className={`brutal-btn px-6 py-3 text-sm font-bold whitespace-nowrap cursor-pointer ${
                      isBrutal
                        ? 'bg-[#D9CEFF] text-[#1D2520] uppercase font-mono-num'
                        : 'bg-[#4A8BFF] text-white hover:bg-[#3A7BF0]'
                    }`}
                  >
                    {t.download.android.submitBtn}
                  </button>
                </form>

                {status === 'saved' && (
                  <p
                    className={`mt-3 text-xs font-mono-num font-semibold ${
                      isBrutal ? 'text-[#127A4B]' : 'text-[#34D399]'
                    }`}
                  >
                    {t.download.android.successMsg}
                  </p>
                )}
                {status === 'error' && (
                  <p
                    className={`mt-3 text-xs font-mono-num font-semibold ${
                      isBrutal ? 'text-[#D6321E]' : 'text-[#FF6B6B]'
                    }`}
                  >
                    {t.download.android.errorMsg}
                  </p>
                )}

                <p className={`mt-3 text-xs ${isBrutal ? 'text-[#53574F]' : 'text-[#7F8A99]'}`}>
                  {t.download.android.note}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
