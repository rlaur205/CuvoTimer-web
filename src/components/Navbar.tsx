import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight, Globe, Zap } from 'lucide-react';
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
    { href: '#features', label: t.nav.features, num: '01', hoverBg: 'hover:bg-[#D9F369]' },
    { href: '#themes', label: t.nav.themes, num: '02', hoverBg: 'hover:bg-[#FFD269]' },
    { href: '#compete', label: t.nav.compete, num: '03', hoverBg: 'hover:bg-[#D9CEFF]' },
    { href: '#download', label: t.nav.download, num: '04', hoverBg: 'hover:bg-[#A8E7CB]' },
  ];

  /* =========================================================
   * BRUTAL MODE: Compact Floating Neo-Brutalist Bar
   * ======================================================= */
  if (isBrutal) {
    return (
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none text-[#1D2520]">
        <div className="pointer-events-auto mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-sm border-[2.5px] border-[#1D2520] bg-[#FFFBEE] px-2 py-1.5 shadow-[6px_6px_0px_#1D2520]">
          {/* Brand Stamp */}
          <a
            href="#"
            className="flex items-center gap-2 rounded-sm border-2 border-[#1D2520] bg-[#1D2520] px-3 py-1.5 text-[#D9F369] shrink-0 whitespace-nowrap"
          >
            <img
              src="/media/logo.png"
              alt={`${LINKS.appNameShort} logo`}
              className="h-6 w-6 rounded-sm border border-[#D9F369]/60 object-cover"
            />
            <span className="text-sm sm:text-base font-extrabold uppercase tracking-tight">
              {LINKS.appNameShort}®
            </span>
          </a>

          {/* Nav Links */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 rounded-sm px-2.5 py-1.5 font-mono-num text-xs font-extrabold uppercase tracking-wider whitespace-nowrap transition-colors ${item.hoverBg}`}
              >
                <span className="opacity-45">{item.num}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            <div role="group" aria-label={t.nav.brutalTooltip} className="flex items-center gap-0.5">
              <button
                type="button"
                onClick={onToggleMode}
                title={t.nav.brutalTooltip}
                className="rounded-sm px-2 py-1.5 font-mono-num text-[11px] font-bold uppercase text-[#53574F] hover:bg-[#E8E2CE] hover:text-[#1D2520] transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.nav.classicLabel}
              </button>
              <button
                type="button"
                aria-pressed="true"
                onClick={onToggleMode}
                className="inline-flex items-center gap-1 rounded-sm border-2 border-[#1D2520] bg-[#FF907F] px-2.5 py-1 font-mono-num text-[11px] font-extrabold uppercase text-[#1D2520] cursor-pointer whitespace-nowrap"
              >
                <span className="h-2 w-2 bg-[#1D2520]" />
                <span>{t.nav.brutalLabel}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleLang}
              aria-label={lang === 'en' ? 'Switch language to Spanish' : 'Cambiar idioma a inglés'}
              className="inline-flex items-center gap-1 rounded-sm border-2 border-[#1D2520] bg-[#FFD269] hover:bg-[#F7A56D] px-2.5 py-1 font-mono-num text-[11px] font-extrabold uppercase cursor-pointer transition-colors whitespace-nowrap"
            >
              <Globe className="h-3 w-3 hidden sm:block" />
              <span>{lang.toUpperCase()}</span>
            </button>

            <a
              href="#download"
              className="hidden sm:inline-flex items-center gap-1 rounded-sm border-2 border-[#1D2520] bg-[#D9F369] hover:bg-[#1D2520] hover:text-[#D9F369] px-3 py-1.5 font-mono-num text-xs font-extrabold uppercase whitespace-nowrap transition-colors"
            >
              <span>{t.nav.getIos}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={menuOpen}
              className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-sm border-2 border-[#1D2520] bg-[#F6F0DD] hover:bg-[#D9F369] cursor-pointer"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Brutal Floating Mobile Drawer */}
        {menuOpen && (
          <div className="pointer-events-auto lg:hidden mx-auto mt-2 max-w-5xl rounded-sm border-[2.5px] border-[#1D2520] bg-[#FFFBEE] shadow-[6px_6px_0px_#1D2520] overflow-hidden">
            <nav className="flex flex-col divide-y-[2px] divide-[#1D2520]">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 font-mono-num text-sm font-extrabold uppercase ${item.hoverBg}`}
                >
                  <span>
                    <span className="opacity-45 mr-2.5">{item.num}</span>
                    {item.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ))}
              <a
                href="#download"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between px-4 py-3 bg-[#D9F369] font-mono-num text-sm font-extrabold uppercase"
              >
                <span>{t.nav.getIos}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </div>
        )}
      </header>
    );
  }

  /* =========================================================
   * CLASSIC MODE: Clean Floating Matte Bar (No Liquid Glass)
   * ======================================================= */
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none text-[#F5F7FA]">
      <div className="pointer-events-auto mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border border-white/10 bg-[#0E131B] px-3 py-1.5 shadow-[0_14px_36px_rgba(0,0,0,0.48)]">
        {/* Brand */}
        <a
          href="#"
          className="flex items-center gap-2.5 pl-1 shrink-0 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4A8BFF] rounded-full"
        >
          <img
            src="/media/logo.png"
            alt={`${LINKS.appNameShort} logo`}
            className="h-7 w-7 rounded-full object-cover ring-1 ring-white/15"
          />
          <span className="text-[15px] font-semibold tracking-tight text-white">
            {LINKS.appNameShort}
          </span>
        </a>

        {/* Center Nav Links */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-1.5 rounded-full text-[13px] font-medium text-[#A4B0C0] hover:text-white hover:bg-white/[0.06] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Segmented Matte Mode Switch */}
          <div
            role="group"
            aria-label={t.nav.brutalTooltip}
            className="inline-flex items-center rounded-full border border-white/10 bg-[#161D28] p-0.5"
          >
            <button
              type="button"
              aria-pressed="true"
              className="rounded-full bg-[#242E3E] px-2.5 py-1 text-[11px] font-mono-num font-semibold text-white cursor-default whitespace-nowrap"
            >
              {t.nav.classicLabel}
            </button>
            <button
              type="button"
              onClick={onToggleMode}
              title={t.nav.brutalTooltip}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-mono-num font-semibold text-[#9AA4B2] hover:text-[#D9F369] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Zap className="h-3 w-3 text-[#D9F369]" />
              <span>{t.nav.brutalLabel}</span>
            </button>
          </div>

          {/* Inline EN / ES Switch */}
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'en' ? 'Switch language to Spanish' : 'Cambiar idioma a inglés'}
            className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-mono-num font-semibold text-[#9AA4B2] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className={lang === 'en' ? 'text-white' : 'opacity-50'}>EN</span>
            <span className="opacity-30">/</span>
            <span className={lang === 'es' ? 'text-white' : 'opacity-50'}>ES</span>
          </button>

          {/* Primary Solid Pill CTA */}
          <a
            href="#download"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-[13px] font-semibold text-[#070A0F] hover:bg-[#E7EEF8] transition-colors whitespace-nowrap"
          >
            <span>{t.nav.getIos}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          {/* Mobile Burger */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#161D28] text-white cursor-pointer"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Classic Floating Matte Mobile Drawer */}
      {menuOpen && (
        <div className="pointer-events-auto lg:hidden mx-auto mt-2 max-w-5xl rounded-2xl border border-white/10 bg-[#0E131B] p-3 shadow-2xl">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-[#D6DFEC] hover:bg-white/[0.06]"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-4 w-4 opacity-50" />
              </a>
            ))}
            <a
              href="#download"
              onClick={() => setMenuOpen(false)}
              className="mt-1.5 flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-[#070A0F]"
            >
              <span>{t.nav.getIos}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
