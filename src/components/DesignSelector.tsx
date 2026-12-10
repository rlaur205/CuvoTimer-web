import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { DesignMode, Lang } from '../i18n/translations';

const modes: { value: DesignMode; es: string; en: string }[] = [
  { value: 'classic', es: 'Clásico', en: 'Classic' },
  { value: 'brutal', es: 'Retro', en: 'Retro' },
  { value: 'horizonte', es: 'Horizonte', en: 'Horizonte' },
  { value: 'plumon', es: 'Plumón', en: 'Plumón' },
];

interface DesignSelectorProps {
  mode: DesignMode;
  lang: Lang;
  onSelectMode: (mode: DesignMode) => void;
}

export function DesignSelector({ mode, lang, onSelectMode }: DesignSelectorProps) {
  const details = useRef<HTMLDetailsElement>(null);
  const active = modes.find(item => item.value === mode) ?? modes[0];

  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (details.current && !details.current.contains(event.target as Node)) details.current.open = false;
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, []);

  return (
    <details className="design-picker" ref={details} onKeyDown={event => {
      if (event.key === 'Escape' && details.current?.open) {
        details.current.open = false;
        details.current.querySelector('summary')?.focus();
      }
    }}>
      <summary aria-label={lang === 'es' ? 'Cambiar diseño' : 'Change design'}>
        <span className="design-picker__dot" aria-hidden="true" />
        <span>{active[lang]}</span>
        <ChevronDown size={14} aria-hidden="true" />
      </summary>
      <div className="design-picker__list" role="group" aria-label={lang === 'es' ? 'Diseños' : 'Designs'}>
        {modes.map(item => (
          <button
            type="button"
            key={item.value}
            className="design-picker__option"
            aria-pressed={mode === item.value}
            onClick={() => {
              onSelectMode(item.value);
              if (details.current) details.current.open = false;
            }}
          >
            <span className={`design-picker__swatch design-picker__swatch--${item.value}`} aria-hidden="true" />
            <span>{item[lang]}</span>
            {mode === item.value && <span className="design-picker__check" aria-hidden="true">✓</span>}
          </button>
        ))}
      </div>
    </details>
  );
}
