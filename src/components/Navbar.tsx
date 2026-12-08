import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight, Globe } from 'lucide-react';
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
   * RETRO / BRUTAL MODE: Colorful Neo-Brutalist Bar
   * ======================================================= */
  if (isBrutal) {
    return (
      <header className="fixed inset-x-0 top-0 z-50 px-4 sm:px-8 lg:px-12 pt-3.5 pointer-events-none text-[#1D2520]">
        <div className="pointer-events-auto mx-auto flex h-14 sm:h-15 max-w-[1520px] items-center justify-between gap-2 rounded-[6px] border-[3px] border-[#1D2520] bg-[#FFFBEE] px-2.5 sm:px-3.5 shadow-[6px_6px_0px_#1D2520]">
          {/* Brand Stamp */}
          <a
            href="#"
            className="flex items-center gap-2 rounded-[4px] border-2 border-[#1D2520] bg-[#1D2520] px-2.5 py-1 text-[#D9F369] shrink-0 whitespace-nowrap"
          >
            <img
              src="/media/logo.png"
              alt={`${LINKS.appNameShort} logo`}
              className="h-6 w-6 rounded-[3px] border border-[#D9F369]/60 object-cover"
            />
            <span className="text-sm sm:text-base font-extrabold uppercase tracking-tight">
              {LINKS.appNameShort}®
            </span>
          </a>

          {/* Nav Links with per-item pastel hover */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 rounded-[4px] px-3 py-1.5 font-mono-num text-xs font-extrabold uppercase tracking-wider whitespace-nowrap transition-colors ${item.hoverBg}`}
              >
                <span className="opacity-45">{item.num}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            <div role="group" aria-label={t.nav.brutalTooltip} className="flex items-center gap-1">
              <button
                type="button"
                onClick={onToggleMode}
                title={t.nav.brutalTooltip}
                className="rounded-[4px] px-2 py-1 font-mono-num text-[11px] font-bold uppercase text-[#53574F] hover:bg-[#E8E2CE] hover:text-[#1D2520] transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.nav.classicLabel}
              </button>
              <button
                type="button"
                aria-pressed="true"
                className="inline-flex items-center gap-1.5 rounded-[4px] border-2 border-[#1D2520] bg-[#FF907F] px-2.5 py-1 font-mono-num text-[11px] font-extrabold uppercase text-[#1D2520] whitespace-nowrap"
              >
                <span className="h-2 w-2 bg-[#1D2520]" />
                <span>{t.nav.brutalLabel}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleLang}
              aria-label={lang === 'en' ? 'Switch language to Spanish' : 'Cambiar idioma a inglés'}
              className="inline-flex items-center gap-1 rounded-[4px] border-2 border-[#1D2520] bg-[#FFD269] hover:bg-[#F7A56D] px-2.5 py-1 font-mono-num text-[11px] font-extrabold uppercase cursor-pointer transition-colors whitespace-nowrap"
            >
              <Globe className="h-3 w-3 hidden sm:block" />
              <span>{lang.toUpperCase()}</span>
            </button>

            <a
              href="#download"
              className="hidden sm:inline-flex items-center gap-1 rounded-[4px] border-2 border-[#1D2520] bg-[#D9F369] hover:bg-[#1D2520] hover:text-[#D9F369] px-3.5 py-1.5 font-mono-num text-xs font-extrabold uppercase whitespace-nowrap transition-colors"
            >
              <span>{t.nav.getIos}</span>
              <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.25]" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={menuOpen}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-[4px] border-2 border-[#1D2520] bg-[#F6F0DD] hover:bg-[#D9F369] cursor-pointer"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Brutal Mobile Drawer */}
        {menuOpen && (
          <div className="pointer-events-auto lg:hidden mx-auto mt-2 max-w-[1520px] rounded-[6px] border-[3px] border-[#1D2520] bg-[#FFFBEE] shadow-[6px_6px_0px_#1D2520] overflow-hidden">
            <nav className="flex flex-col divide-y-2 divide-[#1D2520]">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-[44px] items-center justify-between px-4 py-3 font-mono-num text-sm font-extrabold uppercase ${item.hoverBg}`}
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
                className="flex min-h-[44px] items-center justify-between px-4 py-3 bg-[#D9F369] font-mono-num text-sm font-extrabold uppercase"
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
   * CLASSIC MODE: Sleek Frosted Obsidian Bar
   * ======================================================= */
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 sm:px-8 lg:px-12 pt-3.5 pointer-events-none">
      <div className="pointer-events-auto mx-auto flex h-14 sm:h-15 max-w-[1520px] items-center justify-between gap-4 rounded-2xl border border-white/[0.1] bg-[#0A0E17]/82 backdrop-blur-xl px-3.5 sm:px-5 text-[#EEF2F8] shadow-[0_12px_40px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]">
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#"
            className="flex items-center gap-2.5 whitespace-nowrap rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4A8BFF]"
          >
            <img
              src="/media/logo.png"
              alt={`${LINKS.appNameShort} logo`}
              className="h-7 w-7 rounded-lg object-cover ring-1 ring-white/15"
            />
            <span className="text-base font-semibold tracking-tight">{LINKS.appNameShort}</span>
          </a>
          <span className="hidden xl:inline-block rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 font-mono-num text-[11px] font-medium text-[#96A2B6]">
            iOS 17.4+
          </span>
        </div>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-2 rounded-xl text-sm font-medium text-[#96A2B6] hover:text-[#EEF2F8] hover:bg-white/[0.06] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label={t.nav.brutalTooltip}
            className="inline-flex h-9 items-center rounded-[10px] border border-white/[0.12] bg-[#121826] p-0.5"
          >
            <button
              type="button"
              aria-pressed="true"
              className="h-full rounded-[8px] bg-[#1D2638] px-2.5 text-xs font-medium text-[#EEF2F8] cursor-default whitespace-nowrap"
            >
              {t.nav.classicLabel}
            </button>
            <button
              type="button"
              onClick={onToggleMode}
              title={t.nav.brutalTooltip}
              className="h-full rounded-[8px] px-2.5 text-xs font-medium text-[#96A2B6] hover:text-[#D9F369] transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.nav.brutalLabel}
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'en' ? 'Switch language to Spanish' : 'Cambiar idioma a inglés'}
            className="inline-flex h-9 items-center gap-1 rounded-[10px] px-2.5 text-xs font-mono-num font-medium text-[#96A2B6] hover:text-[#EEF2F8] hover:bg-white/[0.06] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className={lang === 'en' ? 'font-semibold text-[#EEF2F8]' : 'opacity-50'}>EN</span>
            <span className="opacity-30">/</span>
            <span className={lang === 'es' ? 'font-semibold text-[#EEF2F8]' : 'opacity-50'}>ES</span>
          </button>

          <a href="#download" className="btn-chrome hidden sm:inline-flex h-9 px-4 text-xs sm:text-sm font-medium whitespace-nowrap">
            <span>{t.nav.getIos}</span>
            <ArrowUpRight className="h-3.5 w-3.5 stroke-[2]" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.12] bg-[#121826] text-[#EEF2F8] cursor-pointer"
          >
            {menuOpen ? <X className="h-4 w-4 stroke-[1.75]" /> : <Menu className="h-4 w-4 stroke-[1.75]" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="pointer-events-auto lg:hidden mx-auto mt-2 max-w-[1520px] rounded-2xl border border-white/[0.1] bg-[#0D121D]/95 backdrop-blur-xl p-3 shadow-2xl">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm font-medium text-[#EEF2F8] hover:bg-white/[0.06]"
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
