import pjDashboardImg from '@/assets/projects/pj-dashboard.jpg';
import pjMovementsImg from '@/assets/projects/pj-movements.jpg';
import pjLoginImg from '@/assets/projects/pj-login.jpg';
import pjAppImg from '@/assets/projects/pj-app.jpg';
import pjBotImg from '@/assets/projects/pj-bot.jpg';
import chamaHomeImg from '@/assets/projects/chama-home.jpg';
import chamaPosImg from '@/assets/projects/chama-pos.jpg';
import chamaScannerImg from '@/assets/projects/chama-scanner.jpg';
import chamaAgentImg from '@/assets/projects/chama-agent.jpg';
import cajavueImg from '@/assets/projects/cajavue.jpg';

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
    shortName: 'Web / App',
    fullName: 'Plataforma Web o Sistema a medida',
    icon: 'bi-globe2',
    layerLabel: 'Plataforma Web a medida',
    plainDesc: 'Sitios web rápidos y sistemas hechos a la medida de tu negocio para atraer clientes y crecer sin límites.',
    angle: -62.5,
  },
  {
    id: 'store',
    shortName: 'Tienda',
    fullName: 'Tienda Online y Cobros en Línea',
    icon: 'bi-bag-check-fill',
    layerLabel: 'Tienda Online y Pagos',
    plainDesc: 'Vende 24/7 con cobros automatizados por PayPal, Mercado Pago, cripto/P2P y carrito de compras.',
    angle: -37.5,
  },
  {
    id: 'admin-panel',
    shortName: 'Control',
    fullName: 'Panel de Control y Gestión (ERP)',
    icon: 'bi-speedometer2',
    layerLabel: 'Panel de Control y Gestión',
    plainDesc: 'Controla inventario, ventas, clientes, citas y reportes de tu empresa en tiempo real desde un solo lugar.',
    angle: -12.5,
  },
  {
    id: 'mobile-app',
    shortName: 'App Móvil',
    fullName: 'App Móvil (Android & iOS)',
    icon: 'bi-phone-fill',
    layerLabel: 'App Móvil (Android & iOS)',
    plainDesc: 'Tu negocio directo en el celular de tus clientes o equipo, conectado en tiempo real a tu operación.',
    angle: 12.5,
  },
  {
    id: 'ai-agents',
    shortName: 'Bots & IA',
    fullName: 'Asistentes con IA en WhatsApp',
    icon: 'bi-robot',
    layerLabel: 'Asistentes con IA · WhatsApp',
    plainDesc: 'Ahorra horas de atención manual con asistentes 24/7 en WhatsApp y Telegram que responden y toman pedidos.',
    angle: 37.5,
  },
  {
    id: 'cloud-vps',
    shortName: 'Servidores',
    fullName: 'Servidores en la Nube y Seguridad',
    icon: 'bi-hdd-network-fill',
    layerLabel: 'Servidores · Seguridad · Velocidad',
    plainDesc: 'Publicamos y protegemos tu sistema en servidores rápidos con respaldos automáticos para que nunca se caiga.',
    angle: 62.5,
  },
];

export const projectPresets = [
  {
    id: 'presence',
    label: 'Web a medida',
    hint: 'Plataforma web rápida + panel de control + servidor listo para recibir clientes.',
    moduleIds: ['web-site', 'admin-panel', 'cloud-vps'],
  },
  {
    id: 'ecommerce',
    label: 'Tienda y Pagos',
    hint: 'Vende en línea con PayPal, Mercado Pago o cripto/P2P y controla tu inventario en tiempo real.',
    moduleIds: ['web-site', 'store', 'admin-panel'],
  },
  {
    id: 'ai-automation',
    label: 'Bots IA en WhatsApp',
    hint: 'Ahorra horas de atención manual con asistentes 24/7 en WhatsApp y procesos en piloto automático.',
    moduleIds: ['ai-agents', 'admin-panel'],
  },
  {
    id: 'cloud-ops',
    label: 'Servidores y Velocidad',
    hint: 'Llevamos tu sistema a la nube con seguridad, respaldos automáticos y máxima velocidad 24/7.',
    moduleIds: ['cloud-vps'],
  },
  {
    id: 'enterprise',
    label: 'Solución Completa',
    hint: 'Todo conectado: Web, Tienda, Panel de Control, App Móvil, Bots IA en WhatsApp y Servidores.',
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
  'SISTEMAS WEB A MEDIDA',
  'ASISTENTES CON IA EN WHATSAPP',
  'CONTROL DE VENTAS E INVENTARIO',
  'SERVIDORES RÁPIDOS 24/7',
  'TIENDAS ONLINE Y APPS MÓVILES',
  'DE LA IDEA A PRODUCCIÓN',
];

export const contactHighlights = [
  { icon: 'bi-code-square', label: 'Desarrollo + Servidores' },
  { icon: 'bi-lightning-charge-fill', label: 'Rápido y estable 24/7' },
  { icon: 'bi-shield-check', label: 'Trato directo' },
];

export const portfolioProjects = [
  {
    id: 'proyecto-jose',
    num: '01',
    sector: 'FINTECH · ECOSISTEMA COMPLETO',
    title: 'Proyecto José — Asistente Financiero Multiplataforma',
    description:
      'Plataforma web, aplicación móvil y bot de WhatsApp sincronizados para controlar ingresos, egresos, presupuestos y saldos en tiempo real.',
    outcome: 'Panel web, app móvil y registro de gastos por comando directo en WhatsApp.',
    simpleSummary:
      'Construimos este ecosistema financiero completo: el usuario ve reportes en la web, consulta su saldo en la app móvil y registra gastos en segundos enviando un mensaje al bot de WhatsApp.',
    tags: ['Web SaaS', 'App Móvil', 'Bot WhatsApp', 'Tiempo Real'],
    liveUrl: 'https://proyectojose.app/',
    views: [
      {
        id: 'pj-web',
        label: 'Panel Web',
        kind: 'desktop',
        caption: 'Dashboard financiero con métricas en vivo y filtros por período',
        images: [
          { src: pjDashboardImg, alt: 'Dashboard financiero de Proyecto José' },
          { src: pjMovementsImg, alt: 'Historial de movimientos de Proyecto José' },
        ],
      },
      {
        id: 'pj-mobile',
        label: 'App Móvil',
        kind: 'mobile',
        caption: 'App móvil con acceso biométrico y resumen de ingresos/egresos',
        images: [
          { src: pjAppImg, alt: 'Pantalla principal de la app móvil Proyecto José' },
          { src: pjLoginImg, alt: 'Inicio de sesión biométrico de Proyecto José' },
        ],
      },
      {
        id: 'pj-bot',
        label: 'Bot WhatsApp',
        kind: 'mobile-single',
        caption: 'Bot en WhatsApp para registrar gastos, ingresos y consultar saldos por comandos',
        highlights: [
          'Registro instantáneo con comandos (/gasto, /ingreso, /saldo)',
          'Sincronización automática con la base de datos web y móvil',
          'Disponible 24/7 sin abrir ninguna aplicación adicional',
        ],
        images: [
          { src: pjBotImg, alt: 'Bot de WhatsApp de Proyecto José respondiendo comandos' },
        ],
      },
    ],
  },
  {
    id: 'la-chama-ecommerce',
    num: '02',
    sector: 'E-COMMERCE · POS MÓVIL & IA',
    title: 'La Chama de los Rizos — Tienda, POS e Inteligencia Artificial',
    description:
      'Tienda online en producción conectada a una app móvil de Punto de Venta con escáner de códigos de barras y un agente IA vendedor en WhatsApp.',
    outcome: 'Ventas web 24/7, cobro físico desde el celular y asesoría capilar automática por IA.',
    simpleSummary:
      'Integramos tienda online, una app móvil para facturar y escanear inventario en tienda física, y un agente con inteligencia artificial en WhatsApp que asesora clientes y recomienda productos.',
    tags: ['E-commerce', 'POS Móvil', 'Escáner', 'Agente IA WhatsApp'],
    liveUrl: 'https://www.lachamadelosrizos.com/',
    views: [
      {
        id: 'chama-web',
        label: 'Tienda Online',
        kind: 'desktop',
        caption: 'Tienda en línea con envíos nacionales y sincronización de inventario',
        images: [
          { src: chamaHomeImg, alt: 'Tienda online La Chama de los Rizos' },
        ],
      },
      {
        id: 'chama-pos',
        label: 'App POS & Escáner',
        kind: 'mobile',
        caption: 'Facturación en tienda física y asignación rápida por cámara de códigos de barras',
        images: [
          { src: chamaPosImg, alt: 'App móvil Punto de Venta e inventario' },
          { src: chamaScannerImg, alt: 'Asignación y escaneo de códigos de barras en inventario' },
        ],
      },
      {
        id: 'chama-ia',
        label: 'Agente IA WhatsApp',
        kind: 'mobile-single',
        caption: 'Agente con IA que analiza fotos del cliente y recomienda productos del inventario',
        highlights: [
          'Analiza fotografías enviadas por el cliente en WhatsApp',
          'Recomienda combinaciones exactas disponibles en stock',
          'Atención personalizada en español y portugués 24/7',
        ],
        images: [
          { src: chamaAgentImg, alt: 'Agente con inteligencia artificial recomendando productos en WhatsApp' },
        ],
      },
    ],
  },
  {
    id: 'cajavue',
    num: '03',
    sector: 'FINANZAS · SISTEMA INTERNO',
    title: 'CajaVue — Control de Caja Multimoneda',
    description:
      'Sistema administrativo privado diseñado para operar cajas multimoneda con control de tasas de cambio, contrapartes, flujo de caja y auditoría.',
    outcome: 'Control financiero centralizado, trazabilidad completa y cero errores manuales.',
    simpleSummary:
      'Desarrollamos este sistema interno de alta seguridad para administrar cuentas, tasas de cambio, transacciones y auditoría completa en operaciones multimoneda.',
    tags: ['Vue.js', 'Multimoneda', 'Auditoría', 'Uso Interno'],
    liveUrl: null,
    views: [
      {
        id: 'cv-main',
        label: 'Sistema Central',
        kind: 'desktop',
        caption: 'Módulos de dashboard, transacciones, tasas de cambio, flujo de caja y auditoría',
        images: [
          { src: cajavueImg, alt: 'Menú principal del sistema financiero CajaVue' },
        ],
      },
    ],
  },
];
