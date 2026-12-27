export type AppStatus = 'disponible' | 'beta' | 'desarrollo' | 'prototipo';
export type Platform = 'android' | 'web';

export interface Screenshot {
  file: string;
  width: number;
  height: number;
  alt: string;
}

export interface CatalogApp {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  features: string[];
  tech: string[];
  platforms: Platform[];
  status: AppStatus;
  /** Color propio de la app, sacado de su icono. */
  accent: string;
  repo: string;
  apk?: { url: string; sizeMb: number };
  /** Demo web pública, solo si existe de verdad. */
  demoUrl?: string;
  /** Video de demostración, solo si existe de verdad. */
  video?: { src: string; poster: string };
  /** Advertencia para quien vaya a probarla. */
  note?: string;
  screenshots: Screenshot[];
}

export const STATUS_LABEL: Record<AppStatus, string> = {
  disponible: 'Disponible',
  beta: 'Beta',
  desarrollo: 'En desarrollo',
  prototipo: 'Prototipo',
};

export const STATUS_HINT: Record<AppStatus, string> = {
  disponible: 'Publicada en una tienda de aplicaciones.',
  beta: 'Se instala desde el APK y funciona de punta a punta. Aún no está en Google Play.',
  desarrollo: 'La interfaz está lista; falta poner en línea su servidor o partes centrales.',
  prototipo: 'Fase temprana: la arquitectura está hecha y las funciones apenas empiezan.',
};

export const PLATFORM_LABEL: Record<Platform, string> = { android: 'Android', web: 'Web' };

export function platformsText(app: CatalogApp): string {
  return app.platforms.map((p) => PLATFORM_LABEL[p]).join(' y ');
}

const GH = 'https://github.com/maicolthevlz';

function apk(repo: string, tag: string, file: string, sizeMb: number) {
  return { url: `${GH}/${repo}/releases/download/${tag}/${file}`, sizeMb };
}

function shots(...list: [number, number, string][]): Screenshot[] {
  return list.map(([width, height, alt], i) => ({
    file: `${String(i + 1).padStart(2, '0')}.webp`,
    width,
    height,
    alt,
  }));
}

export const APPS: CatalogApp[] = [
  {
    slug: 'scriptoria',
    name: 'Scriptoria',
    category: 'Escritura creativa',
    tagline: 'Un estudio para escribir novelas, con su mundo, su trama y sus personajes.',
    description:
      'Reúne en un mismo proyecto los personajes, el mundo, la trama, la cronología, las ideas y el manuscrito. Los borradores se guardan primero en el dispositivo y se sincronizan después, así que se puede seguir escribiendo sin conexión.',
    features: [
      'Módulos de personajes, lugares, objetos, lore, trama, cronología, ideas, manga y poesía.',
      'Editor de documentos con capítulos, revisión y control de continuidad.',
      'Trabajo sin conexión con sincronización y resolución de conflictos.',
      'Exportación del proyecto a PDF y JSON.',
      'Rachas, niveles y recompensas por escribir.',
    ],
    tech: ['Angular 20', 'Ionic 8', 'TypeScript', 'Capacitor 7', 'Supabase', 'PostgreSQL con RLS', 'Tiptap 3', 'IndexedDB y SQLite', 'Vitest'],
    platforms: ['web', 'android'],
    status: 'beta',
    accent: '#d4874e',
    repo: `${GH}/scriptoria-app`,
    apk: apk('scriptoria-app', 'v1.1.13-beta', 'Scriptoria-1.1.13-beta.apk', 106),
    note: 'Pide crear una cuenta, porque usa la nube real de Scriptoria. El backend es privado.',
    screenshots: shots([540, 1109, 'Pantalla de bienvenida de Scriptoria'], [540, 1109, 'Inicio de Scriptoria con sesión iniciada']),
  },
  {
    slug: 'qr-studio',
    name: 'QR Studio',
    category: 'Diseño y utilidades',
    tagline: 'Convierte cualquier enlace en un código QR con forma.',
    description:
      'Pegas un enlace, texto o datos de contacto y sale un código QR con forma de corazón, estrella, libro abierto, órbita o entrada. Incluye generador, estudio de diseño y escáner.',
    features: [
      'QR para enlaces, texto, Wi-Fi, contacto, correo, SMS, llamada, ubicación, evento, WhatsApp y Bitcoin.',
      'Estudio para ajustar colores, módulos y marcos, con vista 3D.',
      'Escáner con la cámara o desde imágenes y PDF.',
      'Exportación a imagen y PDF, también códigos de barras.',
      'Funciona sin conexión como PWA y como app Android.',
    ],
    tech: ['Angular', 'TypeScript', 'Capacitor', 'ZXing y jsQR', 'pdf.js', 'Three.js', 'node:test'],
    platforms: ['web', 'android'],
    status: 'beta',
    accent: '#f5c518',
    repo: `${GH}/qr-studio-app`,
    apk: apk('qr-studio-app', 'v1.0.0-rc.2-beta', 'QR-Studio-1.0.0-rc.2-beta.apk', 9),
    note: 'Los QR dinámicos, con redirección editable, necesitan un servidor que no está en el repositorio; los QR normales funcionan sin él.',
    screenshots: shots([540, 1168, 'Inicio de QR Studio con un QR en forma de corazón'], [540, 1168, 'Estudio de diseño de QR Studio con estilos de módulo']),
  },
  {
    slug: 'phonelog',
    name: 'PhoneLog',
    category: 'Utilidades',
    tagline: 'Lo que hace tu teléfono, guardado solo en tu teléfono.',
    description:
      'App local-first que muestra, con tu permiso, el uso de apps, el almacenamiento, las versiones y el espacio libre, y guarda un historial que nunca sale del dispositivo.',
    features: [
      'Historial de uso de apps y de almacenamiento en el propio teléfono.',
      'Comparación entre dos momentos para ver qué cambió.',
      'Núcleo que detecta cambios en las instalaciones y el espacio.',
      'No envía nada a ningún servidor.',
    ],
    tech: ['React Native', 'TypeScript', 'Java', 'Jest', 'JUnit'],
    platforms: ['android'],
    status: 'beta',
    accent: '#22d3d6',
    repo: `${GH}/phonelog-app`,
    apk: apk('phonelog-app', 'v1.0.1-beta', 'PhoneLog-1.0.1-beta.apk', 31),
    screenshots: shots(
      [540, 1168, 'Primera pantalla de PhoneLog: tu teléfono tiene una historia'],
      [540, 1168, 'PhoneLog comparando el almacenamiento y las apps entre dos momentos'],
      [1200, 501, 'Inicio de PhoneLog con el centro de control y el estado actual'],
    ),
  },
  {
    slug: 'wesh',
    name: 'WESH',
    category: 'Mensajería sin internet',
    tagline: 'Habla con quien tienes cerca, sin Wi-Fi, sin datos y sin número.',
    description:
      'Mensajería entre teléfonos cercanos que no necesita router, datos móviles, cuenta ni número de teléfono. Elige sola la ruta disponible entre Bluetooth, Wi-Fi Direct y red local.',
    features: [
      'Chat cifrado de extremo a extremo, con contactos verificados por QR.',
      'Rutas sin internet: Bluetooth Low Energy, Wi-Fi Direct y red local.',
      'Llamadas de voz y video directas entre dos teléfonos.',
      'Zonas: chats de grupo locales que comparten el historial reciente con quien llega tarde.',
      'Safe: puntos de encuentro, SOS y ubicación temporal sobre un mapa sin conexión.',
    ],
    tech: ['JavaScript', 'Capacitor 8', 'Kotlin', 'Bluetooth LE', 'Wi-Fi Direct', 'SQLite', 'node:test', 'JUnit'],
    platforms: ['android'],
    status: 'beta',
    accent: '#5fe0b2',
    repo: `${GH}/wesh-app`,
    apk: apk('wesh-app', 'v1.0.0-beta', 'WESH-1.0.0-beta.apk', 11),
    note: 'La conexión sin internet necesita dos teléfonos cerca, y aún falta probarla a fondo en campo.',
    screenshots: shots([412, 860, 'Bienvenida de WESH'], [540, 1168, 'Registro del alias en WESH, paso 2 de 5']),
  },
  {
    slug: 'popli',
    name: 'Popli',
    category: 'Juego arcade',
    tagline: 'Revienta bolitas del color que pide la ronda y encadena combos.',
    description:
      'Juego arcade hecho en JavaScript puro, dibujado en Canvas 2D y con todo el sonido sintetizado en el navegador. Cada partida es determinista: se puede repetir con la misma puntuación, lo que permite compartir retos con un código.',
    features: [
      '17 modos de juego, entre ellos un modo libre con gravedad que se controla inclinando el teléfono.',
      'Modo historia de 30 niveles en 5 capítulos, con estrellas y cuatro jefes con fases.',
      'Odyssey: expedición roguelite de 7 rondas con una mejora a elegir en cada una.',
      'Duelo local por turnos y taller para crear y compartir retos.',
      '13 materiales con su propio dibujo, partículas y sonido.',
    ],
    tech: ['JavaScript', 'Canvas 2D', 'Web Audio API', 'Capacitor', 'node:test'],
    platforms: ['web', 'android'],
    status: 'beta',
    accent: '#8b3df5',
    repo: `${GH}/popli-game`,
    apk: apk('popli-game', 'v0.2.0-beta', 'Popli-0.2.0-beta.apk', 1),
    screenshots: shots(
      [1200, 675, 'Portada de Popli'],
      [1200, 675, 'Partida de Popli con bolitas de colores'],
      [1200, 675, 'Mapa del modo historia de Popli'],
      [1200, 675, 'Elección de mejora en Odyssey'],
      [1200, 675, 'Colección de materiales de Popli'],
    ),
  },
  {
    slug: 'mundo-de-los-caidos',
    name: 'El Mundo de los Caídos',
    category: "Juego beat 'em up",
    tagline: 'Beat ’em up 2D con una campaña de seis mundos.',
    description:
      'Juego de peleas de avance lateral en HD con campaña de 6 mundos, jefes, prólogo y escenas especiales, y cuatro personajes jugables: Kiba, Soren, Luna Luna y Azael.',
    features: [
      'Campaña de 6 mundos, de la ciudad y el alcantarillado al colapso final.',
      'Jefes y escenas especiales: la arena de Hércules, una persecución en moto, una avalancha y una huida de lava.',
      'Modos campaña, arcade con rangos y entrenamiento, además de galería y santuario.',
      'Controles táctiles en el teléfono y soporte de mando.',
    ],
    tech: ['Phaser 3', 'TypeScript', 'Vite', 'Capacitor'],
    platforms: ['android', 'web'],
    status: 'beta',
    accent: '#e2452a',
    repo: `${GH}/mundo-de-los-caidos`,
    apk: apk('mundo-de-los-caidos', 'v0.2-beta', 'El-Mundo-de-los-Caidos-0.2-beta.apk', 71),
    note: 'Las ilustraciones y sprites no están en el repositorio para proteger el arte; el juego completo está en el APK.',
    screenshots: shots([1200, 540, 'Menú principal de El Mundo de los Caídos'], [1200, 540, 'Partida de El Mundo de los Caídos']),
  },
  {
    slug: 'wave',
    name: 'Wave',
    category: 'Música',
    tagline: 'Reproductor para la música guardada en tu teléfono.',
    description:
      'Reproductor de música para Android que lee las canciones del teléfono sin subir ni cambiar nada, con biblioteca, favoritos, estudio de sonido y video.',
    features: [
      'Biblioteca y favoritos a partir de la música del teléfono.',
      'Controles en la notificación y en la pantalla bloqueada.',
      'Pausa al desconectar los auriculares y respeto por las llamadas.',
      'Perfil de sonido por salida: Bluetooth, USB o cable.',
      'Widget, ajustes rápidos y audios compartidos desde otras apps.',
    ],
    tech: ['Java', 'Android nativo', 'HTML, CSS y JavaScript', 'Playwright'],
    platforms: ['android'],
    status: 'beta',
    accent: '#7c5cff',
    repo: `${GH}/wave-player`,
    apk: apk('wave-player', 'v1.0.2-beta', 'Wave-1.0.2-beta.apk', 8),
    screenshots: shots([540, 1168, 'Inicio de Wave con la biblioteca vacía'], [540, 1017, 'Inicio de Wave con acceso a la música del teléfono']),
  },
  {
    slug: 'popspace',
    name: 'Popspace',
    category: 'Social',
    tagline: 'Espacios temporales para los planes de un grupo.',
    description:
      'Red social de espacios que duran lo que dura el plan: un viaje, una fiesta, un partido. El grupo lo usa mientras ocurre y, al terminar, el espacio se cierra, deja un resumen y desaparece.',
    features: [
      'Ciclo de vida completo: creación, invitación con enlace o QR, cierre y resumen.',
      'Plan vivo con agenda, votaciones, tareas compartidas y galería.',
      'Chat y presencia en tiempo real por WebSocket.',
      'Foto simultánea del grupo, cuentas compartidas, mapa de lugares y cápsula sorpresa.',
      'Modo demo completo para enseñarla sin cuenta ni servidor.',
    ],
    tech: ['Angular 21', 'Signals', 'TypeScript', 'SCSS', 'WebSocket', 'FastAPI', 'Vitest', 'Playwright'],
    platforms: ['web', 'android'],
    status: 'desarrollo',
    accent: '#e0583a',
    repo: `${GH}/popspace-app`,
    apk: apk('popspace-app', 'v0.1.0-demo', 'Popspace-demo-beta.apk', 7),
    note: 'Abre directamente el espacio de demostración «Viaje a Guatapé», que funciona sin servidor.',
    screenshots: shots(
      [390, 844, 'Inicio de Popspace'],
      [390, 844, 'Espacio en curso del modo demo'],
      [390, 844, 'Otra vista del espacio en curso'],
    ),
  },
  {
    slug: 'kivo',
    name: 'KIVO',
    category: 'Entrenamiento',
    tagline: 'Rutinas, sesiones y progreso de gimnasio, también sin conexión.',
    description:
      'App de entrenamiento para Android con rutinas, ejercicios, sesión en curso, historial y progreso. Funciona sin conexión y tiene un motor de entrenamiento propio con sus pruebas.',
    features: [
      'Rutinas, catálogo de ejercicios y sesión de entrenamiento en curso.',
      'Historial y progreso por semana, mes y año, con series por grupo muscular.',
      'Motor de entrenamiento separado de la interfaz.',
      'Funciona sin conexión.',
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'JavaScript', 'MediaPipe', 'ASP.NET Core', 'PostgreSQL'],
    platforms: ['android'],
    status: 'desarrollo',
    accent: '#e0303a',
    repo: `${GH}/kivo-app`,
    apk: apk('kivo-app', 'v0.2.1-beta', 'KIVO-0.2.1-beta.apk', 39),
    note: 'La API de cuentas no está en el repositorio.',
    screenshots: shots(
      [540, 1168, 'Inicio de KIVO'],
      [540, 1168, 'Pantalla para empezar a entrenar en KIVO'],
      [540, 1168, 'Progreso semanal y series por grupo muscular en KIVO'],
    ),
  },
  {
    slug: 'redpoll',
    name: 'Redpoll',
    category: 'Diseño web',
    tagline: 'Un editor visual para crear tu sitio a partir de una plantilla.',
    description:
      'Editor visual local: eliges una plantilla, arrastras secciones y componentes, editas contenido y estilo sin tocar código y revisas el resultado en tres anchos de pantalla. Todo se guarda en el dispositivo.',
    features: [
      'Plantillas de ocho familias de estilo, de glassmorphism a bento.',
      'Diez secciones y quince componentes que se arrastran al lienzo.',
      'Alternativas accesibles para añadir, mover y eliminar elementos.',
      'Tema global de colores, tipografía, radios y sombras.',
      'Vista previa a 1440, 768 y 390 px.',
    ],
    tech: ['Angular 21', 'Angular CDK', 'TypeScript', 'ASP.NET Core 10', 'xUnit'],
    platforms: ['web', 'android'],
    status: 'desarrollo',
    accent: '#d81a32',
    repo: `${GH}/redpoll`,
    apk: apk('redpoll', 'v0.2.1-beta', 'Redpoll-0.2.1-beta.apk', 1),
    note: 'La beta Android es una versión del editor hecha con Preact y Vite.',
    screenshots: shots([540, 1168, 'Inicio de Redpoll'], [540, 1168, 'Galería de plantillas de Redpoll']),
  },
  {
    slug: 'oriol',
    name: 'ORIOL',
    category: 'Productividad',
    tagline: 'Hablas y ORIOL lo convierte en una nota, una lista o un resumen.',
    description:
      'Grabas o subes un audio, ORIOL lo transcribe y te propone una nota, una lista de tareas o un resumen. Nada se guarda hasta que lo confirmas.',
    features: [
      'Grabar o subir un archivo de audio.',
      'Transcribir y proponer nota, tareas o resumen.',
      'Confirmar antes de guardar en el historial.',
    ],
    tech: ['Angular', 'Ionic', 'TypeScript', 'Vitest'],
    platforms: ['web', 'android'],
    status: 'desarrollo',
    accent: '#f2b818',
    repo: `${GH}/oriol-app`,
    apk: apk('oriol-app', 'v0.1.0-beta', 'Oriol-0.1.0-beta.apk', 2),
    note: 'El servicio de transcripción no está en el repositorio; sin él, la app muestra solo la interfaz.',
    screenshots: shots([540, 1168, 'Pantalla de grabación de ORIOL, tema oscuro'], [412, 860, 'Pantalla de grabación de ORIOL, tema claro']),
  },
  {
    slug: 'cuida',
    name: 'Cuida',
    category: 'Familia',
    tagline: 'Círculos de cuidado para coordinar a la familia.',
    description:
      'App para coordinar el cuidado de una persona entre familiares: círculos de cuidado donde se reparten tareas y se comparte lo que pasa.',
    features: ['Círculos de cuidado con varias personas.', 'Reparto de tareas entre familiares.', 'Inicio de sesión con Supabase.'],
    tech: ['Angular', 'TypeScript', 'Supabase', 'Vitest'],
    platforms: ['web', 'android'],
    status: 'desarrollo',
    accent: '#3ddc97',
    repo: `${GH}/cuida-app`,
    apk: apk('cuida-app', 'v0.1.0-beta', 'Cuida-0.1.0-beta.apk', 1),
    note: 'El esquema de base de datos no está en el repositorio; sin él, la app se queda en la pantalla de acceso.',
    screenshots: shots([540, 1168, 'Pantalla de acceso de Cuida']),
  },
  {
    slug: 'hogaria',
    name: 'Hogaria',
    category: 'Hogar',
    tagline: 'Objetos, documentos, garantías y mantenimientos de tu casa.',
    description: 'Organiza el hogar en un solo lugar: los objetos, los documentos, las garantías y los mantenimientos de la casa.',
    features: ['Registro de habitaciones y objetos.', 'Documentos y garantías en un solo lugar.', 'Registro de los mantenimientos de la casa.'],
    tech: ['Angular', 'Ionic', 'Capacitor', 'TypeScript', 'Vitest'],
    platforms: ['web', 'android'],
    status: 'desarrollo',
    accent: '#d9b27c',
    repo: `${GH}/hogaria-app`,
    apk: apk('hogaria-app', 'v0.1.0-beta', 'Hogaria-0.1.0-beta.apk', 1),
    note: 'La API que guarda los datos no está en el repositorio; sin ella, la app muestra solo la interfaz.',
    screenshots: shots([540, 1168, 'Bienvenida de Hogaria']),
  },
  {
    slug: 'audi-toria',
    name: 'Audi-toria',
    category: 'Creatividad',
    tagline: 'Un estudio de video, audio e imagen que funciona sin conexión.',
    description:
      'Estudio creativo para Android con tres modos, video, audio e imagen, que comparten los mismos motores. La edición es no destructiva: cada cambio se puede deshacer y el archivo original nunca se modifica.',
    features: [
      'Tres modos sobre motores comunes de proyecto, medios, línea de tiempo, render y exportación.',
      'Edición no destructiva con comandos reversibles.',
      'Todo funciona sin conexión.',
      'Capas de dominio independientes de Android y de la interfaz.',
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'Media3', 'MediaCodec', 'Gradle multimódulo'],
    platforms: ['android'],
    status: 'prototipo',
    accent: '#9a4dff',
    repo: `${GH}/audi-toria-app`,
    apk: apk('audi-toria-app', 'v0.1.0-beta', 'Audi-toria-0.1.0-beta.apk', 9),
    screenshots: shots([540, 1168, 'Inicio de Audi-toria con los modos video, audio e imagen']),
  },
];

/** Las tres que abren la vitrina: madurez, calidad visual y lo que demuestran. Scriptoria primero. */
export const FEATURED: { slug: string; shot: number; pitch: string }[] = [
  {
    slug: 'scriptoria',
    shot: 0,
    pitch: 'Mi proyecto más grande: un estudio completo para escribir novelas, con su mundo y sus personajes, que sigue funcionando sin conexión.',
  },
  { slug: 'popli', shot: 1, pitch: 'Un juego arcade dibujado en Canvas, con sonido sintetizado y partidas que se pueden repetir.' },
  { slug: 'qr-studio', shot: 0, pitch: 'Códigos QR con forma, estudio de diseño y escáner, también sin conexión.' },
];

export function findApp(slug: string | null | undefined): CatalogApp | undefined {
  return APPS.find((a) => a.slug === slug);
}

export function iconPath(app: CatalogApp): string {
  return `apps/${app.slug}/icon.webp`;
}

export function shotPath(app: CatalogApp, shot: Screenshot): string {
  return `apps/${app.slug}/${shot.file}`;
}
