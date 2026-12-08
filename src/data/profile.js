import {
  siDatadog,
  siDigitalocean,
  siDocker,
  siExpress,
  siGit,
  siGithub,
  siGithubactions,
  siGooglebigquery,
  siGooglecloud,
  siGrafana,
  siHibernate,
  siJavascript,
  siJenkins,
  siJira,
  siMongodb,
  siMongoose,
  siMysql,
  siNewrelic,
  siNodedotjs,
  siOpenjdk,
  siPython,
  siReact,
  siSpringboot,
  siVite,
  siCplusplus,
} from 'simple-icons'

// ─────────────────────────────────────────────────────────────
// Todo el contenido del portfolio vive en este archivo.
// Para actualizar el sitio, editá estos datos: los componentes
// solo se encargan de mostrarlos.
//
// BORRADOR = texto propuesto a partir de tu stack y tus repos.
// Revisalo y ajustalo a lo que realmente hiciste.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Benjamín Chaín',
  shortName: 'Benja',
  role: 'Desarrollador de software',
  location: 'Montevideo, Uruguay',
  // Cada elemento es una línea del título principal.
  headline: ['Aprendo conversando con la IA.', 'Decido y verifico yo.'],
  intro:
    'Hace dos años y medio que desarrollo en una corporación sistemas de monitoreo que detectan anomalías y fraude, con Java y Spring Boot, Node.js, React y Python. En paralelo soy estudiante avanzado de Ingeniería en Informática, en tercer año, y construyo proyectos para gente real. La IA atraviesa todo eso: es la herramienta con la que más rápido aprendo.',
  links: {
    github: 'https://github.com/Benjamin-Chain',
    linkedin: '', // ej.: 'https://www.linkedin.com/in/tu-usuario'
    email: 'benjaminchain2@gmail.com',
  },
  updated: 'diciembre de 2026',
}

// Ciclo de aprendizaje: es una secuencia real, por eso el orden importa.
export const method = [
  {
    id: 'preguntar',
    title: 'Preguntar',
    text: 'Antes de escribir código, converso el problema con la IA: pido explicaciones, comparo enfoques y le pido que me pregunte lo que no estoy considerando.',
    evidence: 'En TiempoTruco, pasar de «quiero armar mi horario» a «generar combinaciones y descartar las que se superponen».',
  },
  {
    id: 'prototipar',
    title: 'Prototipar',
    text: 'Construyo la versión más chica que funcione y la mejoro por iteraciones. La IA me ahorra el código repetitivo; la estructura la decido yo.',
    evidence: 'El registro de pases de verano pasó de un formulario con localStorage a importar Excel y, ahora, a una API con PostgreSQL.',
  },
  {
    id: 'verificar',
    title: 'Verificar',
    text: 'No subo código que no entiendo. Lo leo, lo pruebo, busco casos borde y contrasto con la documentación oficial.',
    evidence: 'En Inscripulso, cada migración de la base corre después de un backup, con scripts propios para probar conexión y credenciales.',
  },
  {
    id: 'documentar',
    title: 'Documentar',
    text: 'Cierro cada vuelta dejando todo por escrito: planes, arquitectura y READMEs que sirven tanto a personas como a agentes de IA.',
    evidence: 'El PLAN.md versionado del registro de pases y el ARCHITECTURE.md de Mirai.',
  },
]

export const experience = [
  {
    id: 'trabajo',
    title: 'Desarrollador de software',
    subtitle: 'En una corporación',
    period: 'Desde 2024', // BORRADOR: poné el mes y año exactos
    duration: 'Dos años y medio',
    area: 'Monitoreo y detección de anomalías',
    // Descripción general a propósito: nada de sistemas internos ni del flujo de alertas de la empresa.
    groups: [
      {
        title: 'Detección',
        points: [
          'Monitores que detectan desvíos en series de tiempo, con reglas fijas y con métodos estadísticos.',
          'Machine learning e IA aplicados a la detección de anomalías y fraude.',
          'Agrupamiento de alertas, para revisar incidentes y no puntos sueltos.',
        ],
      },
      {
        title: 'Aplicaciones y datos',
        points: [
          'Aplicaciones para gestionar los monitores y avisar de las alertas.',
          'Concurrencia y transaccionalidad en aplicaciones y estructuras de datos.',
          'Bases SQL y NoSQL, y BigQuery en Google Cloud.',
        ],
      },
      {
        title: 'Herramientas',
        points: [
          'DevOps con Jenkins y Docker, y observabilidad con Grafana, Datadog y New Relic.',
          'Git, GitHub y Jira, y análisis de datos con Python.',
        ],
      },
    ],
    tags: ['Java', 'Spring Boot', 'ORMs', 'SQL', 'NoSQL', 'BigQuery', 'Node.js', 'React', 'Python', 'Machine learning', 'Jenkins', 'Docker', 'Grafana', 'Datadog', 'New Relic', 'Git', 'GitHub', 'Jira'],
    note: 'Umbral, en Proyectos, es una réplica mínima de este tipo de plataforma, con datos simulados: se puede probar en vivo.',
  },
  {
    id: 'ude',
    title: 'Universidad de la Empresa (UDE)',
    subtitle: 'Ingeniería en Informática, estudiante avanzado',
    period: 'Tercer año',
    duration: '',
    points: [
      'Programación, análisis de algoritmos, ingeniería de software y matemática aplicada.',
      'Obligatorio de Programación 4: arquitectura MVC, DAOs, Factory Method y otros patrones de diseño.',
      'Concurrencia y transaccionalidad en aplicaciones y estructuras de datos.',
      'Varios proyectos de este portfolio nacieron de problemas de la propia facultad.',
    ],
    tags: ['MVC', 'DAO', 'Factory Method', 'Concurrencia', 'Transacciones', 'C++'],
    note: 'La facultad da la teoría; los proyectos la ponen a prueba. TiempoTruco es análisis combinatorio aplicado a un problema real de los estudiantes.',
  },
]

// Proyectos destacados. `ai` = la nota que aparece en el margen (BORRADOR: contá cómo te ayudó de verdad).
export const projects = [
  {
    id: 'umbral',
    name: 'Umbral',
    kind: 'Proyecto propio',
    context: 'Réplica mínima de una plataforma de monitoreo',
    year: '',
    sketch: 'threshold',
    repo: { url: 'https://github.com/Benjamin-Chain/umbral', public: true },
    demo: 'https://benjamin-chain.github.io/umbral/',
    problem:
      'Una versión mínima, con datos simulados, del tipo de plataforma con la que trabajo: monitores que vigilan métricas diarias, detectan desvíos en series de tiempo y generan alertas que el equipo tipifica.',
    learned:
      'Medir un detector y no solo construirlo: con desvíos plantados en los datos se ve cuánto detecta y cuántas falsas alarmas da cada ajuste.',
    how: [
      'Dos métodos: umbral fijo, y media móvil más o menos k desvíos estándar, sin que un pico contamine la línea base.',
      'Los días seguidos fuera de rango se agrupan en una sola alerta, que se tipifica como confirmada o falsa alarma.',
      'Ajuste en vivo: al mover el umbral se recalculan las alertas, la precisión y el recall.',
      'Gráficos en SVG hechos a mano y pruebas de la lógica con Vitest; cada PR pasa por CI y por la revisión de CodeRabbit.',
    ],
    tags: ['React', 'Vite', 'Vitest', 'Estadística'],
    // BORRADOR: ajustalo a cómo lo viviste.
    ai: 'Lo armé conversando con la IA a partir de cómo funciona una plataforma de monitoreo, sin copiar nada de la del trabajo. Las pruebas comprueban que cada monitor detecte los desvíos plantados.',
  },
  {
    id: 'inscripulso',
    name: 'Inscripulso',
    kind: 'Cliente real',
    context: 'Centros Educativos Impulso',
    year: '',
    sketch: 'form',
    // Versión pública con datos ficticios; el original es privado.
    repo: { url: 'https://github.com/Benjamin-Chain/inscripulso-demo', public: true },
    demo: 'https://benjamin-chain.github.io/inscripulso-demo/',
    problem:
      'Sistema web para que los Centros Educativos Impulso gestionen las inscripciones de sus estudiantes: formulario público con validación en tiempo real, panel administrativo y exportación de datos.',
    learned:
      'Cambiar el esquema de una base que ya está en producción sin perder datos: migraciones versionadas y un backup antes de cada una.',
    how: [
      'Roles de usuario (administración y funcionarios) con autenticación por token.',
      'Consulta de inscripciones por cédula; exportación individual a PDF y masiva a Excel o ZIP.',
      'Framework propio de migraciones para MongoDB, con plantilla, scripts interactivos y guía de backup.',
      'Un único servicio: el backend en Express sirve el frontend compilado y se despliega en DigitalOcean App Platform.',
    ],
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'DigitalOcean'],
    ai: 'Me apoyé en la IA para diseñar el flujo de migraciones y escribir la guía de despliegue. Las pruebas contra la base real y las decisiones sobre los datos fueron mías.',
  },
  {
    id: 'mirai',
    name: 'Mirai',
    kind: 'Proyecto personal',
    context: 'Asistente de voz para PC',
    year: '',
    sketch: 'wave',
    repo: { url: 'https://github.com/Benjamin-Chain/Mirai', public: false },
    problem:
      'Un asistente de voz que funciona sin conexión: le decís «Mirai, abrí Chrome» o «Mirai, cerrá Spotify» y abre o cierra aplicaciones de la computadora.',
    learned:
      'Diseñar un pipeline desacoplado: audio, voz a texto, palabra de activación, intención, acción y respuesta hablada son módulos que se cambian por separado.',
    how: [
      'Reconocimiento de voz offline y en streaming con Vosk; respuesta hablada con edge-tts.',
      'Intenciones definidas por reglas en YAML: sumar una aplicación es editar configuración, no código.',
      'Arquitectura de plugins preparada para comandos propios de cada aplicación.',
      'Scripts de instalación para Windows (winget) y Linux o macOS, más un panel web en React.',
    ],
    tags: ['Python', 'Vosk', 'edge-tts', 'YAML', 'React'],
    ai: 'Arranqué sin saber nada de reconocimiento de voz. La IA me sirvió de tutor para entender STT offline y para mantener ARCHITECTURE.md al día mientras el proyecto crecía.',
  },
  {
    id: 'tiempotruco',
    name: 'TiempoTruco',
    kind: 'Facultad',
    context: 'Estudiantes de Ingeniería en Informática, UDE',
    year: '2025',
    sketch: 'calendar',
    repo: { url: 'https://github.com/Benjamin-Chain/TempoTruco', public: true },
    demo: 'https://benjamin-chain.github.io/TempoTruco/',
    problem:
      'Si cursás materias de distintos años en el mismo semestre, los horarios chocan. TiempoTruco genera todas las combinaciones posibles sin superposiciones y las muestra en una grilla semanal.',
    learned:
      'Llevar un problema combinatorio a código: generar combinaciones y descartar las que se superponen comparando días y franjas horarias.',
    how: [
      'Selección de materias por año y semestre, con validación de que sean del mismo semestre.',
      'Detección automática de conflictos y vista semanal de cada combinación válida.',
      'Sin base de datos: el calendario académico 2025 vive en un archivo de datos estático.',
      'Despliegue automático a GitHub Pages con GitHub Actions.',
    ],
    tags: ['React', 'React Router', 'CSS Modules', 'GitHub Actions'],
    ai: 'Usé la IA para discutir cómo generar las combinaciones sin explotar en cantidad. Qué cuenta como choque lo definí yo, con los horarios reales de la facultad.',
  },
  {
    id: 'verano',
    name: 'Pases de verano',
    kind: 'Cliente real',
    context: 'IMPULSO',
    year: '2025',
    sketch: 'ticket',
    // Versión pública con datos ficticios; el original es privado.
    repo: { url: 'https://github.com/Benjamin-Chain/pases-verano-demo', public: true },
    demo: 'https://benjamin-chain.github.io/pases-verano-demo/',
    problem:
      'Registro de pases de verano, numerados del 1 al 550, y de pedidos de remeras por talle y color, usando Excel como base de datos compartida con el equipo.',
    learned:
      'Planificar por versiones con un PLAN.md vivo: primero lo mínimo útil, después importación de Excel y pases extraviados, y ahora la migración a una API.',
    how: [
      'Validación de número de pase único dentro del rango 1 a 550.',
      'Importación y exportación a Excel con estilos: los pases extraviados salen marcados en rojo.',
      'Código modularizado en componentes y utilidades de almacenamiento, Excel y alertas.',
      'Próxima versión: API en Node y Express con PostgreSQL gestionado en DigitalOcean.',
    ],
    tags: ['React', 'Vite', 'ExcelJS', 'SweetAlert2', 'Node.js', 'PostgreSQL'],
    ai: 'El PLAN.md está pensado para trabajar con un agente de IA: tareas chicas, verificables y tachadas a medida que se completan.',
  },
]

export const archive = [
  {
    id: 'poker',
    name: 'Torneo de póker',
    detail:
      'Sistema de consola en C++ para gestionar un torneo nacional: jugadores, partidas y estadísticas, con estructuras de datos y memoria dinámica propias. Hecho con Lucas Volpe para la facultad.',
    tags: ['C++'],
    repo: 'https://github.com/Benjamin-Chain/torneo-poker-cpp',
  },
  {
    id: 'lrmotors',
    name: 'LR Motors',
    detail:
      'App de escritorio en Java Swing con MySQL para una automotora real: registro de clientes y gestión de autos. Mi primer proyecto grande, en 2.º de bachillerato (2022), con 16 años. En 2026 lo rehíce como API REST con Spring Boot, JPA/Hibernate y pruebas contra MySQL. El código público se llama Automotora X.',
    tags: ['Java', 'MySQL', 'Spring Boot'],
    repo: 'https://github.com/Benjamin-Chain/automotora-x-java',
  },
  {
    id: 'gitcommit',
    name: 'Git Commit 2023',
    detail: 'Repositorio sobre inteligencia artificial y el futuro de la programación. Mi interés por aprender con IA arranca acá.',
    tags: ['JavaScript', 'IA'],
  },
]

// Stack con evidencia: cada tecnología dice dónde la usaste.
// Herramientas con ícono (Simple Icons, CC0). `aliases` son otros nombres con los que se las busca:
// no se muestran, van a los datos estructurados de la página para buscadores.
export const stackGroups = [
  {
    id: 'lenguajes',
    title: 'Lenguajes',
    items: [
      { name: 'Java', icon: siOpenjdk, aliases: ['Java SE', 'OpenJDK', 'JDK'] },
      { name: 'JavaScript', icon: siJavascript, aliases: ['JS', 'ECMAScript'] },
      { name: 'Python', icon: siPython, aliases: ['Python 3'] },
      { name: 'C++', icon: siCplusplus, aliases: ['CPP', 'C plus plus'] },
    ],
    evidence:
      'Java con Spring Boot en el trabajo, en el día a día. JavaScript en Node.js y React. Python en el lab del trabajo y en Mirai. C++ en el torneo de póker de la facultad.',
  },
  {
    id: 'backend',
    title: 'Backend',
    items: [
      { name: 'Spring Boot', icon: siSpringboot, aliases: ['Spring', 'SpringBoot', 'Spring Framework'] },
      { name: 'Hibernate', icon: siHibernate, aliases: ['JPA', 'Hibernate ORM', 'ORM'] },
      { name: 'Node.js', icon: siNodedotjs, aliases: ['NodeJS', 'Node'] },
      { name: 'Express', icon: siExpress, aliases: ['Express.js', 'ExpressJS'] },
      { name: 'Mongoose', icon: siMongoose, aliases: ['ODM'] },
    ],
    evidence:
      'Trabajo: Spring Boot y ORMs. Inscripulso: Node.js, Express y Mongoose. LR Motors v2: Spring Boot con JPA/Hibernate.',
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: [
      { name: 'React', icon: siReact, aliases: ['React.js', 'ReactJS'] },
      { name: 'Vite', icon: siVite, aliases: ['Vite.js', 'ViteJS'] },
    ],
    evidence:
      'React en el trabajo, en Inscripulso, TiempoTruco, Pases de verano y el panel web de Mirai. Vite en Pases de verano y en este portfolio.',
  },
  {
    id: 'datos',
    title: 'Datos',
    items: [
      { name: 'MySQL', icon: siMysql, aliases: ['SQL'] },
      { name: 'MongoDB', icon: siMongodb, aliases: ['MongoDB Atlas', 'Mongo', 'NoSQL'] },
      { name: 'BigQuery', icon: siGooglebigquery, aliases: ['Google BigQuery'] },
      { name: 'Google Cloud', icon: siGooglecloud, aliases: ['GCP', 'Google Cloud Platform'] },
    ],
    evidence:
      'Trabajo: SQL, NoSQL y BigQuery en Google Cloud. MongoDB Atlas en Inscripulso y MySQL en LR Motors.',
  },
  {
    id: 'devops',
    title: 'DevOps y observabilidad',
    items: [
      { name: 'Jenkins', icon: siJenkins, aliases: ['CI/CD'] },
      { name: 'Docker', icon: siDocker, aliases: ['Docker Compose', 'contenedores'] },
      { name: 'GitHub Actions', icon: siGithubactions, aliases: ['CI/CD'] },
      { name: 'DigitalOcean', icon: siDigitalocean, aliases: ['DigitalOcean App Platform'] },
      { name: 'Grafana', icon: siGrafana, aliases: ['dashboards'] },
      { name: 'Datadog', icon: siDatadog, aliases: ['APM'] },
      { name: 'New Relic', icon: siNewrelic, aliases: ['NewRelic', 'APM'] },
    ],
    evidence:
      'Trabajo: Jenkins, Docker, Grafana, Datadog y New Relic. Proyectos: Docker, GitHub Actions, GitHub Pages y DigitalOcean App Platform.',
  },
  {
    id: 'equipo',
    title: 'Equipo',
    items: [
      { name: 'Git', icon: siGit, aliases: ['control de versiones'] },
      { name: 'GitHub', icon: siGithub, aliases: [] },
      { name: 'Jira', icon: siJira, aliases: ['Jira Software'] },
    ],
    evidence:
      'Trabajo y proyectos: Git y GitHub, con revisión automática de cada PR en los proyectos. Trabajo: tareas en Jira.',
  },
]

// Lo que no es una herramienta con logo: prácticas, con el lugar donde las apliqué.
export const practices = [
  { name: 'Machine learning y estadística', where: 'Trabajo: detección de anomalías con métodos estadísticos y modelos de machine learning. Umbral: umbral fijo y desvío estándar, medidos con precisión y recall.' },
  { name: 'Concurrencia y transacciones', where: 'Trabajo y facultad: aplicaciones y estructuras de datos concurrentes y transaccionales. LR Motors v2: bloqueo pesimista y optimista para alquileres simultáneos.' },
  { name: 'Patrones de diseño', where: 'Facultad: MVC, DAOs y Factory Method, entre otros, en el obligatorio de Programación 4.' },
  { name: 'IA aplicada', where: 'Trabajo: IA aplicada a la detección. En todo lo demás, asistentes de IA como pair programmer y documentación pensada para agentes.' },
]

export const learningNow =
  'PostgreSQL gestionado en DigitalOcean, para la próxima versión del registro de pases de verano.'
