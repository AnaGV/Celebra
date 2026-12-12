/**
 * Piñatas navideñas disponibles (temporada dic 2026).
 * Solo fotos de piñatas hechas en el taller de Celebra.
 * Se quita en enero junto con el banner de Navidad.
 */
export interface PinataNavidad {
  id: string;
  name: string;
  priceUsd: number;
  img: string;
  alt: string;
}

export const pinatasNavidad: PinataNavidad[] = [
  { id: 'santa-arbolito', name: 'Santa y arbolito', priceUsd: 10, img: '/img/navidad/pinatas/santa-arbolito.webp', alt: 'Piñata redonda roja con flecos verdes, Santa junto a un árbol y el letrero Feliz Navidad' },
  { id: 'arbol-trencito', name: 'Árbol con trencito', priceUsd: 10, img: '/img/navidad/pinatas/arbol-trencito.webp', alt: 'Piñata redonda roja con flecos verdes, árbol de Navidad con regalos y un trencito' },
  { id: 'ho-ho-ho', name: 'Ho Ho Ho', priceUsd: 10, img: '/img/navidad/pinatas/ho-ho-ho.webp', alt: 'Piñata redonda roja con cinturón negro de hebilla dorada y letras HO HO HO' },
  { id: 'feliz-navidad', name: 'Feliz Navidad', priceUsd: 10, img: '/img/navidad/pinatas/feliz-navidad.webp', alt: 'Piñata de tambor con rayas rojas, verdes y blancas y el letrero Feliz Navidad' },
  { id: 'galleta', name: 'Carita de galleta', priceUsd: 10, img: '/img/navidad/pinatas/galleta.webp', alt: 'Piñata redonda con cara de galleta, glaseado blanco y confites rojos y verdes' },
];
