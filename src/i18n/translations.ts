export type Lang = 'en' | 'es';
export type DesignMode = 'classic' | 'brutal' | 'horizonte' | 'plumon';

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
    ctaSecondary: string;
    marqueeTape: string;
    metrics: {
      themes: string;
      puzzles: string;
      designs: string;
    };
  };
  manifesto: {
    leftMeta: string;
    centerMeta: string;
    rightMeta: string;
    text: string;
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
    mean: string;
    reset: string;
    sessionLog: string;
    emptyLogHint: string;
    readyLabel: string;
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
    backClassicBtn: string;
    matrixTitle: string;
    lightGroup: string;
    darkGroup: string;
    livePreviewNote: string;
  };
  features: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    titleSuffix: string;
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
    roomsScreens: [string, string];
    tournamentScreens: [string, string, string];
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
    titlePrefix: string;
    titleAccent: string;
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
    switchToRetro: string;
    switchToClassic: string;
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
      brutalLabel: 'Retro',
      brutalTooltip: 'Switch full site design theme',
      getIos: 'Get iOS',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'iOS 17.4+ · Android in development',
      titleLine1: 'Every hundredth',
      titleLine2: 'counts',
      subtitle:
        'A native speedcubing timer built for focus: offline WCA scrambles, 27 handcrafted themes, private live rooms, and a tactile Retro mode.',
      ctaIos: 'Download for iOS',
      ctaSecondary: 'Try the timer',
      marqueeTape:
        'CUVO // CUVOTIMER // OFFLINE WCA SCRAMBLES // 27 THEMES // RETRO ENGINE // PRIVATE ROOMS // WCA INSPECTION // ',
      metrics: {
        themes: 'Themes',
        puzzles: 'WCA & FTO',
        designs: 'UI modes',
      },
    },
    manifesto: {
      leftMeta: 'WCA SCRAMBLER · OFFLINE',
      centerMeta: 'SCROLL TO EXPLORE',
      rightMeta: 'SWIFTUI NATIVE · 0.01S',
      text: 'Built for cubers who care about feel: instant hold-to-start precision, zero distraction during inspection, and four complete visual worlds in your pocket.',
    },
    sandbox: {
      eyebrow: 'Interactive timer',
      windowTitle: 'CUVO_TIMER // 3×3 WCA',
      title: 'Hold, release, and solve',
      newScramble: 'New scramble',
      holdPrompt: 'Press & hold pad or',
      holdMore: 'Keep holding...',
      releaseReady: 'Release to start',
      running: 'Tap or press Space to stop',
      spacebarHint: 'Click pad to focus',
      solves: 'Solves',
      best: 'Best',
      ao5: 'Ao5',
      mean: 'Mean',
      reset: 'Clear',
      sessionLog: 'Session telemetry',
      emptyLogHint: 'Hold the pad or press Space to log your first solve',
      readyLabel: 'Ready',
    },
    themes: {
      eyebrow: 'Theme engine',
      title: '27 themes and Retro mode',
      subtitle:
        'Every background, surface, and accent is pulled directly from CuvoTimer’s SwiftUI theme engine',
      prevTheme: 'Previous theme',
      nextTheme: 'Next theme',
      bgToken: 'Background',
      accentToken: 'Accent',
      tryRetroBtn: 'Try bold graphic style',
      backClassicBtn: 'Back to dark style',
      matrixTitle: 'All 27 Classic themes + Retro',
      lightGroup: '11 Light themes',
      darkGroup: '16 Dark themes',
      livePreviewNote: 'Live SwiftUI theme token preview',
    },
    features: {
      eyebrow: 'Features',
      titlePrefix: 'Built for',
      titleAccent: 'focused',
      titleSuffix: 'practice',
      subtitle: 'Offline WCA scrambles, deep stats, and instant csTimer migration',
      cards: {
        wca: {
          tag: 'WCA scrambles',
          title: 'Offline scrambles and 2D diagrams for 15 events',
          desc: 'Built-in offline scrambler for 15 WCA & FTO events with instant 2D state previews, 15s inspection (+2 / DNF), and hidden solve mode.',
          bullets: ['0.3s–1.5s hold-to-start', '15s inspection (+2 / 17s DNF)'],
        },
        stats: {
          tag: 'Analytics',
          title: 'Mo3 to Ao1000 & shareable PB cards',
          desc: 'Track standard deviation, rolling averages, and tap any average to inspect its exact solves.',
          bullets: ['Mo3, Ao5, Ao12 up to Ao1000', 'Shareable solve & average cards'],
        },
        importExport: {
          tag: 'Portable data',
          title: 'Import from csTimer, Twisty & CubeTime',
          desc: 'Bring your history in seconds, organize unlimited sessions, and export anytime to JSON or CSV.',
          bullets: ['csTimer JSON import & export', 'Twisty Timer & CubeTime support'],
        },
        history: {
          tag: 'Typography & history',
          title: '15 fonts & non-destructive penalty editing',
          desc: 'Customize font family and scale per design, and toggle +2 or DNF anytime without losing your raw time.',
          bullets: ['15 curated timer typefaces', 'Original time always preserved'],
        },
      },
    },
    compete: {
      eyebrow: 'Compete',
      title: 'Practice solo or race live',
      subtitle: 'Open a private room with a code or run a multi-round WCA tournament simulation',
      tabs: {
        rooms: 'Private online rooms',
        tournament: 'Tournament simulator',
      },
      roomsScreens: ['Live room', 'Round finished'],
      tournamentScreens: ['Match timer', 'Round setup', 'Results'],
      rooms: {
        headline: 'Same scramble, live leaderboard',
        desc: 'Create a private room, share the code, and solve synchronized scrambles head-to-head with live rankings and averages.',
        points: [
          'Instant room code sharing',
          'Synchronized scrambles per round',
          'Live rankings, points & session stats',
        ],
        badge: 'Live sync',
      },
      tournament: {
        headline: 'Simulate real WCA pressure',
        desc: 'Configure 1 to 4 rounds with target win times, official inspection, and a dedicated tournament history.',
        points: [
          '1 to 4 configurable rounds',
          'Target win goal per round',
          'Official inspection & +2 / DNF rules',
        ],
        badge: '1–4 rounds',
      },
    },
    download: {
      eyebrow: 'Download',
      titlePrefix: 'Ready for your next',
      titleAccent: 'PB?',
      subtitle: 'CuvoTimer is ready for iPhone, with Android in active development',
      ios: {
        badge: 'iOS 17.4+ · Native SwiftUI',
        brutalBanner: 'iOS 17.4+ // READY',
        title: 'CuvoTimer for iPhone',
        desc: 'Offline WCA scrambles, 27 Classic themes, Retro mode, private rooms, and full csTimer import.',
        specs: ['iOS 17.4 or later', '100% offline timer & scrambles', 'Cloud rooms & Google Sign-In'],
        primaryBtn: 'Get iOS App',
        comingSoonNote: 'App Store link coming soon — native iOS 17.4+ build ready',
      },
      android: {
        badge: 'In development',
        title: 'CuvoTimer for Android',
        desc: 'The Android edition is being finished with the same offline WCA engine, Retro mode, and cross-platform rooms.',
        placeholder: 'you@example.com',
        submitBtn: 'Notify me',
        successMsg: 'Email saved locally for the Android launch',
        errorMsg: 'Enter a valid email address',
        note: 'Stored locally in your browser until the Google Play link goes live',
      },
    },
    footer: {
      tagline: 'Cuvo (CuvoTimer) — Precision speedcubing timer for iOS & Android',
      builtNote: 'Crafted for speedcubers',
      switchToRetro: 'Switch site style',
      switchToClassic: 'Back to dark style',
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
      brutalLabel: 'Retro',
      brutalTooltip: 'Cambiar diseño completo de la web',
      getIos: 'Obtener iOS',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
    },
    hero: {
      eyebrow: 'iOS 17.4+ · Android en desarrollo',
      titleLine1: 'Cada centésima',
      titleLine2: 'cuenta',
      subtitle:
        'Un cronómetro nativo de speedcubing diseñado para concentrarte: scrambles WCA offline, 27 temas cuidados, salas privadas en vivo y modo Retro táctil.',
      ctaIos: 'Descargar para iOS',
      ctaSecondary: 'Probar cronómetro',
      marqueeTape:
        'CUVO // CUVOTIMER // SCRAMBLES WCA OFFLINE // 27 TEMAS // MOTOR RETRO // SALAS PRIVADAS // INSPECCIÓN WCA // ',
      metrics: {
        themes: 'Temas',
        puzzles: 'WCA y FTO',
        designs: 'Modos UI',
      },
    },
    manifesto: {
      leftMeta: 'SCRAMBLER WCA · OFFLINE',
      centerMeta: 'DESLIZA PARA EXPLORAR',
      rightMeta: 'SWIFTUI NATIVO · 0.01S',
      text: 'Hecho para cubers que valoran el tacto: precisión instantánea al soltar, cero ruido durante la inspección y cuatro mundos visuales completos en tu bolsillo.',
    },
    sandbox: {
      eyebrow: 'Cronómetro interactivo',
      windowTitle: 'CUVO_TIMER // 3×3 WCA',
      title: 'Mantén, suelta y resuelve',
      newScramble: 'Nuevo scramble',
      holdPrompt: 'Mantén pulsado o usa',
      holdMore: 'Sigue manteniendo...',
      releaseReady: 'Suelta para iniciar',
      running: 'Toca o pulsa Espacio para parar',
      spacebarHint: 'Haz clic para enfocar',
      solves: 'Solves',
      best: 'Mejor',
      ao5: 'Ao5',
      mean: 'Media',
      reset: 'Limpiar',
      sessionLog: 'Sesión en vivo',
      emptyLogHint: 'Mantén el pad o pulsa Espacio para registrar tu primer solve',
      readyLabel: 'Listo',
    },
    themes: {
      eyebrow: 'Motor de temas',
      title: '27 temas y modo Retro',
      subtitle:
        'Cada fondo, superficie y acento viene directo del motor de temas en SwiftUI de CuvoTimer',
      prevTheme: 'Tema anterior',
      nextTheme: 'Siguiente tema',
      bgToken: 'Fondo',
      accentToken: 'Acento',
      tryRetroBtn: 'Probar estilo gráfico',
      backClassicBtn: 'Volver al estilo oscuro',
      matrixTitle: 'Los 27 temas Clásicos + Retro',
      lightGroup: '11 temas claros',
      darkGroup: '16 temas oscuros',
      livePreviewNote: 'Vista previa en vivo con tokens del tema',
    },
    features: {
      eyebrow: 'Funciones',
      titlePrefix: 'Hecho para',
      titleAccent: 'entrenar',
      titleSuffix: 'en serio',
      subtitle: 'Scrambles WCA offline, estadísticas profundas y migración desde csTimer',
      cards: {
        wca: {
          tag: 'Scrambles WCA',
          title: 'Scrambles offline y diagramas 2D en 15 eventos',
          desc: 'Generador offline para 15 categorías WCA y FTO con diagramas 2D instantáneos, inspección de 15s (+2 / DNF) y tiempo oculto.',
          bullets: ['Pulsación configurable 0.3s–1.5s', 'Inspección 15s (+2 / 17s DNF)'],
        },
        stats: {
          tag: 'Estadísticas',
          title: 'De Mo3 a Ao1000 y tarjetas compartibles',
          desc: 'Consulta desviación, promedios móviles y abre cualquier promedio para revisar sus solves exactos.',
          bullets: ['Mo3, Ao5, Ao12 hasta Ao1000', 'Tarjetas listas para compartir'],
        },
        importExport: {
          tag: 'Datos portables',
          title: 'Importa desde csTimer, Twisty y CubeTime',
          desc: 'Trae tu historial en segundos, separa tus sesiones sin límite y exporta a JSON o CSV cuando quieras.',
          bullets: ['Importa y exporta csTimer JSON', 'Compatible con Twisty y CubeTime'],
        },
        history: {
          tag: 'Tipografía e historial',
          title: '15 fuentes y penalizaciones no destructivas',
          desc: 'Ajusta tipografía y tamaño por diseño y cambia +2 o DNF cuando quieras conservando el tiempo original.',
          bullets: ['15 tipografías seleccionadas', 'Conserva siempre el tiempo original'],
        },
      },
    },
    compete: {
      eyebrow: 'Competir',
      title: 'Entrena solo o compite en vivo',
      subtitle: 'Abre una sala privada con código o simula un torneo WCA de varias rondas',
      tabs: {
        rooms: 'Salas privadas online',
        tournament: 'Simulador de torneos',
      },
      roomsScreens: ['Sala en vivo', 'Ronda terminada'],
      tournamentScreens: ['Cronómetro', 'Configuración', 'Resultados'],
      rooms: {
        headline: 'Mismo scramble, tabla en vivo',
        desc: 'Crea una sala privada, comparte el código y resuelvan los mismos scrambles cara a cara con tabla y medias en vivo.',
        points: [
          'Código de sala al instante',
          'Scrambles sincronizados por ronda',
          'Clasificación, puntos y medias en vivo',
        ],
        badge: 'En vivo',
      },
      tournament: {
        headline: 'Simula la presión de un torneo WCA',
        desc: 'Configura de 1 a 4 rondas con meta de victoria, inspección oficial e historial separado de tus sesiones.',
        points: [
          'De 1 a 4 rondas configurables',
          'Meta de victoria por ronda',
          'Inspección oficial y reglas +2 / DNF',
        ],
        badge: '1–4 rondas',
      },
    },
    download: {
      eyebrow: 'Descargar',
      titlePrefix: '¿Listo para tu próximo',
      titleAccent: 'PB?',
      subtitle: 'CuvoTimer está listo para iPhone, con la versión de Android en desarrollo',
      ios: {
        badge: 'iOS 17.4+ · SwiftUI nativo',
        brutalBanner: 'iOS 17.4+ // LISTO',
        title: 'CuvoTimer para iPhone',
        desc: 'Scrambles WCA offline, 27 temas Clásicos, modo Retro, salas privadas e importación desde csTimer.',
        specs: ['iOS 17.4 o posterior', 'Cronómetro y scrambles 100% offline', 'Salas online e inicio con Google'],
        primaryBtn: 'Descargar para iOS',
        comingSoonNote: 'Enlace de App Store muy pronto — versión nativa iOS 17.4+ lista',
      },
      android: {
        badge: 'En desarrollo',
        title: 'CuvoTimer para Android',
        desc: 'Estamos terminando la edición de Android con el mismo motor WCA offline, modo Retro y salas multiplataforma.',
        placeholder: 'tu@correo.com',
        submitBtn: 'Avísame',
        successMsg: 'Correo guardado localmente para el lanzamiento de Android',
        errorMsg: 'Ingresa un correo electrónico válido',
        note: 'Se guarda localmente en tu navegador mientras publicamos el enlace de Google Play',
      },
    },
    footer: {
      tagline: 'Cuvo (CuvoTimer) — Cronómetro de precisión para speedcubing en iOS y Android',
      builtNote: 'Hecho para speedcubers',
      switchToRetro: 'Cambiar estilo visual',
      switchToClassic: 'Volver al estilo oscuro',
    },
  },
};
