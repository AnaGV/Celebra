/**
 * Lista de precios para la sección de presupuestos (/admin/presupuesto/).
 * Al elegir un producto en «Lo que incluye», el precio en $ se pone solo (se puede cambiar a mano).
 * Para cambiar un precio, edítalo aquí. Acordado con Ana y Yenny el 28 nov 2026.
 * Costos de referencia: hoja «Costos y precios de venta · globos y velas» (compra del 14 ago 2026).
 */
export type PrecioLista = { nombre: string; usd: number; grupo: string };

export const PRECIOS: PrecioLista[] = [
  // Látex normal
  { grupo: 'Látex normal', nombre: 'Globo látex 9" (25 cm)', usd: 0.2 },
  { grupo: 'Látex normal', nombre: 'Globo látex 12" (35 cm)', usd: 0.3 },
  // Pasteles (solo por unidad)
  { grupo: 'Pasteles', nombre: 'Globo pastel 12" (35 cm)', usd: 1.5 },
  { grupo: 'Pasteles', nombre: 'Globo pastel 9" (25 cm)', usd: 1 },
  { grupo: 'Pasteles', nombre: 'Globo pastel 5" (15 cm) mini', usd: 0.5 },
  // Metalizados de látex (solo por unidad)
  { grupo: 'Metalizados', nombre: 'Globo metalizado 10" (28 cm)', usd: 1 },
  { grupo: 'Metalizados', nombre: 'Globo metalizado 5" (15 cm) mini', usd: 0.5 },
  // Largos
  { grupo: 'Largos', nombre: 'Globo largo 120 cm', usd: 0.15 },
  { grupo: 'Largos', nombre: 'Globos largos 120 cm (paquete de 10)', usd: 1.25 },
  // Especiales
  { grupo: 'Especiales', nombre: 'Globo transparente con confeti dorado', usd: 1 },
  { grupo: 'Especiales', nombre: 'Globo látex metalizado 18" oro rosa', usd: 1.5 },
];
