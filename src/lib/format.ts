const CURRENCY = new Intl.NumberFormat('es-CR', {
  style: 'currency',
  currency: 'CRC',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/** Formatea un monto en colones sin decimales (₡1.400). */
export function formatCurrency(value: number | null): string {
  if (value === null) return '—';
  return CURRENCY.format(value);
}

/**
 * Convierte una fecha de la base a Date sin correrla de día.
 * `new Date('2026-12-10')` se interpreta en UTC y en Costa Rica (UTC-6) se
 * muestra como 9 de diciembre; las fechas sin hora se arman en hora local.
 */
export function parseFecha(valor: string): Date {
  const soloFecha = /^(\d{4})-(\d{2})-(\d{2})$/.exec(valor);
  if (!soloFecha) return new Date(valor);
  const [, anio, mes, dia] = soloFecha;
  return new Date(Number(anio), Number(mes) - 1, Number(dia));
}

/** Fecha de hoy en Costa Rica (YYYY-MM-DD), para valores por defecto. */
export function hoyEnCostaRica(ahora: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Costa_Rica',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(ahora);
}

/** Formatea un porcentaje con 1 decimal (0.6 → "60,0%"). */
const PERCENT = new Intl.NumberFormat('es-CR', {
  style: 'percent',
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export function formatPercent(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) return '—';
  return PERCENT.format(value);
}