export const WHATSAPP_CONTACTS = [
  { id: 'dev1', label: 'WhatsApp 1', display: '0412-0212878', number: '584120212878' },
  { id: 'dev2', label: 'WhatsApp 2', display: '0412-2608533', number: '584122608533' },
];
export const WHATSAPP_NUMBER = WHATSAPP_CONTACTS[0].number;

export const valueProps = [
  {
    icon: 'bi-layers-fill',
    title: 'Código + Infraestructura bajo un mismo techo',
    description:
      'No entregamos un proyecto "que funciona en nuestra máquina" para que otro vea cómo subirlo. Diseñamos la base de datos, programamos el sistema y configuramos el servidor listo para producción.',
  },
  {
    icon: 'bi-speedometer2',
    title: 'Obsesión por el rendimiento y el costo',
    description:
      'Optimizamos consultas SQL, memoria y contenedores para que tu plataforma vuele usando la infraestructura justa, evitando facturas infladas en la nube.',
  },
  {
    icon: 'bi-robot',
    title: 'Automatización real (No solo una web bonita)',
    description:
      'Conectamos tus ventas, pagos, bases de datos y atención al cliente (WhatsApp/Telegram/IA) para que tu negocio opere en piloto automático.',
  },
];

export const serviceCatalog = [
  {
    num: '01',
    category: 'Desarrollo Web y Sistemas a Medida (Full-Stack)',
    title: 'Plataformas SaaS, ERPs y Aplicaciones Web',
    description:
      'Construcción de sistemas complejos desde cero o rescate y modernización de proyectos existentes. Arquitecturas limpias, seguras y preparadas para crecer.',
    deliverables:
      'Paneles de control para tu negocio o institución, cobros en línea (PayPal, Mercado Pago, cripto/P2P), conexión con otros sistemas (APIs REST) y apps para celular (Android/iOS).',
    simpleSummary:
      'Desarrollamos software a medida para centralizar la operación de tu empresa. Por ejemplo: una plataforma donde gestionas clientes, procesas pagos en línea y consultas reportes en tiempo real.',
    stack: ['Laravel', 'NestJS', 'Node.js', 'Vue.js', 'Next.js', 'Flutter', 'MySQL / PostgreSQL'],
  },
  {
    num: '02',
    category: 'Infraestructura Cloud, DevOps y Servidores',
    title: 'Despliegue, Seguridad y Optimización de Servidores',
    description:
      'Llevamos tus aplicaciones a producción con máxima disponibilidad, certificados SSL, aislamiento por contenedores y despliegues automatizados para que cada actualización sea rápida y sin caídas.',
    deliverables:
      'Tu sistema publicado y rápido 24/7 (VPS Linux y Docker), candado de seguridad y tráfico optimizado (SSL y Nginx/Traefik), actualizaciones sin caídas (CI/CD) y auditoría de velocidad.',
    simpleSummary:
      'Configuramos y protegemos tu infraestructura en la nube para garantizar estabilidad y velocidad. Por ejemplo: ante un alto volumen de visitas simultáneas, tu plataforma mantiene el rendimiento y la disponibilidad sin interrupciones.',
    stack: ['Docker', 'Linux VPS', 'DigitalOcean', 'Nginx', 'GitHub Actions', 'Redis'],
  },
  {
    num: '03',
    category: 'Automatización de Procesos y Agentes con IA',
    title: 'Flujos Automatizados y Asistentes Inteligentes',
    description:
      'Elimina el trabajo operativo repetitivo conectando tus herramientas internas con inteligencia artificial y mensajería instantánea.',
    deliverables:
      'Asistentes de ventas y soporte 24/7 en WhatsApp y Telegram conectados a tu inventario o clientes, tareas repetitivas en piloto automático (n8n/Webhooks) y conexión con tus herramientas.',
    simpleSummary:
      'Automatizamos procesos operativos mediante inteligencia artificial integrada a tus canales. Por ejemplo: un asistente en WhatsApp que responde consultas, verifica disponibilidad en inventario y registra pedidos automáticamente.',
    stack: ['n8n', 'Evolution API', 'Supabase', 'OpenAI / LLMs', 'Webhooks'],
  },
];

export const aboutMeContent = {
  eyebrow: 'SOBRE NOSOTROS',
  headline: 'Somos Alces Tech',
  role: 'Equipo de Ingeniería en Informática, Desarrollo Full-Stack y Arquitectura de Infraestructura.',
  founders: [
    {
      initials: 'JP',
      name: 'José Pinto',
      role: 'Co-fundador · Ingeniería de Software Full-Stack',
    },
    {
      initials: 'AR',
      name: 'Argimiro Rodríguez',
      role: 'Co-fundador · Arquitectura Cloud & Automatización',
    },
  ],
  paragraphs: [
    'Nuestro enfoque combina la ingeniería de software con la administración de sistemas reales. Hemos diseñado desde plataformas SaaS multi-tenant y sistemas de gestión educativa/financiera, hasta flujos de ventas automatizados con inteligencia artificial y servidores de alta concurrencia.',
    'Nuestro trabajo no termina cuando el código está listo: nos aseguramos de que la base de datos esté normalizada, las APIs respondan en milisegundos y el servidor soporte la carga sin sorpresas.',
  ],
};

export const workProcess = [
  {
    num: '01',
    title: 'Diagnóstico y Arquitectura',
    description:
      'Analizamos tu modelo de negocio, definimos el alcance real y elegimos la tecnología adecuada (sin sobre-ingeniería innecesaria).',
    simpleSummary:
      'Evaluamos tus objetivos de negocio para definir una solución técnica viable y rentable. Por ejemplo: establecemos el alcance, módulos prioritarios y cronograma antes de iniciar el desarrollo.',
  },
  {
    num: '02',
    title: 'Desarrollo Iterativo',
    description:
      'Avances semanales visibles en un entorno de pruebas (Staging) para que valides el progreso en tiempo real.',
    simpleSummary:
      'Entregamos avances funcionales cada semana en un entorno de pruebas dedicado. Por ejemplo: puedes revisar cada módulo en tiempo real y validar ajustes antes de pasar a producción.',
  },
  {
    num: '03',
    title: 'Despliegue y Blindaje',
    description:
      'Configuración del servidor en producción, copias de seguridad, SSL y pruebas de carga.',
    simpleSummary:
      'Publicamos tu sistema en producción con protocolos de seguridad y respaldos automatizados. Por ejemplo: implementamos certificados SSL, monitoreo continuo y copias de seguridad programadas.',
  },
  {
    num: '04',
    title: 'Entrega y Soporte',
    description:
      'Documentación técnica, entrega total de accesos/repositorios y acompañamiento post-lanzamiento.',
    simpleSummary:
      'Garantizamos total propiedad sobre tu proyecto y acompañamiento técnico continuo. Por ejemplo: recibes la documentación, los accesos completos al código y soporte post-lanzamiento.',
  },
];

export const CONTACT_EMAIL = 'alcestech@alcestech.dev';

export const contactMethods = [
  {
    href: 'mailto:alcestech@alcestech.dev',
    icon: 'bi-envelope-fill',
    label: 'Correo',
    value: 'alcestech@alcestech.dev',
    external: false,
  },
  {
    href: `https://wa.me/${WHATSAPP_CONTACTS[0].number}`,
    isWhatsApp: true,
    icon: 'bi-whatsapp',
    label: 'WhatsApp',
    value: 'Atención directa',
    external: true,
  },
];

export const builderModules = [
  {
    id: 'web-site',
    shortName: 'Web & SaaS',
    fullName: 'Plataforma Web / SaaS a medida',
    icon: 'bi-globe2',
    layerLabel: 'Plataforma Web & SaaS',
    plainDesc: 'Sitios web de alto rendimiento, portales y sistemas SaaS hechos a medida para crecer sin límites.',
    angle: -62.5,
  },
  {
    id: 'store',
    shortName: 'E-commerce',
    fullName: 'Tienda Online y Pasarelas de Pago',
    icon: 'bi-bag-check-fill',
    layerLabel: 'Tienda Online y Pagos',
    plainDesc: 'Ventas en línea con PayPal, Mercado Pago, cripto/P2P, carrito y cobros automatizados.',
    angle: -37.5,
  },
  {
    id: 'admin-panel',
    shortName: 'Gestión ERP',
    fullName: 'Sistema Administrativo / ERP',
    icon: 'bi-speedometer2',
    layerLabel: 'Sistema Administrativo / ERP',
    plainDesc: 'Controla inventario, clientes, facturación, citas o reportes de tu empresa desde un solo panel.',
    angle: -12.5,
  },
  {
    id: 'mobile-app',
    shortName: 'App Móvil',
    fullName: 'App Móvil (Android & iOS)',
    icon: 'bi-phone-fill',
    layerLabel: 'App Móvil (Flutter)',
    plainDesc: 'Aplicación para celular conectada en tiempo real a tu plataforma, clientes o equipo de trabajo.',
    angle: 12.5,
  },
  {
    id: 'ai-agents',
    shortName: 'Bots & IA',
    fullName: 'Agentes IA y Automatización',
    icon: 'bi-robot',
    layerLabel: 'Agentes IA · WhatsApp · n8n',
    plainDesc: 'Asistentes 24/7 en WhatsApp y Telegram con IA, conectados a tu inventario y flujos automáticos.',
    angle: 37.5,
  },
  {
    id: 'cloud-vps',
    shortName: 'Cloud & VPS',
    fullName: 'Servidores, Docker y Seguridad',
    icon: 'bi-hdd-network-fill',
    layerLabel: 'Cloud · Docker · VPS Linux',
    plainDesc: 'Despliegue en VPS Linux, Docker, SSL, respaldos automáticos y optimización para que nunca se caiga.',
    angle: 62.5,
  },
];

export const projectPresets = [
  {
    id: 'presence',
    label: 'Web o SaaS a medida',
    hint: 'Plataforma web escalable + panel de gestión + servidor listo en producción.',
    moduleIds: ['web-site', 'admin-panel', 'cloud-vps'],
  },
  {
    id: 'ecommerce',
    label: 'Tienda y Pagos',
    hint: 'Tienda online con PayPal, Mercado Pago o cripto/P2P y control de ventas e inventario.',
    moduleIds: ['web-site', 'store', 'admin-panel'],
  },
  {
    id: 'ai-automation',
    label: 'Bots IA y Flujos',
    hint: 'Asistentes 24/7 en WhatsApp/Telegram con IA y automatización operativa con n8n.',
    moduleIds: ['ai-agents', 'admin-panel'],
  },
  {
    id: 'cloud-ops',
    label: 'Servidores y Cloud',
    hint: 'Despliegue en VPS Linux, Docker, SSL, CI/CD y optimización de sistemas existentes.',
    moduleIds: ['cloud-vps'],
  },
  {
    id: 'enterprise',
    label: 'Ecosistema Completo',
    hint: 'Solución integral: Web/SaaS, E-commerce, ERP, App Móvil, Bots IA e infraestructura Cloud.',
    moduleIds: ['web-site', 'store', 'admin-panel', 'mobile-app', 'ai-agents', 'cloud-vps'],
  },
  {
    id: 'consultation',
    label: 'No sé aún · Agendar cita',
    hint: '¿No sabes por dónde empezar? En una reunión breve analizamos tu negocio y definimos la ruta ideal.',
    moduleIds: [],
    isConsultation: true,
  },
];

export const marqueeItems = [
  'PLATAFORMAS SAAS & ERPS',
  'INFRAESTRUCTURA CLOUD & DOCKER',
  'AGENTES CON IA EN WHATSAPP',
  'APIS DE ALTO RENDIMIENTO',
  'DESPLIEGUES LINUX & NGINX',
  'DE LA IDEA A PRODUCCIÓN',
];

export const contactHighlights = [
  { icon: 'bi-code-square', label: 'Código + Infraestructura' },
  { icon: 'bi-lightning-charge-fill', label: 'Alto rendimiento' },
  { icon: 'bi-shield-check', label: 'Sin intermediarios' },
];
