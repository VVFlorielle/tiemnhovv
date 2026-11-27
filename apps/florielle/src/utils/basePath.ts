export const APP_BASE_PATH = (((import.meta as any).env?.BASE_URL as string) || '/').replace(/\/+$/, '');

export function stripAppBase(rawPath: string): string {
  if (!APP_BASE_PATH) return rawPath || '/';
  const lowerRaw = (rawPath || '/').toLowerCase();
  const lowerBase = APP_BASE_PATH.toLowerCase();
  if (lowerRaw === lowerBase || lowerRaw === `${lowerBase}/`) {
    return '/';
  }
  if (lowerRaw.startsWith(`${lowerBase}/`)) {
    return rawPath.slice(APP_BASE_PATH.length) || '/';
  }
  return rawPath || '/';
}

export function withAppBase(routePath: string): string {
  const normalized = routePath.startsWith('/') ? routePath : `/${routePath}`;
  if (!APP_BASE_PATH) return normalized;
  if (normalized === '/') return `${APP_BASE_PATH}/`;
  const lowerNorm = normalized.toLowerCase();
  const lowerBase = APP_BASE_PATH.toLowerCase();
  if (lowerNorm === lowerBase || lowerNorm.startsWith(`${lowerBase}/`)) {
    return normalized;
  }
  return `${APP_BASE_PATH}${normalized}`;
}

export function resolveAppAssetUrl(url: string | undefined | null): string {
  if (!url) return '';
  if (!url.startsWith('/') || url.startsWith('//') || !APP_BASE_PATH) return url;
  const lower = url.toLowerCase();
  const lowerBase = APP_BASE_PATH.toLowerCase();
  if (lower === lowerBase || lower.startsWith(`${lowerBase}/`)) return url;
  return `${APP_BASE_PATH}${url}`;
}
