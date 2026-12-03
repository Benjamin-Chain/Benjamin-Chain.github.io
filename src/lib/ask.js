// Asistente local de "Preguntale a este portfolio".
// No usa ningún modelo ni API: compara palabras clave de la pregunta
// con intenciones definidas acá y arma la respuesta desde profile.js.

import { profile } from '../data/profile'

const normalize = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9+#.\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const contactLine = () => {
  const { github, linkedin, email } = profile.links
  const parts = []
  if (email) parts.push(`correo: ${email}`)
  parts.push(`GitHub: ${github.replace('https://', '')}`)
  if (linkedin) parts.push(`LinkedIn: ${linkedin.replace('https://', '').replace('www.', '')}`)
  return parts.join('. ')
}

// Las intenciones específicas van primero: en caso de empate, gana la que aparece antes.
// `weight` 2 = tema específico, 1 = tema general.
const intents = [
  {
    id: 'ia',
    weight: 2,
    keys: ['ia', 'inteligencia', 'artificial', 'aprend', 'claude', 'chatgpt', 'gpt', 'copilot', 'llm', 'prompt', 'agente', 'metodo'],
    answer: () =>
      'La IA es su principal herramienta de aprendizaje. Trabaja en un ciclo corto: pregunta para entender el problema, prototipa rápido, verifica todo lo que la IA propone y deja el resultado por escrito. Delegar el código repetitivo le deja tiempo para lo que no delega: entender y decidir. En el trabajo, además, la IA es parte del producto: predicción de fraude con agentes de IA.',
    actions: [{ label: 'Ver cómo aprende', href: '#metodo' }],
  },
  {
    id: 'backend',
    weight: 2,
    keys: ['backend', 'back end', 'api', 'base de datos', 'mongo', 'servidor', 'express', 'node', 'inscrip', 'migracion'],
    answer: () =>
      'El ejemplo más completo es Inscripulso, un sistema de inscripciones para los Centros Educativos Impulso: React en el frontend; Node.js, Express y MongoDB Atlas en el backend; roles de usuario, exportación a PDF y Excel, migraciones versionadas y despliegue en DigitalOcean. En el trabajo, su backend es Java con Spring Boot. Inscripulso tiene una demo en vivo con datos ficticios.',
    actions: [{ label: 'Ver proyectos con Node.js', href: '#proyectos', filter: 'Node.js' }],
  },
  {
    id: 'python',
    weight: 2,
    keys: ['python', 'voz', 'mirai', 'audio', 'vosk', 'asistente de voz'],
    answer: () =>
      'Mirai es su asistente de voz offline, hecho en Python: reconoce comandos con Vosk, responde con edge-tts y abre o cierra aplicaciones de la PC. Las intenciones se configuran en YAML y tiene una arquitectura de plugins lista para crecer.',
    actions: [{ label: 'Ver Mirai', href: '#p-mirai' }],
  },
  {
    id: 'horarios',
    weight: 2,
    keys: ['horario', 'tiempotruco', 'tempotruco', 'combinacion', 'calendario'],
    answer: () =>
      'TiempoTruco genera todas las combinaciones de horarios sin choques para estudiantes de Ingeniería en Informática de la UDE que cursan materias de distintos años. Está hecho en React y el código es público en GitHub.',
    actions: [{ label: 'Ver TiempoTruco', href: '#p-tiempotruco' }],
  },
  {
    id: 'verano',
    weight: 2,
    keys: ['verano', 'excel', 'pase', 'remera', 'impulso'],
    answer: () =>
      'Para IMPULSO armó una app en React y Vite que registra pases de verano y pedidos de remeras, con importación y exportación a Excel. La próxima versión pasa a una API en Node con PostgreSQL.',
    actions: [{ label: 'Ver Pases de verano', href: '#p-verano' }],
  },
  {
    id: 'cpp',
    weight: 2,
    keys: ['c++', 'cpp', 'poker', 'torneo'],
    answer: () =>
      'En la facultad hizo, junto a Lucas Volpe, un sistema de consola en C++ para gestionar un torneo nacional de póker, con estructuras de datos y manejo de memoria dinámica propios.',
    actions: [{ label: 'Ver archivo', href: '#archivo' }],
  },
  {
    id: 'estudios',
    weight: 2,
    keys: ['estudi', 'universidad', 'facultad', 'ude', 'carrera', 'ingenieria', 'titulo', 'formacion'],
    answer: () =>
      'Es estudiante avanzado de Ingeniería en Informática en la Universidad de la Empresa (UDE), en tercer año. En Programación 4 aplicó MVC, DAOs y Factory Method, y trabajó con concurrencia y transaccionalidad. Varios de sus proyectos salieron de problemas de la propia facultad, como TiempoTruco.',
    actions: [{ label: 'Ver formación', href: '#experiencia' }],
  },
  {
    id: 'contacto',
    weight: 2,
    keys: ['contact', 'email', 'mail', 'correo', 'linkedin', 'hablar', 'contratar', 'entrevista', 'escribir'],
    answer: () => `La forma más directa: ${contactLine()}.`,
    actions: [{ label: 'Ir a contacto', href: '#contacto' }],
  },
  {
    id: 'demos',
    weight: 2,
    keys: ['demo', 'probar', 'en vivo', 'codigo', 'repositorio', 'repo'],
    answer: () =>
      'Hay demos en vivo de Inscripulso, Pases de verano y TiempoTruco, con datos ficticios, y el código de esos proyectos, del torneo de póker y de LR Motors está público en GitHub. Los enlaces están en cada proyecto.',
    actions: [{ label: 'Ver proyectos', href: '#proyectos' }],
  },
  {
    id: 'patrones',
    weight: 2,
    keys: ['patron', 'mvc', 'dao', 'factory', 'diseno', 'concurren', 'transacc', 'hilo', 'thread'],
    answer: () =>
      'En la facultad, en el obligatorio de Programación 4, aplicó arquitectura MVC, DAOs, Factory Method y otros patrones de diseño. Tanto en la facultad como en el trabajo maneja concurrencia y transaccionalidad en aplicaciones y estructuras de datos.',
    actions: [{ label: 'Ver formación', href: '#experiencia' }],
  },
  {
    id: 'stack',
    weight: 2,
    keys: ['stack', 'sql', 'nosql', 'bigquery', 'google', 'gcp', 'cloud', 'jenkins', 'docker', 'git', 'jira', 'grafana', 'datadog', 'new relic', 'newrelic', 'relic', 'devops', 'metrica', 'observabilidad', 'tecnolog', 'lenguaj', 'herramient', 'java', 'spring', 'react', 'frontend', 'orm', 'sabe'],
    answer: () =>
      'En el trabajo: Java con Spring Boot y ORMs, SQL, NoSQL y BigQuery, Node.js, React y Python, modelos de machine learning y agentes de IA, Jenkins, Docker, Grafana, Datadog y New Relic, Git, GitHub y Jira, y notificaciones por JSM, correo y Slack. En la facultad y en proyectos propios: patrones como MVC, DAO y Factory Method, Express, MongoDB, Vite, Vosk y C++. Ahora está aprendiendo PostgreSQL gestionado.',
    actions: [{ label: 'Ver stack con evidencia', href: '#stack' }],
  },
  {
    id: 'trabajo',
    weight: 2,
    keys: ['trabajo', 'trabaja', 'empresa', 'corpo', 'laboral', 'rol', 'puesto', 'experiencia', 'fraude', 'alerta', 'monitor', 'ml', 'machine', 'modelo', 'estadistic', 'notificacion', 'slack', 'jsm', 'opsgenie', 'backoffice', 'lab'],
    answer: () =>
      'Trabaja hace dos años y medio en una corporación, en monitoreo y predicción de fraude interno: modelos de machine learning, análisis combinatorios con estadística fija y con otras técnicas como la distribución normal, agrupamiento de alertas y agentes de IA junto a un equipo de analistas. Además: notificaciones por JSM, correo y Slack, un backoffice de monitores, concurrencia y transaccionalidad, SQL, NoSQL y BigQuery, Jenkins, Docker, Grafana, Datadog y New Relic, Git, GitHub y Jira, y el lab en Python.',
    actions: [{ label: 'Ver experiencia', href: '#experiencia' }],
  },
  {
    id: 'proyectos',
    weight: 1,
    keys: ['proyecto', 'portfolio', 'mostrame', 'hizo', 'hecho', 'trabajos', 'ejemplo'],
    answer: () =>
      'Tiene proyectos para clientes reales (Inscripulso y el registro de pases de verano de IMPULSO), uno personal (Mirai, un asistente de voz) y varios de la facultad, como TiempoTruco y un torneo de póker en C++. Inscripulso, Pases de verano y TiempoTruco tienen demo en vivo, y el código está en GitHub.',
    actions: [{ label: 'Ver proyectos', href: '#proyectos' }],
  },
  {
    id: 'intro',
    weight: 1,
    keys: ['quien', 'sos', 'presenta', 'benja', 'benjamin', 'resumen', 'perfil', 'hola'],
    answer: () =>
      `${profile.name} es desarrollador de software en una corporación desde hace dos años y medio, en sistemas de monitoreo de fraude, y es estudiante avanzado de Ingeniería en Informática en la UDE, en tercer año. Trabaja con Java y Spring Boot, Node.js, React y Python. Aprende conversando con la IA para entender rápido, y después verifica por su cuenta.`,
    actions: [{ label: 'Ver experiencia', href: '#experiencia' }],
  },
]

const fallback = {
  id: 'fallback',
  text: 'Eso no está escrito en este portfolio. Probá preguntar por su experiencia, sus proyectos, su stack, cómo usa la IA o cómo contactarlo.',
  actions: [],
}

export function answer(question) {
  const q = ` ${normalize(question)}`
  let best = null
  let bestScore = 0
  for (const intent of intents) {
    const hits = intent.keys.filter((k) => new RegExp(`\\s${escapeRegExp(k)}`).test(q)).length
    const score = hits * intent.weight
    if (score > bestScore) {
      best = intent
      bestScore = score
    }
  }
  if (!best) return fallback
  return { id: best.id, text: best.answer(), actions: best.actions }
}

export const suggestions = [
  '¿Quién es Benja?',
  '¿Qué hace en su trabajo?',
  '¿Cómo usa la IA para aprender?',
  'Mostrame un proyecto con backend',
  '¿Con qué stack trabaja?',
  '¿Cómo lo contacto?',
]
