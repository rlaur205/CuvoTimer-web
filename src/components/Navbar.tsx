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
    <header
      className={`sticky top-0 z-50 h-16 transition-colors duration-200 ${
        isBrutal
          ? 'border-b-2 border-[#1D2520] bg-[#F6F0DD]/95 text-[#1D2520]'
          : 'border-b border-[rgba(238,242,248,0.08)] bg-[#090C12]/90 backdrop-blur-md text-[#EEF2F8]'
      }`}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-8">
        {/* Brand */}
        <a
          href="#"
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4A8BFF]"
        >
          <img
            src="/media/logo.png"
            alt={`${LINKS.appNameShort} logo`}
            className={`h-7 w-7 rounded-lg object-cover ${
              isBrutal ? 'border-2 border-[#1D2520]' : 'ring-1 ring-white/10'
            }`}
          />
          <span className="text-base font-medium tracking-tight">{LINKS.appNameShort}</span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`px-3 py-2 rounded-lg text-sm font-normal transition-colors whitespace-nowrap ${
                isBrutal
                  ? 'text-[#4A524C] hover:text-[#1D2520] hover:bg-[#FFFBEE]'
                  : 'text-[#9BA6B8] hover:text-[#EEF2F8] hover:bg-white/[0.05]'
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
                ? 'rounded-xl border-2 border-[#1D2520] bg-[#FFFBEE]'
                : 'rounded-[10px] border border-[rgba(238,242,248,0.12)] bg-[#111620]'
            }`}
          >
            <button
              type="button"
              onClick={isBrutal ? onToggleMode : undefined}
              aria-pressed={!isBrutal}
              className={`h-full rounded-[8px] px-2.5 text-xs font-medium transition-colors whitespace-nowrap ${
                !isBrutal
                  ? 'bg-[#181F2D] text-[#EEF2F8] cursor-default'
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
                  : 'text-[#9BA6B8] hover:text-[#EEF2F8] cursor-pointer'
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
                ? 'text-[#4A524C] hover:text-[#1D2520] hover:bg-[#FFFBEE]'
                : 'text-[#9BA6B8] hover:text-[#EEF2F8] hover:bg-white/[0.05]'
            }`}
          >
            <span className={lang === 'en' ? 'font-medium text-[var(--fg)]' : 'opacity-50'}>EN</span>
            <span className="opacity-30">/</span>
            <span className={lang === 'es' ? 'font-medium text-[var(--fg)]' : 'opacity-50'}>ES</span>
          </button>

          {/* Primary CTA */}
          <a
            href="#download"
            className={`cuvo-btn hidden sm:inline-flex h-9 items-center gap-1.5 px-4 text-sm font-medium whitespace-nowrap ${
              isBrutal
                ? 'bg-[#D9F369] text-[#1D2520]'
                : 'bg-[#EEF2F8] text-[#090C12] hover:bg-white'
            }`}
          >
            <span>{t.nav.getIos}</span>
            <ArrowUpRight className="h-4 w-4 stroke-[1.5]" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            className={`lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors cursor-pointer ${
              isBrutal
                ? 'border-2 border-[#1D2520] bg-[#FFFBEE] text-[#1D2520]'
                : 'border border-[rgba(238,242,248,0.12)] bg-[#111620] text-[#EEF2F8]'
            }`}
          >
            {menuOpen ? <X className="h-4 w-4 stroke-[1.5]" /> : <Menu className="h-4 w-4 stroke-[1.5]" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div
          className={`lg:hidden border-b px-4 py-4 ${
            isBrutal
              ? 'border-b-2 border-[#1D2520] bg-[#FFFBEE]'
              : 'border-b border-[rgba(238,242,248,0.1)] bg-[#0E131C]'
          }`}
        >
          <nav className="mx-auto flex max-w-6xl flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-[44px] items-center justify-between rounded-xl px-3 text-sm font-medium transition-colors ${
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
              className={`cuvo-btn mt-2 flex min-h-[44px] items-center justify-center gap-2 px-4 text-sm font-medium ${
                isBrutal
                  ? 'bg-[#D9F369] text-[#1D2520]'
                  : 'bg-[#EEF2F8] text-[#090C12]'
              }`}
            >
              <span>{t.nav.getIos}</span>
              <ArrowUpRight className="h-4 w-4 stroke-[1.5]" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
