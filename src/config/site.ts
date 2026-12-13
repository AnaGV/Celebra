/**
 * Configuración central del sitio.
 * Todo lo que cambia entre negocios (marca, contacto, pagos) vive aquí.
 * IMPORTANTE: este archivo se envía al navegador. Nunca pongas aquí claves secretas
 * (API keys de Binance, Lemon Squeezy, Resend…). Esas van como variables de entorno
 * en Cloudflare y solo se usan dentro de /functions.
 */

export type CountryCode = 'VE' | 'CL' | 'OTRO';
export type PaymentMethodId = 'lemon' | 'binance' | 'pago_movil' | 'pagar_en_local';

export const site = {
  /** Mientras sea true, ningún pago es real: el checkout simula cada paso. */
  demoMode: false,
  /** Capítulo gratis: se activa cuando n8n esté funcionando (envía el PDF y el código). */
  capituloGratis: true,

  brand: {
    name: 'Celebra',
    tagline: 'Libros y piñatas hechos en Caripe',
    authorName: 'Celebra',
    email: 'contacto@somoscelebrave.com',
    supportEmail: 'soporte@somoscelebrave.com',
    paymentsEmail: 'pagos@somoscelebrave.com',
  },

  contact: {
    /** Número en formato internacional, sin + ni espacios (para wa.me). */
    whatsapp: '56945167340',
    whatsappDisplay: '+56 9 4516 7340',
    /** WhatsApp del local de Caripe (pedidos de piñatas y retiros). */
    localWhatsapp: '584148503387',
    localWhatsappDisplay: '+58 414 850 3387',
    /** Ficha de Google Maps (sin publicar la dirección en la web). */
    googleMaps: 'https://maps.google.com/?cid=14490972937344566958',
    googleReview: 'https://search.google.com/local/writereview?placeid=ChIJ1UP5xAmpM4wRrsY4LBxHGsk',
    instagram: 'https://instagram.com/somoscelebra.ve',
    instagramHandle: '@somoscelebra.ve',
    tiktok: 'https://www.tiktok.com/@somoscelebra',
    tiktokHandle: '@somoscelebra',
    facebook: 'https://facebook.com/somoscelebra.ve',
  },

  location: {
    name: 'Taller Celebra',
    address: 'Caripe, estado Monagas, Venezuela. La ubicación exacta está en Google Maps.',
    hours: [
      { days: 'Lunes a sábado', time: '9:00 a 20:00' },
      { days: 'Domingo', time: 'Cerrado' },
    ],
    /** Enlace "Abrir en Google Maps" (compartir → copiar enlace). */
    mapsUrl: 'https://maps.google.com/?q=Caripe,Monagas,Venezuela',
    /** Iframe de Google Maps (compartir → insertar un mapa → copiar src). Vacío = no se muestra. */
    mapsEmbedUrl: '',
  },

  payments: {
    /** Métodos visibles según el país del comprador. El orden es el orden en pantalla. */
    byCountry: {
      // 'lemon' = «Tarjeta o PayPal». Desde dic 2026 lo cobra Gumroad (products.ts → gumroadUrl);
      // el id quedó como 'lemon' para no tocar pedidos ni textos viejos.
      VE: ['binance', 'pago_movil', 'lemon'],
      CL: ['lemon', 'binance'],
      OTRO: ['lemon', 'binance'],
    } satisfies Record<CountryCode, PaymentMethodId[]>,

    lemon: {
      /** Opcional: ID de tienda para cargar Lemon.js (overlay). */
      scriptUrl: 'https://app.lemonsqueezy.com/js/lemon.js',
    },

    binance: {
      payId: '1085534879',
      accountName: 'veraana',
      network: 'Binance Pay (sin comisión entre usuarios de Binance)',
    },

    pagoMovil: {
      /** Cuenta del negocio desde dic 2026. */
      bank: 'Banco de Venezuela (0102)',
      /** Teléfono afiliado a Pago Móvil de esta cuenta. Vacío = se muestra solo como transferencia. */
      phone: '0422-0552158',
      idDocument: 'V-19.381.324',
      holder: 'Ana Vera',
      /** Para transferencias. */
      account: '0102-0606-51-0000074599',
      /** La tasa BCV del día se lee de /api/tasa. Si falla, se pide pagar a la tasa BCV del día. */
      rateEndpoint: '/api/tasa',
    },

    pickup: {
      reservationDays: 3,
    },

    /** Endpoint que recibe pagos manuales (Binance, Pago Móvil, reservas). */
    ordersEndpoint: '/api/orders',
    leadEndpoint: '/api/lead',
    codeEndpoint: '/api/codigo',
    /** Descuento del código que recibe quien pide el capítulo gratis. Debe coincidir con LEAD_DISCOUNT_CENTS en n8n. */
    leadDiscountUsd: 1,
  },

  tracking: {
    /** ID del Pixel de Meta. Vacío = no se carga. */
    metaPixelId: '1337008795078996',
  },
} as const;

export const countries: { code: CountryCode; label: string }[] = [
  { code: 'VE', label: 'Venezuela' },
  { code: 'CL', label: 'Chile' },
  { code: 'OTRO', label: 'Otro país' },
];
