// ─────────────────────────────────────────────────────────────────────────────
// Apps I sell, shown on /products. Spanish text is in PRODUCTS_ES, keyed by slug.
// Each product's privacy policy is Markdown in content/products/<slug>/.
// ─────────────────────────────────────────────────────────────────────────────

export interface Product {
  /** URL name: /products/<slug>. Must match its folder in content/products/. */
  slug: string;
  name: string;
  /** One line under the name. */
  tagline: string;
  /** Two or three sentences for the product card. */
  summary: string;
  description: string[];
  /** What happens to the user's data, in a sentence or two; the full policy is a separate page. */
  privacy: string;
  /** e.g. 'Windows 10 and 11'. */
  platform: string;
  /** Display price, e.g. '€24.99'. */
  price: string;
  /** Machine-readable price for search engines. */
  offer: { amount: string; currency: string };
  /** e.g. 'One-time purchase · 7-day free trial'. */
  priceNote: string;
  /** 'soon' until the store listing is live, then 'available'. The store link shows only when 'available'. */
  status: 'soon' | 'available';
  storeUrl?: string;
  storeName: string;
  /** Square app icon, site-relative. */
  icon: string;
  screenshots: { src: string; alt: string }[];
  features: { title: string; text: string }[];
  requirements: string[];
  supportEmail: string;
  tech: string[];
  /** Slug of a blog post about the product, linked from its page (the post exists in both languages). */
  post?: string;
}

export const PRODUCTS: Product[] = [
  {
    slug: 'timepaid',
    name: 'Timepaid',
    tagline: 'Time tracking and invoicing for freelancers, on Windows.',
    summary:
      'Track your hours, send estimates and invoices, and see who still owes you. Pay once, no subscription. Works offline, and your data stays on your PC.',
    description: [
      'Timepaid is time tracking and invoicing for freelancers who work at a desk: developers, designers, writers and consultants.',
      'Pay once. There is no subscription, no account to create and no monthly fee.',
      'Private by design. Timepaid works offline and keeps everything on your PC. It sends no usage data and shows no ads.',
    ],
    privacy:
      'Timepaid has no account, no ads and no analytics. Everything you enter stays in a database on your PC, and only buying the app goes online, through the Microsoft Store.',
    platform: 'Windows 10 and 11',
    price: '€24.99',
    offer: { amount: '24.99', currency: 'EUR' },
    // Launch sale ends 2027-01-15: remove the sale part then.
    priceNote: 'One-time purchase · 30-day free trial · 50% off until 15 January · Not available in Spain or Latin America',
    // Live in the Microsoft Store since 2026-12-24.
    status: 'available',
    storeUrl: 'https://apps.microsoft.com/detail/9NSXKK4JMT93',
    storeName: 'Microsoft Store',
    icon: '/assets/products/timepaid/icon.png',
    screenshots: [
      { src: '/assets/products/timepaid/home.png', alt: 'Home: the running timer, this week’s hours, unbilled work and unpaid invoices' },
      { src: '/assets/products/timepaid/time.png', alt: 'Time: the week’s entries grouped by day, with totals per day' },
      { src: '/assets/products/timepaid/invoices.png', alt: 'Invoices: the list with status, due date and amount due' },
      { src: '/assets/products/timepaid/invoice.png', alt: 'An invoice with its lines, tax and payments' },
      { src: '/assets/products/timepaid/reports.png', alt: 'Reports: hours per client and project for this month' },
      { src: '/assets/products/timepaid/client.png', alt: 'A client with projects, rates and unbilled time' },
    ],
    features: [
      { title: 'Track your time', text: 'Start a timer from the app, the keyboard (Ctrl+T) or the system tray, and switch tasks in a click. Idle detection asks what to do with time you were away.' },
      { title: 'Invoice in minutes', text: 'Turn unbilled time and expenses into invoice lines in a few clicks. Hourly or fixed-fee billing, and clean PDFs with your logo, sent from your own email app.' },
      { title: 'Estimates and payments', text: 'Send estimates and convert accepted ones to invoices in one step. Record full or part payments; overdue invoices stand out.' },
      { title: 'Taxes, currencies, languages', text: 'Tax per line, several tax rates and automatic invoice numbers. Each client has its own currency, and amounts are never mixed. In English and Spanish, with invoices in each client’s language.' },
      { title: 'Know where you stand', text: 'Home shows this week’s hours, unbilled work and money owed. Reports for hours, income and unpaid invoices for any period, and CSV export.' },
      { title: 'Your data, on your PC', text: 'Works fully offline. Automatic backups to your Documents folder, one-click restore, and a full CSV export at any time.' },
    ],
    requirements: ['Windows 10 version 2004 or later, or Windows 11', 'x64 or ARM64 PC', 'Keyboard and mouse'],
    supportEmail: 'support@m-saeed.dev',
    tech: ['.NET', 'WinUI 3', 'SQLite'],
    post: 'timepaid',
  },
];

export const PRODUCTS_ES: Record<string, Partial<Product>> = {
  timepaid: {
    tagline: 'Registro de horas y facturación para autónomos, en Windows.',
    summary:
      'Registra tus horas, envía presupuestos y facturas, y ve quién te debe todavía. Pagas una vez, sin suscripción. Funciona sin conexión y tus datos se quedan en tu PC.',
    description: [
      'Timepaid es registro de horas y facturación para autónomos que trabajan frente al ordenador: desarrolladores, diseñadores, redactores y consultores.',
      'Pagas una vez. No hay suscripción, ni cuenta que crear, ni cuota mensual.',
      'Privada por diseño. Timepaid funciona sin conexión y lo guarda todo en tu PC. No envía datos de uso ni muestra anuncios.',
    ],
    privacy:
      'Timepaid no tiene cuenta, ni anuncios, ni analíticas. Todo lo que introduces se queda en una base de datos en tu PC, y solo la compra de la aplicación se conecta a internet, a través de Microsoft Store.',
    platform: 'Windows 10 y 11',
    price: '24,99 €',
    priceNote: 'Pago único · 30 días de prueba gratis · 50 % de descuento hasta el 15 de enero · No disponible en España ni en Latinoamérica',
    screenshots: [
      { src: '/assets/products/timepaid/home.es.png', alt: 'Inicio: el temporizador en marcha, las horas de la semana, el trabajo sin facturar y las facturas pendientes' },
      { src: '/assets/products/timepaid/time.es.png', alt: 'Tiempo: los registros de la semana agrupados por día, con el total de cada día' },
      { src: '/assets/products/timepaid/invoices.es.png', alt: 'Facturas: la lista con estado, vencimiento e importe pendiente' },
      { src: '/assets/products/timepaid/invoice.es.png', alt: 'Una factura con sus líneas, impuestos y pagos' },
      { src: '/assets/products/timepaid/reports.es.png', alt: 'Informes: horas por cliente y proyecto de este mes' },
      { src: '/assets/products/timepaid/client.es.png', alt: 'Un cliente con sus proyectos, tarifas y tiempo sin facturar' },
    ],
    features: [
      { title: 'Registra tu tiempo', text: 'Inicia un temporizador desde la aplicación, el teclado (Ctrl+T) o la bandeja del sistema, y cambia de tarea con un clic. Si te ausentas, te pregunta qué hacer con ese tiempo.' },
      { title: 'Factura en minutos', text: 'Convierte el tiempo y los gastos sin facturar en líneas de factura en pocos clics. Tarifa por hora o precio cerrado, y PDF limpios con tu logotipo, enviados desde tu propia aplicación de correo.' },
      { title: 'Presupuestos y cobros', text: 'Envía presupuestos y convierte los aceptados en factura en un paso. Registra pagos completos o parciales; las facturas vencidas destacan.' },
      { title: 'Impuestos, monedas e idiomas', text: 'Impuesto por línea, varios tipos de impuesto y numeración automática de facturas. Cada cliente tiene su moneda y los importes nunca se mezclan. En español e inglés, con facturas en el idioma de cada cliente.' },
      { title: 'Sabe cómo vas', text: 'Inicio muestra las horas de la semana, el trabajo sin facturar y lo que te deben. Informes de horas, ingresos y facturas pendientes en cualquier periodo, y exportación a CSV.' },
      { title: 'Tus datos, en tu PC', text: 'Funciona totalmente sin conexión. Copias de seguridad automáticas en tu carpeta Documentos, restauración con un clic y exportación completa a CSV cuando quieras.' },
    ],
    requirements: ['Windows 10 versión 2004 o posterior, o Windows 11', 'PC x64 o ARM64', 'Teclado y ratón'],
  },
};
