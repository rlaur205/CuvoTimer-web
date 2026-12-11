import { createContext, useContext, type ReactNode } from 'react';
import type { DesignMode } from '../i18n/translations';

export type ScreenName =
  | 'timer'
  | 'times'
  | 'stats'
  | 'sessions'
  | 'detail'
  | 'room-timer'
  | 'room-done'
  | 'comp-timer'
  | 'comp-config'
  | 'comp-result'
  | 'detail-cropped'
  | 'stats-cropped'
  | 'sessions-cropped'
  | 'times-cropped';

export type ScreenMap = Partial<Record<ScreenName, string>>;

const HORIZONTE_SCREENS: ScreenMap = {
  timer: '/media/screens/timer-horizonte.jpg',
  times: '/media/screens/times-horizonte.jpg',
  stats: '/media/screens/stats-horizonte.jpg',
  sessions: '/media/screens/sessions-horizonte.jpg',
  detail: '/media/screens/detail-horizonte.jpg',
  'room-timer': '/media/screens/room-timer-horizonte.jpg',
  'room-done': '/media/screens/room-done-horizonte.jpg',
  'comp-timer': '/media/screens/comp-timer-horizonte.jpg',
  'comp-config': '/media/screens/comp-config-horizonte.jpg',
  'comp-result': '/media/screens/comp-result-horizonte.jpg',
  'detail-cropped': '/media/screens-cropped/detail-horizonte.jpg',
  'stats-cropped': '/media/screens-cropped/stats-horizonte.jpg',
  'sessions-cropped': '/media/screens-cropped/sessions-horizonte.jpg',
  'times-cropped': '/media/screens-cropped/times-horizonte.jpg',
};

const PLUMON_SCREENS: ScreenMap = {
  timer: '/media/screens/timer-plumon.png',
  times: '/media/screens/times-plumon.png',
  stats: '/media/screens/stats-plumon.png',
  sessions: '/media/screens/sessions-plumon.png',
  detail: '/media/screens/detail-plumon.png',
  'room-timer': '/media/screens/room-timer-plumon.png',
  'room-done': '/media/screens/room-done-plumon.png',
  'comp-timer': '/media/screens/comp-timer-plumon.png',
  'comp-config': '/media/screens/comp-config-plumon.png',
  'comp-result': '/media/screens/comp-result-plumon.png',
  'detail-cropped': '/media/screens-cropped/detail-plumon.png',
  'stats-cropped': '/media/screens-cropped/stats-plumon.png',
  'sessions-cropped': '/media/screens-cropped/sessions-plumon.png',
  'times-cropped': '/media/screens-cropped/times-plumon.png',
};

const EMPTY_SCREENS: ScreenMap = {};
const ScreenContext = createContext<ScreenMap>(EMPTY_SCREENS);

export function ModeScreensProvider({ mode, children }: { mode: DesignMode; children: ReactNode }) {
  const screens =
    mode === 'horizonte' ? HORIZONTE_SCREENS : mode === 'plumon' ? PLUMON_SCREENS : EMPTY_SCREENS;
  return <ScreenContext.Provider value={screens}>{children}</ScreenContext.Provider>;
}

export const useModeScreens = () => useContext(ScreenContext);
