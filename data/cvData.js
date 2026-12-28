// ─────────────────────────────────────────────────────────────
//  CV DE EDDER LEARCI MORA PONCE
//  Este es el ÚNICO archivo que necesitas editar.
//  La página web, el PDF y la imagen para compartir se arman con
//  estos datos: cambia algo aquí y se actualiza en los tres.
//
//  · Para agregar un puesto: copia un bloque completo de "experience".
//  · Para agregar una habilidad: agrégala en "skillGroups" con un "id"
//    nuevo y pon ese id en "skills" de los logros donde la aplicaste.
//  · Para ocultar la foto: photo: null
// ─────────────────────────────────────────────────────────────

export const cvData = {
  updated: "Diciembre de 2026",

  name: "Edder Learci Mora Ponce",
  firstName: "Edder Learci",
  lastName: "Mora Ponce",
  headline: "Especialista en automatización de procesos y análisis de datos",
  roles: [
    "Automatización de procesos",
    "Análisis de datos y MIS",
    "Python · SAS · SQL · VBA",
    "Desarrollo web y de apps",
  ],
  location: "Nezahualcóyotl, Estado de México",
  photo: "/cv/edder-mora.jpg",

  contact: {
    email: "contacto@learcinet.com",
    phone: "55 1368 1451",
    phoneLink: "+525513681451",
    whatsapp:
      "https://wa.me/525513681451?text=Hola%20Edder,%20vi%20tu%20CV%20en%20l%C3%ADnea%20y%20me%20gustar%C3%ADa%20platicar%20contigo.",
    website: "learcinet.com",
    linkedin: "", // Pega aquí la dirección completa de tu perfil y aparecerá sola.
  },

  profile:
    "Más de 18 años en banca y servicios financieros transformando procesos manuales en soluciones automatizadas, validaciones y dashboards que mejoran la calidad de la información y la toma de decisiones. Combino experiencia sólida en SAS, SQL, Python y VBA y en control interno (ARCM, EUC, REDECO) con el desarrollo de productos digitales propios: una plataforma web por suscripción y una app Android publicada en Google Play. Integro la programación asistida por IA para desarrollar, revisar y mejorar código.",

  metrics: [
    { prefix: "+", value: 18, suffix: "", label: "años en banca y análisis de datos" },
    { prefix: "-", value: 80, suffix: "%", label: "horas-hombre en procesos automatizados" },
    { prefix: "", value: 85, suffix: "%", label: "de las EUC de Recovery remediadas" },
    { prefix: "-", value: 75, suffix: "%", label: "registros desactualizados en reporte crediticio" },
  ],

  // "isNew: true" muestra la etiqueta "Reciente" en la página.
  skillGroups: [
    {
      title: "Datos y análisis",
      skills: [
        { id: "python", name: "Python" },
        { id: "jupyter", name: "Jupyter Notebook" },
        { id: "sas", name: "SAS" },
        { id: "sql", name: "SQL" },
        { id: "powerbi", name: "Power BI (básico)" },
        { id: "dashboards", name: "Dashboards y KPI" },
        { id: "calidad", name: "Calidad de datos" },
      ],
    },
    {
      title: "Automatización",
      skills: [
        { id: "vba", name: "VBA y macros" },
        { id: "excel", name: "Excel avanzado" },
        { id: "access", name: "Access avanzado" },
        { id: "outlook", name: "Integración con Outlook" },
        { id: "ia", name: "Programación asistida por IA", isNew: true },
      ],
    },
    {
      title: "Desarrollo web y de apps",
      skills: [
        { id: "react", name: "Next.js y React", isNew: true },
        { id: "web", name: "HTML5 · CSS3 · JavaScript" },
        { id: "android", name: "Publicación en Google Play", isNew: true },
        { id: "stripe", name: "Stripe: suscripciones y webhooks", isNew: true },
        { id: "git", name: "Git y GitHub", isNew: true },
        { id: "seo", name: "SEO técnico y diseño responsivo", isNew: true },
        { id: "php", name: "PHP · MySQL · ASP.NET · Java" },
      ],
    },
    {
      title: "Control y gestión",
      skills: [
        { id: "control", name: "Control interno: ARCM y EUC" },
        { id: "redeco", name: "REDECO / Condusef" },
        { id: "liderazgo", name: "Liderazgo de equipos" },
        { id: "producto", name: "Gestión de producto digital", isNew: true },
        { id: "visio", name: "Procedimientos y diagramas en Visio" },
      ],
    },
  ],

  tools: "Office 365 · PowerPoint · Visual Studio Code · CorelDRAW · Windows · macOS · Linux",

  projects: [
    {
      name: "LearciNet Workspace",
      kind: "Plataforma web por suscripción",
      description:
        "Producto propio con Smart Mail y Smart Mail Enterprise para enviar campañas de correo. Incluye cobro recurrente en producción, periodo de prueba, códigos de cortesía y acceso por usuario.",
      tags: ["Stripe", "Webhooks", "GitHub", "IA"],
      skills: ["stripe", "git", "ia", "producto"],
      href: "https://learcinet.com/workspace",
      linkLabel: "Ver producto",
    },
    {
      name: "Rodadas Mexas",
      kind: "App Android en Google Play",
      description:
        "App para la comunidad motociclista de México: rodadas con mapa en vivo, botón SOS, alertas viales, talleres y compraventa. La llevé de la idea a la prueba cerrada y a su publicación.",
      tags: ["Android", "Google Play", "Producto", "IA"],
      skills: ["android", "ia", "producto"],
      href: "https://play.google.com/store/apps/details?id=com.learcinet.rodadasmexas",
      linkLabel: "Ver en Google Play",
    },
    {
      name: "learcinet.com",
      kind: "Sitio web y este CV",
      description:
        "Sitio propio con catálogo, formulario de contacto y páginas de producto. Este CV vive en el mismo proyecto: la página y el PDF se generan con los mismos datos.",
      tags: ["Next.js", "React", "SEO", "GitHub"],
      skills: ["react", "web", "git", "seo", "ia"],
      href: "https://learcinet.com",
      linkLabel: "Visitar sitio",
    },
  ],

  experience: [
    {
      role: "Analista MIS | Datos y Automatización",
      company: "Mercedes-Benz Mobility México",
      detail: "vía Mastersys",
      period: "2026 – Actualidad",
      achievements: [
        { title: "Indicadores ejecutivos", text: "Seguimiento de indicadores operativos de negocio, cobranza y contact center (ASA, AHT y nivel de servicio) para apoyar la toma de decisiones.", skills: ["dashboards"] },
        { title: "Calidad de información crediticia", text: "Validación y conciliación de datos de personas físicas y morales con SAS y Python en Jupyter Notebook; reduje más de 75% los registros desactualizados entre mayo y octubre de 2026.", skills: ["sas", "python", "jupyter", "calidad"] },
        { title: "SENTINELA", text: "Herramienta de prevalidación en VBA y Python que revisa layouts, detecta duplicidades y valida fechas, códigos postales, RFC y consistencia de saldos antes del reporte crediticio.", skills: ["vba", "python", "calidad", "ia"] },
        { title: "Domiciliaciones bancarias", text: "Solución en Python, Jupyter Notebook y VBA que consolida archivos TXT, clasifica operaciones, identifica motivos de rechazo y genera indicadores y dashboards.", skills: ["python", "jupyter", "vba", "dashboards", "ia"] },
        { title: "Seguimiento de cartera", text: "Aplicaciones en Excel y Access con VBA y conexión a bases de datos para consultar contratos, dar seguimiento a la mora y conciliar pagos.", skills: ["excel", "access", "vba", "sql"] },
        { title: "Análisis de pagos y saldos", text: "Procesamiento con SAS para reconstruir bitácoras de pagos, identificar diferencias y apoyar la revisión de saldos e intereses moratorios.", skills: ["sas"] },
        { title: "Control y trazabilidad", text: "Validaciones de integridad, reportes de inconsistencias y controles de acceso para reducir errores en información financiera.", skills: ["calidad", "control"] },
        { title: "Comunicaciones de cobranza", text: "Envío masivo de correos con VBA e integración con Outlook para clientes y dealers con mora de 15 a más de 180 días.", skills: ["vba", "outlook", "ia"] },
      ],
    },
    {
      role: "Coordinador MIS | Data Analytics",
      company: "Grupo Salinas",
      detail: "Ciudad de México",
      period: "nov. 2025 – mar. 2026",
      achievements: [
        { title: "KPI de call center", text: "Dashboards para Elektra, Italika y otras unidades, con seguimiento a productividad y eficiencia operativa.", skills: ["dashboards"] },
        { title: "Automatización de reportes", text: "Reportes operativos y ejecutivos automatizados con Excel avanzado y VBA.", skills: ["excel", "vba"] },
        { title: "Análisis de campañas", text: "Análisis de grandes volúmenes de datos de distintas bases para evaluar el desempeño de campañas y operaciones.", skills: ["dashboards"] },
      ],
    },
    {
      role: "Gerente · Estrategia y Operación",
      company: "Citibanamex",
      detail: "Unsecured Recovery · CDMX",
      period: "2023 – 2025",
      achievements: [
        { title: "Productividad en recuperación", text: "Dashboards de recuperación de tarjetas de crédito, incluidos los segmentos VIP y ACRE.", skills: ["dashboards"] },
        { title: "Cargos manuales", text: "Automatización con VBA que amplió el alcance de contacto con clientes y mejoró la recuperación de cartera.", skills: ["vba"] },
        { title: "Seguimiento del equipo", text: "Herramienta de KPI de productividad que dio estabilidad a las actividades y permitió detectar fallas comunes de forma temprana.", skills: ["dashboards"] },
        { title: "Entrega de información", text: "Optimización de procesos conforme a las políticas internas y los controles del marco ARCM.", skills: ["control"] },
      ],
    },
    {
      role: "Gerente · Control y Fallecidos",
      company: "Citibanamex",
      detail: "Recovery · CDMX",
      period: "2021 – 2023",
      achievements: [
        { title: "Gobierno de EUC", text: "Administración de altas, bajas y atestaciones de herramientas EUC. Remedié el 85% de las EUC de Recovery y mitigué riesgos de error humano y dependencia de una sola persona.", skills: ["control", "excel", "access"] },
        { title: "Dashboard de controles", text: "Tablero ejecutivo de controles, bajas y hallazgos de EUC, usado por las áreas de gobierno para decisiones y cumplimiento.", skills: ["dashboards", "control"] },
        { title: "Procedimientos del área", text: "Lideré el 98% de los instructivos y procedimientos, con diagramas de flujo en Visio.", skills: ["visio", "control"] },
        { title: "Cédulas MBM", text: "Herramienta en Access y VBA que genera cédulas en PDF para las siete agencias de Recovery.", skills: ["access", "vba"] },
        { title: "Capacity operativo", text: "Herramienta en Access con VBA y conexiones DSN que reunió actividades de control en una sola plataforma.", skills: ["access", "vba"] },
        { title: "Cumplimiento y auditoría", text: "Testing de controles ARCM, validación de reportes REDECO (Condusef) y resguardo de evidencia para auditorías.", skills: ["control", "redeco"] },
        { title: "Equipo", text: "Lideré un equipo de cinco colaboradores.", skills: ["liderazgo"] },
      ],
    },
    {
      // Para agregar proyectos: { title: "...", text: "...", skills: ["vba"] },
      role: "Profesional independiente (freelance)",
      company: "Por cuenta propia",
      detail: "",
      period: "2019 – 2021",
      achievements: [],
    },
    {
      role: "Campañas de crédito · Data Analytics",
      company: "Citibanamex",
      detail: "CDMX",
      period: "2016 – 2019",
      achievements: [
        { title: "Segmentación de clientes", text: "Extracción y análisis de bases con SAS para campañas de crédito hipotecario, crédito personal, tarjetas y seguros.", skills: ["sas"] },
        { title: "Perfilamiento", text: "Perfilamiento de bases para campañas de tarjetas, con mejora en la segmentación y la tasa de respuesta.", skills: ["sas"] },
        { title: "Incentivos y ventas", text: "Cálculo de puntos para el pago de incentivos, reportes de ventas y coordinación de campañas de distintos portafolios.", skills: ["dashboards"] },
      ],
    },
    {
      role: "Soporte a la Operación · Programación de macros",
      company: "Citibanamex",
      detail: "CDMX",
      period: "2012 – 2016",
      achievements: [
        { title: "Automatización de crédito", text: "Procesos de Tarjetas, Crédito Hipotecario, Personal y PyMEs con hasta 80% menos horas-hombre y consumo de recursos físicos.", skills: ["vba", "excel"] },
        { title: "Soporte y respaldo", text: "Soporte técnico a equipos, sistemas y bases de datos, y administración de la digitalización y el respaldo de información.", skills: [] },
      ],
    },
    {
      role: "MIS Dictaminación",
      company: "Citibanamex",
      detail: "CDMX",
      period: "2007 – 2012",
      achievements: [
        { title: "Reportes desde SQL", text: "Extracción de información de la base Datoteca para reportes analíticos y operativos.", skills: ["sql"] },
        { title: "Indicadores PyMEs", text: "Diseño de indicadores clave de desempeño y automatización de reportes gerenciales.", skills: ["dashboards"] },
        { title: "Bases de datos", text: "Automatización de la base principal y programación de bases para Recepción, Dictaminación, Control de Calidad y Consulta de Saldos.", skills: [] },
      ],
    },
    {
      role: "Crédito Hipotecario · Portal de indicadores",
      company: "Citibanamex",
      detail: "CDMX",
      period: "2006 – 2007",
      achievements: [
        { title: "Portal web", text: "Diseño y desarrollo de un portal en HTML con los indicadores de cada división, que redujo el tiempo de procesamiento y envío manual.", skills: ["web", "dashboards"] },
        { title: "Búsqueda de solicitudes", text: "Coordinación de una aplicación en Excel que mejoró los tiempos de respuesta y la gestión documental.", skills: ["excel"] },
      ],
    },
  ],

  education: [
    { title: "Licenciatura en Administración de Operaciones Bancarias", place: "Universidad Banamex · CDMX", year: "2013" },
    { title: "Analista Programador (certificado)", place: "Escuela Técnica CCPM · CDMX", year: "2003" },
  ],

  courses: [
    { title: "Asesor de Recuperación", place: "Asociación de Bancos de México (ABM)", year: "2024" },
    { title: "Seminario de Ciberseguridad", place: "Asociación de Bancos de México (ABM)", year: "2023" },
    { title: "Desarrollo Web Completo: HTML5, CSS3, JS, AJAX, PHP y MySQL", place: "Udemy", year: "2019" },
    { title: "Creación de Aplicaciones Web con ASP.NET", place: "Microsoft", year: "2014" },
    { title: "SAS Programming 1 y 2", place: "SAS", year: "2011" },
    { title: "Crea videojuegos profesionales en Unity 5", place: "Udemy", year: "2010" },
  ],

  languages: "Español · Inglés (básico)",
};
