export const contacto = {
  nombre: 'Ignacio Iramain',
  email: 'ignacioiramain.12@gmail.com',
  telefono: '+54 386 557-5938',
  whatsapp:
    'https://wa.me/5493865575938?text=' +
    encodeURIComponent('Hola Ignacio, vi tu portfolio y quiero consultarte por un desarrollo para mi empresa.'),
  linkedin: 'https://www.linkedin.com/in/ignacio-iram%C3%ADn-634b3633b',
  cvPrincipal: '/cv/cv-ignacio-iramain.pdf',
  cvTecnico: '/cv/cv-ignacio-iramain-tecnico.pdf',
};

export type Proyecto = {
  id: string;
  nombre: string;
  etiqueta: string;
  tipo: string;
  problema: string;
  solucion: string;
  puntos: string[];
  stack: string[];
  link?: { href: string; texto: string };
  capturas: { src: string; titulo: string; url: string; vertical?: boolean }[];
};

export const proyectos: Proyecto[] = [
  {
    id: 'concepcion',
    nombre: 'Concepción Tecnología',
    etiqueta: 'Desarrollado para un cliente',
    tipo: 'Tienda online y sistema de gestión',
    problema:
      'Un comercio de electrónica que vende por mayor y por menor vendía solo en el local y llevaba la caja, el stock y los pedidos a proveedores a mano.',
    solucion:
      'Una tienda online minorista y mayorista con panel de administración, y un sistema de gestión para el mostrador con caja, stock, proveedores, clientes y contabilidad.',
    puntos: [
      'Tienda con precios minoristas y mayoristas; el mayorista requiere registro.',
      'El stock se carga sacándole una foto a la mercadería, con IA (Gemini).',
      'Los pedidos a proveedores salen armados por WhatsApp.',
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Neon', 'Cloudinary', 'WhatsApp API', 'Gemini API', 'Vercel', 'Render'],
    link: { href: 'https://concepciontecnologia.vercel.app', texto: 'Ver la web pública' },
    capturas: [
      { src: '/proyectos/concepcion-9.jpg', titulo: 'Tienda online (celular)', url: '', vertical: true },
      { src: '/proyectos/concepcion-10.jpg', titulo: 'Tienda mayorista (celular)', url: '', vertical: true },
      { src: '/proyectos/concepcion-1.jpg', titulo: 'Resumen de caja', url: '' },
      { src: '/proyectos/concepcion-2.jpg', titulo: 'Punto de venta', url: '' },
      { src: '/proyectos/concepcion-3.jpg', titulo: 'Artículos y stock', url: '' },
      { src: '/proyectos/concepcion-4.jpg', titulo: 'Facturas con IA', url: '' },
      { src: '/proyectos/concepcion-5.jpg', titulo: 'Proveedores', url: '' },
      { src: '/proyectos/concepcion-6.jpg', titulo: 'Pedido por WhatsApp', url: '' },
      { src: '/proyectos/concepcion-7.jpg', titulo: 'Pedidos de la tienda', url: '' },
      { src: '/proyectos/concepcion-8.jpg', titulo: 'Panel principal', url: '' },
    ],
  },
  {
    id: 'bot',
    nombre: 'Bot de WhatsApp para atención de clientes',
    etiqueta: 'Desarrollado para un cliente · Concepción Tecnología',
    tipo: 'Atención automática por WhatsApp Business API',
    problema:
      'El comercio recibía consultas de precios y stock a todas horas, también fuera del horario de atención, y cada una había que contestarla a mano.',
    solucion:
      'Un bot en la cuenta de empresa de WhatsApp que recibe al cliente, le informa horarios y ubicación, busca productos por nombre y responde con precio, stock y el link directo a la tienda.',
    puntos: [
      'Bienvenida con horarios, ubicación en el mapa e instrucciones de uso.',
      'Búsqueda de productos escribiendo el nombre, con precio, stock y link al producto.',
      'Detección del horario de atención del local.',
      'Cierre automático cuando el cliente deja de responder.',
    ],
    stack: ['Node.js', 'WhatsApp API', 'PostgreSQL', 'Neon', 'Render'],
    capturas: [
      { src: '/proyectos/bot-1.jpg', titulo: 'Bienvenida y horarios', url: '', vertical: true },
      { src: '/proyectos/bot-2.jpg', titulo: 'Búsqueda de productos', url: '', vertical: true },
      { src: '/proyectos/bot-3.jpg', titulo: 'Links y cierre', url: '', vertical: true },
    ],
  },
  {
    id: 'eloso',
    nombre: 'Lubricentro El Oso',
    etiqueta: 'Desarrollado para un cliente',
    tipo: 'Turnos y presupuestos online',
    problema:
      'Coordinar cada turno y cada presupuesto por mensajes era un ida y vuelta constante que le quitaba tiempo al taller.',
    solucion:
      'Los clientes piden turno y presupuesto desde el celular y el dueño los gestiona desde un panel. El presupuesto le llega armado a su WhatsApp.',
    puntos: [
      'Cada cliente elige día y horario, y el sistema no deja que dos reserven el mismo.',
      'El panel permite confirmar turnos, avisar al cliente y actualizar precios.',
      'El stock se importa desde Excel.',
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Neon', 'Vercel'],
    link: { href: 'https://lubricentroeloso.vercel.app', texto: 'Ver la web pública' },
    capturas: [
      { src: '/proyectos/eloso-1.jpg', titulo: 'Pedí tu turno', url: '' },
      { src: '/proyectos/eloso-2.jpg', titulo: 'Panel de turnos', url: '' },
    ],
  },
  {
    id: 'pedidos',
    nombre: 'Sistema de Pedidos para Bares',
    etiqueta: 'Solución propia, adaptable a cada local',
    tipo: 'Pedidos con delivery y retiro',
    problema:
      'Los locales de comida reciben pedidos por mensajes sueltos y se pierden detalles: qué promo, qué nota, si es delivery o retiro.',
    solucion:
      'Un menú online donde el cliente arma su pedido, y un panel para que el local lo siga de principio a fin, desde que entra hasta que se entrega.',
    puntos: [
      'Promociones por día, notas por producto, delivery o retiro, efectivo o transferencia.',
      'Precios y cantidades se validan en el servidor, así nadie puede alterar un pedido.',
      'El panel asigna repartidores, guarda clientes y suma las ventas del día.',
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Neon', 'Cloudinary', 'Vercel'],
    link: { href: 'https://sistema-automatizacion-pedidos.vercel.app', texto: 'Ver la web pública' },
    capturas: [],
  },
];

export const pasos = [
  {
    titulo: 'Charlamos',
    texto: 'Me contás cómo trabaja tu empresa hoy y qué te hace perder tiempo. Yo relevo lo que hace falta.',
  },
  {
    titulo: 'Armo una primera versión',
    texto: 'La ves funcionando en pocos días, con tus datos y tus productos, no en un diseño estático.',
  },
  {
    titulo: 'La probás y ajustamos',
    texto: 'Tu equipo la usa y me dice qué cambiaría. Corrijo hasta que quede cómoda para el día a día.',
  },
  {
    titulo: 'Queda online y con soporte',
    texto: 'Lo publico, te explico cómo usarlo y me ocupo del mantenimiento y de los cambios que vayan surgiendo.',
  },
];

export const stack: { grupo: string; items: string }[] = [
  { grupo: 'Frontend', items: 'Next.js, React, TypeScript, Tailwind CSS, apps instalables (PWA)' },
  { grupo: 'Backend', items: 'Node.js, APIs REST, webhooks, Java, Spring Boot' },
  { grupo: 'Datos', items: 'PostgreSQL (Neon), SQL avanzado, transacciones, índices, JPA/Hibernate' },
  { grupo: 'Integraciones', items: 'WhatsApp Business API, Google Gemini API, Cloudinary, facturas en PDF' },
  { grupo: 'Seguridad', items: 'Sesiones con cookies firmadas, contraseñas con bcrypt, validación en el servidor' },
  { grupo: 'Calidad', items: 'Testing con Python y Selenium, testing exploratorio, control de calidad' },
  { grupo: 'Despliegue', items: 'Vercel, Render, Git, Postman' },
];
