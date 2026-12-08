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
      className={
        isBrutal
          ? 'border-t-2 border-[#1D2520] bg-[#FFFBEE]'
          : 'border-t border-white/[0.08] bg-[#040609]'
      }
    >
      <div className="mx-auto flex max-w-[1520px] flex-col sm:flex-row items-start sm:items-center justify-between gap-5 px-5 py-8 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <img
            src="/media/logo.png"
            alt={`${LINKS.appNameShort} logo`}
            className={`h-8 w-8 rounded-lg object-cover ${
              isBrutal ? 'border-2 border-[#1D2520]' : 'ring-1 ring-white/10'
            }`}
          />
          <div>
            <div className="text-sm font-medium text-[var(--fg)]">{t.footer.tagline}</div>
            <div className="text-xs text-[var(--fg-muted)] mt-0.5">
              © {new Date().getFullYear()} {LINKS.appNameShort} · {t.footer.builtNote}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleMode}
            className={`h-9 rounded-xl px-3.5 text-xs font-medium cursor-pointer transition-colors ${
              isBrutal
                ? 'border-2 border-[#1D2520] bg-[#D9F369] text-[#1D2520] shadow-[2px_2px_0px_#1D2520]'
                : 'border border-white/[0.12] bg-[#0D111A] text-[#EEF2F8] hover:bg-[#151C29]'
            }`}
          >
            {isBrutal ? t.footer.switchToClassic : t.footer.switchToRetro}
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            className={`h-9 rounded-xl px-3.5 text-xs font-mono-num font-medium cursor-pointer transition-colors ${
              isBrutal
                ? 'border-2 border-[#1D2520] bg-[#FFD269] text-[#1D2520] shadow-[2px_2px_0px_#1D2520]'
                : 'border border-white/[0.12] bg-[#0D111A] text-[#96A2B6] hover:text-[#EEF2F8]'
            }`}
          >
            {lang.toUpperCase()}
          </button>
        </div>
      </div>
    </footer>
  );
}
