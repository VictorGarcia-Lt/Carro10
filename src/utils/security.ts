const ALLOWED_EXTERNAL_HOSTS = new Set([
  'www.instagram.com',
  'instagram.com',
  'maps.google.com',
  'www.google.com',
  'maps.app.goo.gl',
]);

/**
 * Sanitiza texto ingresado por el usuario (ej. buscador) eliminando caracteres
 * de control, corchetes HTML y espacios redundantes.
 */
export function sanitizeText(input: string, maxLength = 80): string {
  return input
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/[<>`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Formatea valores numéricos a pesos chilenos (CLP) sin decimales.
 */
export function formatCLP(value: number): string {
  const safeValue = Number.isFinite(value) && value >= 0 ? Math.round(value) : 0;
  return '$' + safeValue.toLocaleString('es-CL');
}

/**
 * Valida URLs externas permitiendo únicamente HTTPS hacia dominios confiables
 * (Google Maps e Instagram).
 */
export function getSafeExternalUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') {
      return '#';
    }
    if (!ALLOWED_EXTERNAL_HOSTS.has(parsed.hostname.toLowerCase())) {
      return '#';
    }
    return parsed.toString();
  } catch {
    return '#';
  }
}
