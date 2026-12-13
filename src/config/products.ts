import type { CountryCode, PaymentMethodId } from './site';

export type Product = {
  id: string;
  kind: 'digital' | 'fisico';
  name: string;
  shortName: string;
  /** Precio en USD. Para Pago Móvil se convierte a Bs con la tasa de site.ts. */
  priceUsd: number;
  format: string;
  delivery: string;
  /** Países donde se muestra el producto. 'ALL' = todos. */
  countries: CountryCode[] | 'ALL';
  /** Si se define, reemplaza los métodos de pago del país para este producto. */
  methods?: PaymentMethodId[];
  /** URL de checkout de Lemon Squeezy (ya no se usa: Lemon cerró tiendas nuevas en nov 2026). */
  lemonCheckoutUrl?: string;
  /** Producto en Gumroad (tarjeta, PayPal, Apple Pay, Google Pay). El código va al final: /l/fiestas/CAPITULO20. */
  gumroadUrl?: string;
};

export const products: Product[] = [
  {
    id: 'ebook-fiestas',
    kind: 'digital',
    name: 'Fiestas que se recuerdan (ebook)',
    shortName: 'Ebook',
    priceUsd: 5, // mismo precio en Gumroad
    format: 'PDF · 32 páginas',
    delivery: 'Llega a tu email apenas se confirma el pago',
    countries: 'ALL',
    gumroadUrl: 'https://celebration47.gumroad.com/l/fiestas',
  },
  {
    id: 'libro-fisico-caripe',
    kind: 'fisico',
    name: 'Fiestas que se recuerdan (libro impreso)',
    shortName: 'Libro impreso',
    priceUsd: 18,
    format: 'Impreso a color · 32 páginas',
    delivery: 'Solo retiro en el local de Caripe, sin envíos',
    countries: ['VE'],
    methods: ['pago_movil', 'binance', 'pagar_en_local'],
  },
];

export const mainProduct = products[0];
