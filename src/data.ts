export const contacto = {
  nombre: 'Ignacio Iramain',
  email: 'ignacioiramain.12@gmail.com',
  telefono: '+54 386 557-5938',
  whatsapp:
    'https://wa.me/5493865575938?text=' +
    encodeURIComponent('Hola Ignacio, vi tu portfolio y quiero consultarte por un desarrollo para mi empresa.'),
  linkedin: 'https://www.linkedin.com/in/ignacio-iramain-634b3633b',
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
  link: { href: string; texto: string };
  capturas: { src: string; titulo: string; url: string }[];
};

export const proyectos: Proyecto[] = [
  {
    id: 'concepcion',
    nombre: 'Concepción Tecnología',
    etiqueta: 'Desarrollado para un cliente',
    tipo: 'Tienda online, bot de WhatsApp y sistema de gestión',
    problema:
      'Un comercio de electrónica que vende por mayor y por menor recibía consultas de precios y stock a todas horas, y llevaba la caja y el inventario a mano.',
    solucion:
      'Una tienda online con panel de administración, un bot que atiende consultas por WhatsApp aunque el local esté cerrado, y un sistema de gestión para el mostrador con caja, stock, proveedores y clientes.',
    puntos: [
      'El bot busca productos, responde por categoría y avisa si el local está cerrado.',
      'El stock se carga sacándole una foto a la mercadería, con IA (Gemini).',
      'Los pedidos a proveedores salen armados por WhatsApp.',
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Neon', 'Cloudinary', 'WhatsApp API', 'Gemini API', 'Vercel', 'Render'],
    link: { href: 'https://concepciontecnologia.vercel.app', texto: 'Abrir la tienda' },
    capturas: [
      { src: '/proyectos/concepcion-1.jpg', titulo: 'Resumen de caja', url: 'concepciontecnologia.vercel.app/admin/caja' },
      { src: '/proyectos/concepcion-2.jpg', titulo: 'Punto de venta', url: 'concepciontecnologia.vercel.app/admin/ventas' },
      { src: '/proyectos/concepcion-3.jpg', titulo: 'Artículos y stock', url: 'concepciontecnologia.vercel.app/admin/articulos' },
      { src: '/proyectos/concepcion-4.jpg', titulo: 'Facturas con IA', url: 'concepciontecnologia.vercel.app/admin/compras' },
      { src: '/proyectos/concepcion-5.jpg', titulo: 'Proveedores', url: 'concepciontecnologia.vercel.app/admin/proveedores' },
      { src: '/proyectos/concepcion-6.jpg', titulo: 'Pedido por WhatsApp', url: 'concepciontecnologia.vercel.app/admin/pedido-saphirus' },
      { src: '/proyectos/concepcion-7.jpg', titulo: 'Pedidos de la tienda', url: 'concepciontecnologia.vercel.app/admin/pedidos' },
      { src: '/proyectos/concepcion-8.jpg', titulo: 'Panel principal', url: 'concepciontecnologia.vercel.app/admin' },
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
    link: { href: 'https://lubricentroeloso.vercel.app', texto: 'Abrir el sitio' },
    capturas: [
      { src: '/proyectos/eloso-1.jpg', titulo: 'Pedí tu turno', url: 'lubricentroeloso.vercel.app/' },
      { src: '/proyectos/eloso-2.jpg', titulo: 'Panel de turnos', url: 'lubricentroeloso.vercel.app/admin/dashboard' },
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
    link: { href: 'https://sistema-automatizacion-pedidos.vercel.app', texto: 'Probar el sistema' },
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
