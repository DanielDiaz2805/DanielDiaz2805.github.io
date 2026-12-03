/**
 * ============================================================
 *  CONTENIDO DEL PORTAFOLIO — ÚNICO ARCHIVO QUE DEBES EDITAR
 * ============================================================
 *
 *  Fuentes: hoja de vida (HojadeVida.pdf) y repositorios públicos de
 *  github.com/DanielDiaz2805. Lo que sigue entre [corchetes] es un dato
 *  que falta confirmar. Cuando una sección quede completa, cambia
 *  `provisional` a `false` para quitar la etiqueta "Contenido provisional".
 */

export type Enlace = { etiqueta: string; url: string };

export type Proyecto = {
  titulo: string;
  resumen: string;
  problema: string;
  solucion: string;
  funcionalidades: string[];
  tecnologias: string[];
  imagen?: string; // ruta en /public, ej. "/proyectos/pmic.webp" (1600×1000 recomendado)
  repo?: string;
  demo?: string;
  destacado?: boolean; // los destacados se muestran a ancho completo
};

export type Hito = {
  tipo: "formacion" | "experiencia" | "certificacion" | "logro";
  titulo: string;
  entidad: string;
  periodo?: string;
  descripcion: string;
  items?: string[];
};

export const perfil = {
  provisional: false,

  nombre: "Daniel",
  apellido: "Diaz Montiel",
  iniciales: "DD",
  titulo: "Ingeniero de Sistemas y desarrollador full stack",
  ubicacion: "Chinú, Córdoba, Colombia",
  zonaHoraria: "UTC−5",

  propuesta:
    "Construyo aplicaciones web y móviles, y las APIs que las conectan: desde la interfaz hasta el servicio que valida, transforma y procesa los datos, con arquitectura clara y manejo de errores pensado desde el inicio.",

  frase: "Un buen sistema no es el que nunca falla, sino el que sabe qué hacer cuando algo falla.",

  disponibilidad: {
    disponible: true,
    texto: "Disponible para nuevas oportunidades",
    detalle: "Desde Chinú, Córdoba, Colombia (UTC−5).",
  },

  email: "danieldiazmontiel05@gmail.com",
  cv: "/cv.pdf",

  redes: {
    github: "https://github.com/DanielDiaz2805",
    linkedin: "https://www.linkedin.com/in/danieldiazmontiel",
    otras: [] as Enlace[],
  },

  githubUsuario: "DanielDiaz2805",
  // Repositorios que aparecen primero en la sección GitHub, en este orden.
  githubFijados: ["hotel-reservas", "vendo_facil", "PMIC", "middleware-hospitalario", "orquestador-microservicios-hospital"],
  // Repositorios que nunca se muestran en el portafolio.
  githubOcultar: ["vida", "gesti-n", "parcial-asesor-academico"],
};

export const sobreMi = {
  provisional: false,
  parrafos: [
    "Soy desarrollador de software y me apasiona convertir ideas y necesidades reales en soluciones tecnológicas. Me especializo en construir aplicaciones web y móviles, participando en todo el proceso de desarrollo: desde el diseño de interfaces y la lógica de negocio hasta la implementación del back-end, las APIs RESTful y la integración de bases de datos.",
    "Me gusta entender los problemas antes de escribir código, analizar diferentes alternativas y encontrar soluciones que sean funcionales, eficientes y fáciles de mantener. Disfruto trabajar con nuevas tecnologías, explorar diferentes enfoques y enfrentar desafíos que me permitan ampliar mis conocimientos y fortalecer mis habilidades.",
    "Creo que desarrollar software va más allá de hacer que algo funcione: se trata de construir soluciones bien pensadas, cuidar los detalles y generar valor para quienes las utilizan.",
  ],
  datos: [
    { valor: "Web y móvil", etiqueta: "full stack con Next.js y Node.js, y apps con Flutter" },
    { valor: "MVC y REST", etiqueta: "arquitectura y APIs aplicadas en cada proyecto" },
    { valor: "Scrum y Kanban", etiqueta: "metodologías ágiles de trabajo" },
  ],
};

/** Combina tu hoja de vida con lo que demuestra el código de tus repositorios. */
export const stack = {
  provisional: false,
  categorias: [
    { nombre: "Lenguajes", items: ["TypeScript", "JavaScript (ES6+)", "Python", "Dart", "HTML5", "CSS3"] },
    { nombre: "Frontend", items: ["React", "Next.js", "Bootstrap", "Tailwind CSS"] },
    { nombre: "Backend y APIs", items: ["Node.js", "Flask", "FastAPI", "APIs RESTful", "Autenticación JWT"] },
    { nombre: "Móvil", items: ["Flutter"] },
    { nombre: "Bases de datos", items: ["MongoDB", "Firebase", "SQLite"] },
    {
      nombre: "Herramientas y prácticas",
      items: ["Git y GitHub", "Docker", "n8n", "Vercel", "Cloudinary", "Excel", "Arquitectura MVC", "Microservicios", "Scrum y Kanban", "Depuración y documentación"],
    },
  ],
};

export const proyectos: { provisional: boolean; items: Proyecto[] } = {
  provisional: false,
  items: [
    {
      destacado: true,
      titulo: "Sistema de reservas y administración para hoteles",
      resumen:
        "Proyecto en producción. Aplicación web completa para hoteles pequeños: el huésped reserva con disponibilidad real y el hotel lo administra todo desde un panel propio.",
      problema:
        "Muchos hoteles pequeños reciben las reservas por WhatsApp y las anotan en un cuaderno o en Excel: hay reservas dobles cuando dos personas piden la misma habitación, mensajes que se pierden y horas de ida y vuelta para confirmar.",
      solucion:
        "Cada noche reservada es un documento con un índice único sobre (habitación, fecha), así que MongoDB rechaza una reserva doble aunque dos personas reserven al mismo tiempo. WhatsApp sigue siendo el canal de confirmación, pero ordenado, con los datos ya escritos, y todo el sitio se edita desde un panel.",
      funcionalidades: [
        "Buscador de disponibilidad por fechas con el total de la estadía, calculado en el servidor",
        "Panel del hotel: reservas con búsqueda y filtros, historial de cambios, notas internas, check-in y check-out",
        "Reservas manuales y modificación de fechas o habitación sin dejar huecos ni reservas dobles",
        "Calendario de ocupación con bloqueo de fechas por mantenimiento o uso propio",
        "Habitaciones con fotos: subida firmada directo a Cloudinary, con vista previa de cómo las verá el huésped",
        "Nombre, WhatsApp, horarios y textos editables desde el panel, para reutilizarlo en otro hotel sin tocar código",
        "Sesión en cookie HttpOnly, bloqueo temporal tras intentos fallidos y cierre de otras sesiones al cambiar la contraseña",
      ],
      tecnologias: ["Next.js 15", "React 19", "TypeScript", "MongoDB", "Mongoose", "Zod", "JWT", "Cloudinary", "Tailwind CSS", "Vercel"],
      // Cuando guardes la captura en public/proyectos/hotel-reservas.png, quita las barras de la siguiente línea
      imagen: "/hotel-reservas.png",
      repo: "https://github.com/DanielDiaz2805/hotel-reservas",
      demo: "https://hotel-reservas-dun.vercel.app",
    },
    {
      destacado: true,
      titulo: "Vendo Fácil: app móvil para vendedoras por catálogo",
      resumen:
        "Proyecto propio, en piloto con una vendedora real. App en Flutter que reemplaza el cuaderno de quien vende Natura, Yanbal, Ésika u otras marcas: clientas, pedidos por campaña, cobros por WhatsApp y ganancias, sin internet.",
      problema:
        "Las vendedoras por catálogo fían y venden a cuotas, juntan pedidos que llegan por chat y en persona, y antes de cada cierre tienen que sumarlo todo a mano. Se les olvida quién pagó qué y no saben cuánto ganan de verdad.",
      solucion:
        "Una app que se entiende como su cuaderno pero hace las cuentas sola: el saldo de cada clienta es lo pedido menos lo abonado, la lista para la marca sale sumada por producto y el estado de cuenta se envía por WhatsApp con un enlace wa.me, sin pagar la API de WhatsApp Business. Funciona sin señal porque todo vive en el teléfono.",
      funcionalidades: [
        "Pedidos por campaña con autocompletado de productos, últimos precios, ganancia y margen en vivo, y aviso si se vende a pérdida",
        "Lista de lo que hay que pedirle a la marca, consolidada por producto y lista para copiar, con estados abierta, pedida y entregada",
        "Estado de cuenta por WhatsApp en un toque y registro de abonos con atajos de pago total o parcial",
        "Recordatorios de recompra: si un producto se acaba en 30 a 90 días, la app avisa cuándo ofrecerlo y redacta el mensaje",
        "Inicio con lo que hay por cobrar, ventas y ganancia del mes, y cierres próximos con semáforo de urgencia",
        "Estado sin paquetes externos (ChangeNotifier e InheritedNotifier), montos en enteros y pruebas de los cálculos",
        "Demo web publicada en GitHub Pages con GitHub Actions en cada push",
      ],
      tecnologias: ["Flutter", "Dart", "Material 3", "shared_preferences", "url_launcher", "GitHub Actions", "GitHub Pages"],
      imagen: "/vendo-facil.png",
      repo: "https://github.com/DanielDiaz2805/vendo_facil",
      demo: "https://danieldiaz2805.github.io/vendo_facil/",
    },
    {
      destacado: true,
      titulo: "Automatización de prácticas profesionales y afiliación a la ARL",
      resumen:
        "Proyecto académico en equipo, listo para piloto. Tres flujos de n8n que automatizan la afiliación a la ARL y las cartas de presentación de los practicantes de Ingeniería de Sistemas de CECAR.",
      problema:
        "Los estudiantes escribían sus datos en un documento compartido sin control de acceso, y la coordinadora los volvía a digitar en una plantilla de 37 columnas codificadas para la ARL y redactaba cada carta por separado: unos 33 minutos por estudiante.",
      solucion:
        "El estudiante se identifica con su cédula y un código de un solo uso enviado a su correo institucional, y sus datos se validan antes de guardarse. Con un clic se genera el archivo oficial de la ARL y las cartas en PDF, y todo envío queda como borrador para revisión humana. Se descartó la IA a propósito: la carta es un formato fijo y no había por qué enviar datos personales a un tercero.",
      funcionalidades: [
        "Verificación de identidad con código de 6 dígitos que vence en 10 minutos y se invalida al usarse",
        "Formulario por pasos con validación de EPS, municipio, edad y documento antes de guardar",
        "Generación del lote de afiliación en el formato oficial de 37 columnas a partir de una plantilla",
        "Cartas de presentación F-PS-149 en PDF con los datos del convenio y el tutor",
        "Bitácora de cada acción y estado por estudiante en Google Sheets",
        "Despliegue con Docker Compose y Caddy, con manual técnico de instalación y operación",
        "Modelado AS-IS/TO-BE en BPMN, 13 casos de prueba aprobados y ROI proyectado de 101 % desde el segundo año",
      ],
      tecnologias: ["n8n", "Google Sheets", "Gmail", "Google Drive", "Google Docs", "JavaScript", "Docker", "Caddy", "BPMN"],
      imagen: "/automatizacion-practicas.png",
    },
    {
      titulo: "PMIC: procesamiento masivo de imágenes",
      resumen: "Proyecto académico. Plataforma que descarga, redimensiona, convierte y marca con agua lotes de imágenes de forma concurrente.",
      problema:
        "Procesar decenas de imágenes una por una es lento, y cuando algo falla a mitad del lote no queda claro en qué paso ni con qué archivo.",
      solucion:
        "Un pipeline productor-consumidor de cuatro etapas conectadas por colas, cada una con workers configurables. La API lanza el pipeline en un hilo aparte para responder de inmediato, y cada etapa registra tiempos y errores en SQLite.",
      funcionalidades: [
        "Hasta 50 URLs por proceso, con validación de entrada mediante Pydantic",
        "Entre 1 y 10 workers configurables por etapa: descarga, redimensión, conversión y marca de agua",
        "Seguimiento del estado: en proceso, completado, completado con errores o fallido",
        "Métricas por etapa y metadatos de cada imagen guardados en SQLite con acceso thread-safe",
        "Dashboard en React para lanzar procesos y ver su avance",
      ],
      tecnologias: ["Python", "FastAPI", "Pillow", "SQLite", "React", "Vite", "Tailwind CSS"],
      repo: "https://github.com/DanielDiaz2805/PMIC",
    },
    {
      titulo: "Middleware hospitalario con JWT",
      resumen: "Proyecto académico. Intermediario REST entre el área de admisiones y cuatro sistemas del hospital.",
      problema:
        "Cada sistema del hospital (laboratorio, facturación, farmacia y radiología) espera los datos en un formato distinto, y no cualquiera debería poder enviarles solicitudes.",
      solucion:
        "Un middleware que verifica el token JWT, valida los campos, transforma la solicitud al formato de cada destino y la enruta, aplicando reglas de negocio como exigir autorización en farmacia cuando la cantidad supera 30 unidades.",
      funcionalidades: [
        "Autenticación con JWT y expiración configurable",
        "Validación de tipos y respuestas de error uniformes que indican la causa",
        "Destinos tolerantes a mayúsculas y tildes",
      ],
      tecnologias: ["Python", "Flask", "PyJWT", "Gunicorn", "REST"],
      repo: "https://github.com/DanielDiaz2805/middleware-hospitalario",
    },
    {
      titulo: "Microservicios hospitalarios y orquestador",
      resumen: "Proyecto académico. Seis microservicios independientes y un orquestador que los integra.",
      problema:
        "Una consulta de atención necesita información de varios servicios a la vez, y si uno no responde, la petición completa no debería quedarse colgada.",
      solucion:
        "Microservicios para pacientes, citas, laboratorio, facturación, farmacia y notificaciones, cada uno con endpoint de salud, y un orquestador que los consulta con tiempo de espera y traduce cada fallo a un error claro (502, 504 o 404).",
      funcionalidades: [
        "Endpoints REST de lectura y creación en cada servicio",
        "Orquestador configurable por variables de entorno",
      ],
      tecnologias: ["Python", "Flask", "Requests", "Gunicorn", "Microservicios"],
      repo: "https://github.com/DanielDiaz2805/orquestador-microservicios-hospital",
    },
  ],
};

export const trayectoria: { provisional: boolean; items: Hito[] } = {
  provisional: false,
  items: [
    {
      tipo: "experiencia",
      titulo: "Practicante profesional de Ingeniería de Sistemas",
      entidad: "Alcaldía de Chinú, Córdoba. Área de Planeación",
      periodo: "Agosto — noviembre 2026",
      descripcion:
        "Unifiqué con Python y Excel las bases de datos de estratificación socioeconómica del municipio, y automaticé procesos del área de Planeación, entre ellos la expedición de certificaciones.",
    },
    {
      tipo: "formacion",
      titulo: "Ingeniería de Sistemas",
      entidad: "Corporación Universitaria del Caribe (CECAR), Sincelejo, Sucre",
      periodo: "2021 — 2027",
      descripcion:
        "Formación en desarrollo de software front-end y back-end, aplicaciones web y móviles, arquitectura MVC, integración de sistemas y metodologías ágiles.",
    },
    {
      tipo: "certificacion",
      titulo: "Formación complementaria",
      entidad: "Udemy, Capacítate para el Empleo, Coursera y Gobernación de Sucre",
      descripcion: "Cursos realizados:",
      items: [
        "Desarrollador web full stack (Udemy)",
        "Desarrollador de aplicaciones (Gobernación de Sucre y ParqueSoft)",
        "Programador orientado a objetos (Capacítate para el Empleo)",
        "Paradigma de programación orientado a objetos (Capacítate para el Empleo)",
        "Seguridad y privacidad en el manejo de información, regulación (Capacítate para el Empleo)",
        "Fundamentos de finanzas empresariales (Coursera y Universidad de los Andes)",
      ],
    },
  ],
};

export const servicios = {
  provisional: false,
  items: [
    {
      titulo: "Aplicaciones web full stack",
      descripcion: "Interfaces con React, Next.js o Bootstrap conectadas a un back-end en Node.js o Python, desde la maqueta hasta el despliegue.",
    },
    {
      titulo: "APIs e integración de sistemas",
      descripcion: "APIs RESTful con validación y autenticación JWT, middleware y orquestadores que hacen hablar a sistemas distintos.",
    },
    {
      titulo: "Aplicaciones móviles",
      descripcion: "Apps multiplataforma con Flutter, conectadas a Firebase o a una API propia.",
    },
    {
      titulo: "Bases de datos",
      descripcion: "Modelado y persistencia con MongoDB, Firebase y SQLite, según lo que necesite cada proyecto.",
    },
  ],
};

export const seo = {
  descripcion:
    "Daniel Diaz Montiel, Ingeniero de Sistemas y desarrollador full stack en Colombia. Aplicaciones web y móviles, APIs RESTful e integración de sistemas.",
  palabrasClave: [
    "Daniel Diaz Montiel",
    "Ingeniero de Sistemas",
    "Desarrollador Full Stack",
    "Desarrollador web Colombia",
    "APIs RESTful",
    "Flutter",
    "Next.js",
    "TypeScript",
    "MongoDB",
    "Python",
  ],
};

/** Utilidad: detecta si un texto sigue siendo provisional. */
export const esProvisional = (texto: string) => /\[.*\]/.test(texto);
