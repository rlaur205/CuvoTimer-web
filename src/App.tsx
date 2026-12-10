import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { DesignMode, Lang, TRANSLATIONS } from './i18n/translations';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ManifestoSection } from './components/ManifestoSection';
import { InteractiveTimer } from './components/InteractiveTimer';
import { ThemeShowcase } from './components/ThemeShowcase';
import { FeaturesBento } from './components/FeaturesBento';
import { CompeteSection } from './components/CompeteSection';
import { DownloadSection } from './components/DownloadSection';
import { Footer } from './components/Footer';
import './design-selector.css';
import { ModeScreensProvider } from './data/modeScreens';

function detectSystemLang(): Lang {
  if (typeof navigator === 'undefined') return 'en';
  const langs =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language];
  for (const raw of langs) {
    const code = (raw || '').toLowerCase();
    if (code.startsWith('es')) return 'es';
    if (code.startsWith('en')) return 'en';
  }
  return 'en';
}

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('cuvo_lang');
      if (saved === 'es' || saved === 'en') return saved;
    } catch {
      // Ignore storage errors
    }
    return detectSystemLang();
  });

  const [mode, setMode] = useState<DesignMode>(() => {
    try {
      const param = new URLSearchParams(window.location.search).get('mode');
      if (param === 'classic' || param === 'brutal' || param === 'horizonte' || param === 'plumon') {
        return param;
      }
      const saved = localStorage.getItem('cuvo_mode');
      return saved === 'classic' || saved === 'brutal' || saved === 'horizonte' || saved === 'plumon'
        ? saved : 'brutal';
    } catch {
      return 'brutal';
    }
  });

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.metaTitle;
  }, [lang, t.metaTitle]);

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
  }, [mode]);

  const selectMode = (next: DesignMode) => {
    setMode(next);
    try {
      localStorage.setItem('cuvo_mode', next);
    } catch {
      // The selected design still works for this session.
    }
  };
  const toggleMode = () => selectMode(mode === 'brutal' ? 'classic' : 'brutal');
  const toggleLang = () =>
    setLang((prev) => {
      const next: Lang = prev === 'en' ? 'es' : 'en';
      try {
        localStorage.setItem('cuvo_lang', next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen">
        <div className="film-grain" aria-hidden="true" />
        <Navbar
          mode={mode}
          onSelectMode={selectMode}
          lang={lang}
          onToggleLang={toggleLang}
          t={t}
        />
        <ModeScreensProvider mode={mode}>
        <main>
          <div className="site-hero"><Hero mode={mode} t={t} /></div>
          <div className="site-manifesto"><ManifestoSection mode={mode} t={t} /></div>
          <div className="site-timer"><InteractiveTimer mode={mode} t={t} /></div>
          <ThemeShowcase mode={mode} onToggleMode={toggleMode} lang={lang} t={t} />
          <div className="site-horizon-canvas">
            <div className="site-features"><FeaturesBento mode={mode} t={t} /></div>
            <div className="site-compete"><CompeteSection mode={mode} t={t} /></div>
            <div className="site-download"><DownloadSection mode={mode} t={t} /></div>
          </div>
        </main>
        </ModeScreensProvider>
        <Footer
          mode={mode}
          onSelectMode={selectMode}
          lang={lang}
          onToggleLang={toggleLang}
          t={t}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
