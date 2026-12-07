export type Lang = 'en' | 'es';
export type DesignMode = 'classic' | 'brutal';

export interface Translations {
  metaTitle: string;
  nav: {
    features: string;
    themes: string;
    compete: string;
    download: string;
    classicLabel: string;
    brutalLabel: string;
    brutalTooltip: string;
    getIos: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    ctaIos: string;
    ctaAndroid: string;
    brutalNudgeClassic: string;
    brutalNudgeBrutal: string;
    metrics: {
      themes: string;
      puzzles: string;
      designs: string;
    };
    marqueeTape: string;
  };
  sandbox: {
    eyebrow: string;
    windowTitle: string;
    title: string;
    newScramble: string;
    holdPrompt: string;
    holdMore: string;
    releaseReady: string;
    running: string;
    spacebarHint: string;
    solves: string;
    best: string;
    ao5: string;
    reset: string;
  };
  themes: {
    eyebrow: string;
    title: string;
    subtitle: string;
    prevTheme: string;
    nextTheme: string;
    bgToken: string;
    accentToken: string;
    tryRetroBtn: string;
    matrixTitle: string;
    lightGroup: string;
    darkGroup: string;
    noShotNote: string;
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: {
      wca: {
        tag: string;
        title: string;
        desc: string;
        bullets: string[];
      };
      stats: {
        tag: string;
        title: string;
        desc: string;
        bullets: string[];
      };
      importExport: {
        tag: string;
        title: string;
        desc: string;
        bullets: string[];
      };
      history: {
        tag: string;
        title: string;
        desc: string;
        bullets: string[];
      };
    };
  };
  compete: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: {
      rooms: string;
      tournament: string;
    };
    rooms: {
      headline: string;
      desc: string;
      points: string[];
      badge: string;
    };
    tournament: {
      headline: string;
      desc: string;
      points: string[];
      badge: string;
    };
  };
  download: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ios: {
      badge: string;
      brutalBanner: string;
      title: string;
      desc: string;
      specs: string[];
      primaryBtn: string;
      comingSoonNote: string;
    };
    android: {
      badge: string;
      title: string;
      desc: string;
      placeholder: string;
      submitBtn: string;
      successMsg: string;
      errorMsg: string;
      note: string;
    };
  };
  footer: {
    tagline: string;
    builtNote: string;
    switchMode: string;
  };
}

export const TRANSLATIONS: Record<Lang, Translations> = {
  en: {
    metaTitle: 'Cuvo — CuvoTimer | Speedcubing Timer for iOS & Android',
    nav: {
      features: 'Features',
      themes: 'Themes',
      compete: 'Compete',
      download: 'Download',
      classicLabel: 'Classic',
      brutalLabel: 'Brutal',
      brutalTooltip: 'Switch between Classic matte and Radical Brutalism (Retro timer theme)',
      getIos: 'Get iOS',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'iOS 17.4+ · Android coming soon',
      titleLine1: 'Every hundredth',
      titleLine2: 'counts.',
      subtitle:
        'CuvoTimer is a native speedcubing timer built for focus: offline WCA scrambles, 27 handcrafted themes, private online rooms, and a radical Retro engine.',
      ctaIos: 'Download for iOS',
      ctaAndroid: 'Android Waitlist',
      brutalNudgeClassic: 'Flip to Brutal Mode above — inspired by Cuvo’s Retro timer.',
      brutalNudgeBrutal: 'RADICAL BRUTALISM ACTIVE — Straight from CuvoTimer’s Retro palette.',
      metrics: {
        themes: 'Themes',
        puzzles: 'WCA & FTO',
        designs: 'UI Engines',
      },
      marqueeTape:
        'CUVO // CUVOTIMER // OFFLINE WCA SCRAMBLES // 27 THEMES // RETRO ENGINE // PRIVATE ROOMS // WCA INSPECTION // ',
    },
    sandbox: {
      eyebrow: '01 / TRY THE FEEL',
      windowTitle: 'CUVO_TIMER // 3×3 WCA',
      title: 'Hold. Release. Solve.',
      newScramble: 'New scramble',
      holdPrompt: 'Press & hold pad or Spacebar',
      holdMore: 'Keep holding...',
      releaseReady: 'Release to start',
      running: 'Tap or Space to stop',
      spacebarHint: 'Click pad to enable Spacebar',
      solves: 'Solves',
      best: 'Best',
      ao5: 'Ao5',
      reset: 'Clear',
    },
    themes: {
      eyebrow: '02 / THEME ENGINE',
      title: '27 Themes. Two Radical Worlds.',
      subtitle:
        'Every background, surface, and accent is pulled directly from CuvoTimer’s theme engine.',
      prevTheme: 'Previous theme',
      nextTheme: 'Next theme',
      bgToken: 'Background',
      accentToken: 'Accent',
      tryRetroBtn: 'Switch whole site to Brutal Retro',
      matrixTitle: 'All 27 Classic Themes + Retro',
      lightGroup: '11 Light Themes',
      darkGroup: '16 Dark Themes',
      noShotNote: 'Live color tokens previewed above — screenshot coming soon.',
    },
    features: {
      eyebrow: '03 / BUILT FOR CUBERS',
      title: 'Serious speedcubing tools. Zero clutter.',
      subtitle: 'Offline WCA scrambles, deep stats, and instant csTimer migration.',
      cards: {
        wca: {
          tag: 'WCA SCRAMBLES',
          title: 'Offline scrambles & 2D diagrams across 14 events',
          desc: 'Built-in offline scrambler for 14 WCA & FTO events with instant 2D state previews, 15s inspection (+2 / DNF), and hidden solve mode.',
          bullets: ['0.3s–1.5s hold-to-start', '15s inspection (+2 / 17s DNF)'],
        },
        stats: {
          tag: 'ANALYTICS',
          title: 'Mo3 to Ao1000 & shareable PB cards',
          desc: 'Track standard deviation, rolling averages, and tap any average to inspect its exact solves.',
          bullets: ['Mo3, Ao5, Ao12 up to Ao1000', 'Shareable solve & average cards'],
        },
        importExport: {
          tag: 'PORTABLE DATA',
          title: 'Import from csTimer, Twisty & CubeTime',
          desc: 'Bring your history in seconds, organize unlimited sessions, and export anytime to JSON or CSV.',
          bullets: ['csTimer JSON import & export', 'Twisty Timer & CubeTime support'],
        },
        history: {
          tag: 'TYPOGRAPHY & ARCHIVE',
          title: '15 fonts & non-destructive penalty editing',
          desc: 'Customize font family and scale per design, and toggle +2 or DNF anytime without losing your raw time.',
          bullets: ['15 curated timer typefaces', 'Original time always preserved'],
        },
      },
    },
    compete: {
      eyebrow: '04 / COMPETE',
      title: 'Practice solo. Race live.',
      subtitle: 'Spin up a private room with a code or run a multi-round WCA tournament simulation.',
      tabs: {
        rooms: 'Private Online Rooms',
        tournament: 'Tournament Simulator',
      },
      rooms: {
        headline: 'Same scramble. Live leaderboard.',
        desc: 'Create a private room, share the code, and solve synchronized scrambles head-to-head with live rankings and averages.',
        points: [
          'Instant room code sharing',
          'Synchronized scrambles per round',
          'Live rankings, points & session stats',
        ],
        badge: 'LIVE SYNC',
      },
      tournament: {
        headline: 'Simulate real WCA pressure.',
        desc: 'Configure 1 to 4 rounds with target win times, official inspection, and a dedicated tournament history.',
        points: [
          '1 to 4 configurable rounds',
          'Target win goal per round',
          'Official inspection & +2 / DNF rules',
        ],
        badge: '1–4 ROUNDS',
      },
    },
    download: {
      eyebrow: '05 / DOWNLOAD CUVO',
      title: 'Ready for your next PB?',
      subtitle: 'CuvoTimer is ready for iPhone, with Android in active development.',
      ios: {
        badge: 'iOS 17.4+ · NATIVE SWIFTUI',
        brutalBanner: 'iOS 17.4+ // READY',
        title: 'CuvoTimer for iPhone',
        desc: 'Offline WCA scrambles, 27 Classic themes, Radical Retro mode, private rooms, and full csTimer import.',
        specs: ['iOS 17.4 or later', '100% offline timer & scrambles', 'Cloud rooms & Google Sign-In'],
        primaryBtn: 'Get iOS App',
        comingSoonNote: 'App Store link coming soon — native iOS 17.4+ build ready.',
      },
      android: {
        badge: 'IN DEVELOPMENT',
        title: 'CuvoTimer for Android',
        desc: 'The Android edition is being finished with the same offline WCA engine, Retro mode, and cross-platform rooms.',
        placeholder: 'you@example.com',
        submitBtn: 'Notify me',
        successMsg: 'Saved locally! We noted your email for the Android launch.',
        errorMsg: 'Enter a valid email address.',
        note: 'Stored locally in your browser until the Google Play link goes live.',
      },
    },
    footer: {
      tagline: 'Cuvo (CuvoTimer) — Precision speedcubing timer for iOS & Android.',
      builtNote: 'Crafted for speedcubers.',
      switchMode: 'Toggle Brutal Mode',
    },
  },
  es: {
    metaTitle: 'Cuvo — CuvoTimer | Cronómetro de Speedcubing para iOS y Android',
    nav: {
      features: 'Funciones',
      themes: 'Temas',
      compete: 'Competir',
      download: 'Descargar',
      classicLabel: 'Clásico',
      brutalLabel: 'Brutal',
      brutalTooltip: 'Alterna entre Clásico mate y Brutalismo Radical (tema Retro del cronómetro)',
      getIos: 'Descargar iOS',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
    },
    hero: {
      eyebrow: 'iOS 17.4+ · Android próximamente',
      titleLine1: 'Cada centésima',
      titleLine2: 'cuenta.',
      subtitle:
        'CuvoTimer es un cronómetro nativo de speedcubing diseñado para concentrarte: scrambles WCA offline, 27 temas cuidados, salas privadas online y un modo Retro radical.',
      ctaIos: 'Descargar para iOS',
      ctaAndroid: 'Lista Android',
      brutalNudgeClassic: 'Cambia a Modo Brutal arriba — inspirado en el diseño Retro de Cuvo.',
      brutalNudgeBrutal: 'BRUTALISMO RADICAL ACTIVO — Directo desde la paleta Retro de CuvoTimer.',
      metrics: {
        themes: 'Temas',
        puzzles: 'WCA y FTO',
        designs: 'Motores UI',
      },
      marqueeTape:
        'CUVO // CUVOTIMER // SCRAMBLES WCA OFFLINE // 27 TEMAS // MOTOR RETRO // SALAS PRIVADAS // INSPECCIÓN WCA // ',
    },
    sandbox: {
      eyebrow: '01 / PRUEBA EL TACTO',
      windowTitle: 'CUVO_TIMER // 3×3 WCA',
      title: 'Mantén. Suelta. Resuelve.',
      newScramble: 'Nuevo scramble',
      holdPrompt: 'Mantén pulsado o usa Espacio',
      holdMore: 'Sigue manteniendo...',
      releaseReady: 'Suelta para iniciar',
      running: 'Toca o Espacio para parar',
      spacebarHint: 'Haz clic para activar Espacio',
      solves: 'Solves',
      best: 'Mejor',
      ao5: 'Ao5',
      reset: 'Limpiar',
    },
    themes: {
      eyebrow: '02 / MOTOR DE TEMAS',
      title: '27 Temas. Dos mundos radicales.',
      subtitle:
        'Cada fondo, superficie y acento viene directo del motor de temas de CuvoTimer.',
      prevTheme: 'Tema anterior',
      nextTheme: 'Siguiente tema',
      bgToken: 'Fondo',
      accentToken: 'Acento',
      tryRetroBtn: 'Cambiar toda la web a Retro Brutal',
      matrixTitle: 'Los 27 Temas Clásicos + Retro',
      lightGroup: '11 Temas Claros',
      darkGroup: '16 Temas Oscuros',
      noShotNote: 'Tokens de color activos arriba — captura en camino.',
    },
    features: {
      eyebrow: '03 / PARA CUBERS',
      title: 'Herramientas serias. Cero ruido.',
      subtitle: 'Scrambles WCA offline, estadísticas profundas y migración desde csTimer.',
      cards: {
        wca: {
          tag: 'SCRAMBLES WCA',
          title: 'Scrambles offline y diagramas 2D en 14 categorías',
          desc: 'Generador offline para 14 categorías WCA y FTO con diagramas 2D instantáneos, inspección de 15s (+2 / DNF) y tiempo oculto.',
          bullets: ['Pulsación configurable 0.3s–1.5s', 'Inspección 15s (+2 / 17s DNF)'],
        },
        stats: {
          tag: 'ESTADÍSTICAS',
          title: 'De Mo3 a Ao1000 y tarjetas compartibles',
          desc: 'Consulta desviación, promedios móviles y abre cualquier promedio para revisar sus solves exactos.',
          bullets: ['Mo3, Ao5, Ao12 hasta Ao1000', 'Tarjetas listas para compartir'],
        },
        importExport: {
          tag: 'DATOS PORTABLES',
          title: 'Importa desde csTimer, Twisty y CubeTime',
          desc: 'Trae tu historial en segundos, separa tus sesiones sin límite y exporta a JSON o CSV cuando quieras.',
          bullets: ['Importa y exporta csTimer JSON', 'Compatible con Twisty y CubeTime'],
        },
        history: {
          tag: 'TIPOGRAFÍA E HISTORIAL',
          title: '15 fuentes y penalizaciones no destructivas',
          desc: 'Ajusta tipografía y tamaño por diseño y cambia +2 o DNF cuando quieras conservando el tiempo original.',
          bullets: ['15 tipografías seleccionadas', 'Conserva siempre el tiempo original'],
        },
      },
    },
    compete: {
      eyebrow: '04 / COMPETIR',
      title: 'Entrena solo. Compite en vivo.',
      subtitle: 'Abre una sala privada con código o simula un torneo WCA de varias rondas.',
      tabs: {
        rooms: 'Salas Privadas Online',
        tournament: 'Simulador de Torneos',
      },
      rooms: {
        headline: 'Mismo scramble. Tabla en vivo.',
        desc: 'Crea una sala privada, comparte el código y resuelvan los mismos scrambles cara a cara con tabla y medias en vivo.',
        points: [
          'Código de sala al instante',
          'Scrambles sincronizados por ronda',
          'Clasificación, puntos y medias en vivo',
        ],
        badge: 'EN VIVO',
      },
      tournament: {
        headline: 'Simula la presión de un torneo WCA.',
        desc: 'Configura de 1 a 4 rondas con meta de victoria, inspección oficial e historial separado de tus sesiones.',
        points: [
          'De 1 a 4 rondas configurables',
          'Meta de victoria por ronda',
          'Inspección oficial y reglas +2 / DNF',
        ],
        badge: '1–4 RONDAS',
      },
    },
    download: {
      eyebrow: '05 / DESCARGAR CUVO',
      title: '¿Listo para tu próximo PB?',
      subtitle: 'CuvoTimer está listo para iPhone, con la versión de Android en desarrollo.',
      ios: {
        badge: 'iOS 17.4+ · SWIFTUI NATIVO',
        brutalBanner: 'iOS 17.4+ // LISTO',
        title: 'CuvoTimer para iPhone',
        desc: 'Scrambles WCA offline, 27 temas Clásicos, modo Retro radical, salas privadas e importación desde csTimer.',
        specs: ['iOS 17.4 o posterior', 'Cronómetro y scrambles 100% offline', 'Salas online e inicio con Google'],
        primaryBtn: 'Descargar para iOS',
        comingSoonNote: 'Enlace de App Store muy pronto — versión nativa iOS 17.4+ lista.',
      },
      android: {
        badge: 'EN DESARROLLO',
        title: 'CuvoTimer para Android',
        desc: 'Estamos terminando la edición de Android con el mismo motor WCA offline, modo Retro y salas multiplataforma.',
        placeholder: 'tu@correo.com',
        submitBtn: 'Avísame',
        successMsg: '¡Guardado localmente! Anotamos tu correo para el lanzamiento de Android.',
        errorMsg: 'Ingresa un correo electrónico válido.',
        note: 'Se guarda localmente en tu navegador mientras publicamos el enlace de Google Play.',
      },
    },
    footer: {
      tagline: 'Cuvo (CuvoTimer) — Cronómetro de precisión para speedcubing en iOS y Android.',
      builtNote: 'Hecho para speedcubers.',
      switchMode: 'Cambiar a Modo Brutal',
    },
  },
};
