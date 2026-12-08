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

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('cuvo_lang');
      return saved === 'es' ? 'es' : 'en';
    } catch {
      return 'en';
    }
  });

  const [mode, setMode] = useState<DesignMode>(() => {
    try {
      const saved = localStorage.getItem('cuvo_mode');
      return saved === 'brutal' ? 'brutal' : 'classic';
    } catch {
      return 'classic';
    }
  });

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.metaTitle;
    try {
      localStorage.setItem('cuvo_lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang, t.metaTitle]);

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
    try {
      localStorage.setItem('cuvo_mode', mode);
    } catch {
      // Ignore storage errors
    }
  }, [mode]);

  const toggleMode = () => setMode((prev) => (prev === 'classic' ? 'brutal' : 'classic'));
  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'es' : 'en'));

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen">
        <div className="film-grain" aria-hidden="true" />
        <Navbar
          mode={mode}
          onToggleMode={toggleMode}
          lang={lang}
          onToggleLang={toggleLang}
          t={t}
        />
        <main>
          <Hero mode={mode} t={t} />
          <ManifestoSection mode={mode} t={t} />
          <InteractiveTimer mode={mode} t={t} />
          <ThemeShowcase mode={mode} onToggleMode={toggleMode} lang={lang} t={t} />
          <FeaturesBento mode={mode} t={t} />
          <CompeteSection mode={mode} t={t} />
          <DownloadSection mode={mode} t={t} />
        </main>
        <Footer
          mode={mode}
          onToggleMode={toggleMode}
          lang={lang}
          onToggleLang={toggleLang}
          t={t}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
