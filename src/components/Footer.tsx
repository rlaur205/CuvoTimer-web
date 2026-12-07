import { Globe, Zap } from 'lucide-react';
import { DesignMode, Lang, Translations } from '../i18n/translations';
import { LINKS } from '../config/links';

interface FooterProps {
  mode: DesignMode;
  onToggleMode: () => void;
  lang: Lang;
  onToggleLang: () => void;
  t: Translations;
}

export function Footer({ mode, onToggleMode, lang, onToggleLang, t }: FooterProps) {
  const isBrutal = mode === 'brutal';

  return (
    <footer
      className={`border-t ${
        isBrutal ? 'border-t-[3px] border-[#1D2520] bg-[#FFFBEE]' : 'border-white/10 bg-[#05070B]'
      }`}
    >
      {/* Monumental Brutalist Banner */}
      {isBrutal && (
        <div className="border-b-[3px] border-[#1D2520] bg-[#1D2520] py-3 px-4 sm:px-8 overflow-hidden">
          <div className="mx-auto max-w-7xl flex items-baseline justify-between gap-4">
            <span
              className="font-bold uppercase tracking-[-0.05em] text-[#D9F369] leading-none"
              style={{ fontSize: 'clamp(2rem, 6vw, 4.2rem)' }}
            >
              CUVOTIMER
            </span>
            <span className="hidden sm:inline font-mono-num text-xs font-bold uppercase tracking-widest text-[#F6F0DD]">
              // RADICAL RETRO EDITION
            </span>
          </div>
        </div>
      )}

      <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-start sm:items-center justify-between gap-5 px-4 py-7 sm:px-8 sm:py-8">
        <div className="flex items-center gap-3">
          <img
            src="/media/logo.png"
            alt={`${LINKS.appNameShort} logo`}
            className={`h-9 w-9 ${
              isBrutal ? 'rounded-sm border-2 border-[#1D2520]' : 'rounded-xl ring-1 ring-white/15'
            }`}
          />
          <div>
            <div className="text-sm font-bold">{t.footer.tagline}</div>
            <div className={`text-xs ${isBrutal ? 'text-[#53574F] font-mono-num' : 'text-[#7F8A99]'}`}>
              © {new Date().getFullYear()} {LINKS.appNameShort} · {t.footer.builtNote}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleMode}
            className={`brutal-btn inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono-num font-bold cursor-pointer ${
              isBrutal
                ? 'bg-[#D9F369] text-[#1D2520]'
                : 'border border-[#D9F369]/40 bg-[#D9F369]/10 text-[#D9F369]'
            }`}
          >
            <Zap className="h-3.5 w-3.5" />
            <span>{t.footer.switchMode}</span>
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            className={`brutal-btn inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono-num font-bold cursor-pointer ${
              isBrutal
                ? 'bg-[#FFD269] text-[#1D2520]'
                : 'border border-white/12 bg-white/5 text-[#C7D2E2] hover:text-white'
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{lang.toUpperCase()}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
