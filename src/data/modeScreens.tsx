import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { DesignMode } from '../i18n/translations';

type ScreenName = 'timer' | 'times' | 'stats' | 'sessions' | 'detail' | 'room-timer' | 'room-done' | 'comp-timer';
type ScreenMap = Partial<Record<ScreenName, string>>;
const screenshots: ScreenName[] = ['timer', 'times', 'stats', 'sessions', 'detail', 'room-timer', 'room-done', 'comp-timer'];
const ScreenContext = createContext<ScreenMap>({});

/** Real screenshots are optional while the iOS designs are being captured. */
export function ModeScreensProvider({ mode, children }: { mode: DesignMode; children: ReactNode }) {
  const [state, setState] = useState<{ mode: DesignMode; screens: ScreenMap }>({ mode, screens: {} });

  useEffect(() => {
    if (mode !== 'horizonte' && mode !== 'plumon') return;
    const controller = new AbortController();
    Promise.all(screenshots.map(async name => {
      const url = `/media/screens/${name}-${mode}.png`;
      try {
        const response = await fetch(url, { method: 'HEAD', signal: controller.signal });
        const isImage = response.ok && (response.headers.get('content-type') ?? '').startsWith('image/');
        return [name, isImage ? url : undefined] as const;
      } catch {
        return [name, undefined] as const;
      }
    })).then(entries => {
      if (!controller.signal.aborted) setState({ mode, screens: Object.fromEntries(entries) });
    });
    return () => controller.abort();
  }, [mode]);

  const screens = state.mode === mode ? state.screens : {};
  return <ScreenContext.Provider value={screens}>{children}</ScreenContext.Provider>;
}

export const useModeScreens = () => useContext(ScreenContext);
