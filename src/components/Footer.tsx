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
          : 'border-t border-[rgba(238,242,248,0.08)] bg-[#070A0F]'
      }
    >
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-start sm:items-center justify-between gap-5 px-4 py-8 sm:px-8">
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
            className={`cuvo-btn h-9 px-3.5 text-xs font-medium cursor-pointer ${
              isBrutal
                ? 'bg-[#D9F369] text-[#1D2520]'
                : 'border border-[rgba(238,242,248,0.12)] bg-[#111620] text-[#EEF2F8] hover:bg-[#181F2D]'
            }`}
          >
            {isBrutal ? t.footer.switchToClassic : t.footer.switchToRetro}
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            className={`cuvo-btn h-9 px-3.5 text-xs font-mono-num font-medium cursor-pointer ${
              isBrutal
                ? 'bg-[#FFD269] text-[#1D2520]'
                : 'border border-[rgba(238,242,248,0.12)] bg-[#111620] text-[#9BA6B8] hover:text-[#EEF2F8]'
            }`}
          >
            {lang.toUpperCase()}
          </button>
        </div>
      </div>
    </footer>
  );
}
