import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { DesignMode, Lang, Translations } from '../i18n/translations';
import { LINKS } from '../config/links';

interface NavbarProps {
  mode: DesignMode;
  onToggleMode: () => void;
  lang: Lang;
  onToggleLang: () => void;
  t: Translations;
}

export function Navbar({ mode, onToggleMode, lang, onToggleLang, t }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isBrutal = mode === 'brutal';

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const navItems = [
    { href: '#features', label: t.nav.features },
    { href: '#themes', label: t.nav.themes },
    { href: '#compete', label: t.nav.compete },
    { href: '#download', label: t.nav.download },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 sm:px-8 lg:px-12 pt-3.5 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto flex h-14 sm:h-15 max-w-[1520px] items-center justify-between gap-4 px-3.5 sm:px-5 transition-colors duration-200 ${
          isBrutal
            ? 'rounded-2xl border-2 border-[#1D2520] bg-[#FFFBEE] text-[#1D2520] shadow-[4px_4px_0px_#1D2520]'
            : 'rounded-2xl border border-white/[0.1] bg-[#0A0E17]/82 backdrop-blur-xl text-[#EEF2F8] shadow-[0_12px_40px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]'
        }`}
      >
        {/* Brand */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#"
            className="flex items-center gap-2.5 whitespace-nowrap rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4A8BFF]"
          >
            <img
              src="/media/logo.png"
              alt={`${LINKS.appNameShort} logo`}
              className={`h-7 w-7 rounded-lg object-cover ${
                isBrutal ? 'border-2 border-[#1D2520]' : 'ring-1 ring-white/15'
              }`}
            />
            <span className="text-base font-semibold tracking-tight">{LINKS.appNameShort}</span>
          </a>
          <span
            className={`hidden xl:inline-block rounded-md px-2 py-0.5 font-mono-num text-[11px] font-medium ${
              isBrutal
                ? 'border border-[#1D2520]/30 bg-[#F6F0DD] text-[#4A524C]'
                : 'border border-white/[0.08] bg-white/[0.04] text-[#96A2B6]'
            }`}
          >
            iOS 17.4+
          </span>
        </div>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                isBrutal
                  ? 'text-[#4A524C] hover:text-[#1D2520] hover:bg-[#F6F0DD]'
                  : 'text-[#96A2B6] hover:text-[#EEF2F8] hover:bg-white/[0.06]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Segmented Mode Switch */}
          <div
            role="group"
            aria-label={t.nav.brutalTooltip}
            className={`inline-flex h-9 items-center p-0.5 ${
              isBrutal
                ? 'rounded-xl border-2 border-[#1D2520] bg-[#F6F0DD]'
                : 'rounded-[10px] border border-white/[0.12] bg-[#121826]'
            }`}
          >
            <button
              type="button"
              onClick={isBrutal ? onToggleMode : undefined}
              aria-pressed={!isBrutal}
              className={`h-full rounded-[8px] px-2.5 text-xs font-medium transition-colors whitespace-nowrap ${
                !isBrutal
                  ? 'bg-[#1D2638] text-[#EEF2F8] cursor-default'
                  : 'text-[#4A524C] hover:text-[#1D2520] cursor-pointer'
              }`}
            >
              {t.nav.classicLabel}
            </button>
            <button
              type="button"
              onClick={!isBrutal ? onToggleMode : undefined}
              aria-pressed={isBrutal}
              title={t.nav.brutalTooltip}
              className={`h-full rounded-[8px] px-2.5 text-xs font-medium transition-colors whitespace-nowrap ${
                isBrutal
                  ? 'bg-[#D9F369] text-[#1D2520] border border-[#1D2520] cursor-default'
                  : 'text-[#96A2B6] hover:text-[#EEF2F8] cursor-pointer'
              }`}
            >
              {t.nav.brutalLabel}
            </button>
          </div>

          {/* EN / ES Switch */}
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'en' ? 'Switch language to Spanish' : 'Cambiar idioma a inglés'}
            className={`inline-flex h-9 items-center gap-1 rounded-[10px] px-2.5 text-xs font-mono-num font-medium transition-colors cursor-pointer whitespace-nowrap ${
              isBrutal
                ? 'text-[#4A524C] hover:text-[#1D2520] hover:bg-[#F6F0DD]'
                : 'text-[#96A2B6] hover:text-[#EEF2F8] hover:bg-white/[0.06]'
            }`}
          >
            <span className={lang === 'en' ? 'font-semibold text-[var(--fg)]' : 'opacity-50'}>EN</span>
            <span className="opacity-30">/</span>
            <span className={lang === 'es' ? 'font-semibold text-[var(--fg)]' : 'opacity-50'}>ES</span>
          </button>

          {/* Primary CTA */}
          <a
            href="#download"
            className="btn-chrome hidden sm:inline-flex h-9 px-4 text-xs sm:text-sm font-medium whitespace-nowrap"
          >
            <span>{t.nav.getIos}</span>
            <ArrowUpRight className="h-3.5 w-3.5 stroke-[2]" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            className={`lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors cursor-pointer ${
              isBrutal
                ? 'border-2 border-[#1D2520] bg-[#F6F0DD] text-[#1D2520]'
                : 'border border-white/[0.12] bg-[#121826] text-[#EEF2F8]'
            }`}
          >
            {menuOpen ? <X className="h-4 w-4 stroke-[1.75]" /> : <Menu className="h-4 w-4 stroke-[1.75]" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div
          className={`pointer-events-auto lg:hidden mx-auto mt-2 max-w-[1520px] rounded-2xl p-3 ${
            isBrutal
              ? 'border-2 border-[#1D2520] bg-[#FFFBEE] shadow-[4px_4px_0px_#1D2520]'
              : 'border border-white/[0.1] bg-[#0D121D]/95 backdrop-blur-xl shadow-2xl'
          }`}
        >
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm font-medium transition-colors ${
                  isBrutal
                    ? 'text-[#1D2520] hover:bg-[#F6F0DD]'
                    : 'text-[#EEF2F8] hover:bg-white/[0.06]'
                }`}
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-4 w-4 stroke-[1.5] opacity-60" />
              </a>
            ))}
            <a
              href="#download"
              onClick={() => setMenuOpen(false)}
              className="btn-chrome mt-2 flex min-h-[44px] w-full text-sm font-medium"
            >
              <span>{t.nav.getIos}</span>
              <ArrowUpRight className="h-4 w-4 stroke-[1.75]" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
