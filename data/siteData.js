export const siteData = {
  navigation: [
    { label: "Servicios", href: "/services" },
    { label: "Workspace", href: "/workspace" },
    { label: "Recomendaciones", href: "/recomendaciones" },
    { label: "Proyectos", href: "/#proyectos" },
    { label: "Proceso", href: "/#proceso" },
    { label: "Planes", href: "/#planes" },
    { label: "Contacto", href: "/contact" },
  ],

  services: [
    {
      title: "Diseño y desarrollo web",
      description:
        "Sitios rápidos, responsivos y optimizados para presentar tu negocio con claridad y convertir visitas en oportunidades.",
    },
    {
      title: "Tiendas en línea",
      description:
        "Experiencias de compra simples, catálogos organizados y bases listas para integrar pagos, inventario y seguimiento.",
    },
    {
      title: "Dashboards y analítica",
      description:
        "Indicadores visuales y modelos de información para entender resultados, detectar tendencias y tomar mejores decisiones.",
    },
    {
      title: "Automatización",
      description:
        "Herramientas con Python, Excel y flujos digitales que eliminan tareas repetitivas, errores y tiempos innecesarios.",
    },
    {
      title: "SEO y contenido",
      description:
        "Arquitectura, contenidos y optimización técnica para mejorar visibilidad orgánica y atraer búsquedas relevantes.",
    },
    {
      title: "Soporte tecnológico",
      description:
        "Diagnóstico, mantenimiento y acompañamiento para equipos, sistemas y necesidades digitales de operación.",
    },
    {
      title: "Desarrollo de apps móviles",
      description:
        "Aplicaciones Android para tu negocio o comunidad, desde la idea y el diseño hasta su publicación en Google Play.",
    },
  ],

  projects: [
    {
      title: "Rodadas Mexas",
      short: "RM",
      type: "MOBILE APP",
      category: "App Android · Comunidad biker",
      year: "2026",
      href: "https://play.google.com/store/apps/details?id=com.learcinet.rodadasmexas",
    },
    {
      title: "SENTINELA",
      short: "S",
      type: "AUTOMATION",
      category: "Validación de datos · Python",
      year: "2026",
    },
    {
      title: "Control Ejecutivo",
      short: "CX",
      type: "ANALYTICS",
      category: "Dashboard · Business intelligence",
      year: "2026",
    },
    {
      title: "Bitácora Digital",
      short: "BD",
      type: "PRODUCTIVITY",
      category: "Aplicación interna · Automatización",
      year: "2026",
    },
    {
      title: "Learci Commerce",
      short: "LC",
      type: "E-COMMERCE",
      category: "Experiencia web · Afiliados",
      year: "2026",
    },
  ],

  process: [
    {
      title: "Descubrimiento",
      description:
        "Entendemos el problema, el público, los objetivos y las restricciones antes de diseñar.",
    },
    {
      title: "Estrategia",
      description:
        "Definimos alcance, arquitectura, contenido, funcionalidades y criterios de éxito.",
    },
    {
      title: "Diseño y construcción",
      description:
        "Creamos la experiencia, desarrollamos los componentes y validamos cada interacción.",
    },
    {
      title: "Lanzamiento y mejora",
      description:
        "Publicamos, medimos resultados y priorizamos mejoras basadas en uso real.",
    },
  ],

  plans: [
    {
      name: "Esencial",
      price: "Desde $2,500 MXN",
      priceNote: "IVA incluido",
      description: "Para profesionales y negocios que necesitan una presencia clara.",
      features: [
        "Landing page profesional",
        "Diseño responsive",
        "Formulario de contacto",
        "SEO técnico inicial",
      ],
    },
    {
      name: "Profesional",
      price: "Desde $5,000 MXN",
      priceNote: "IVA incluido",
      description: "Para empresas que necesitan contenido, captación y crecimiento.",
      features: [
        "Sitio de hasta 6 secciones",
        "Blog o portafolio",
        "Integración con WhatsApp",
        "Analítica y SEO inicial",
        "Capacitación de uso",
      ],
    },
    {
      name: "A la medida",
      price: "Cotización",
      description: "Para automatizaciones, dashboards y plataformas especializadas.",
      features: [
        "Diagnóstico funcional",
        "Diseño personalizado",
        "Integraciones",
        "Automatización de procesos",
        "Soporte posterior",
      ],
    },
  ],

  workspacePlans: {
    smartMail: { name: "Smart Mail", price: "$384 MXN", period: "al mes por usuario · IVA incluido" },
    enterprise: { name: "Smart Mail Enterprise", price: "$1,499 MXN", period: "al mes por usuario · IVA incluido" },
  },

  webPromo: {
    active: true,
    text: "Tu página web incluye 2 meses de Smart Mail para 1 usuario (valor de $768 MXN, IVA incluido).",
    terms: "Recibes tu código al confirmarse tu depósito y lo activas cuando quieras, sin tarjeta. Después, Smart Mail cuesta $384 MXN al mes por usuario, IVA incluido, si decides continuar.",
  },

  contact: {
    email: "contacto@learcinet.com",
    phone: "+52 55 1368 1451",
    location: "Ciudad de México, México",
    schedule: "Lunes a viernes · 9:00 a 18:00",
    whatsapp: "https://wa.me/525513681451?text=Hola%20LearciNet,%20quiero%20recibir%20informaci%C3%B3n.",
  },
};
