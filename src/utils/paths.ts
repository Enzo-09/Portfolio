/**
 * Prefixes a relative public asset path with Vite's BASE_URL so links resolve
 * both at root ('/') and under GitHub Pages project subpaths ('/<repo>/').
 */
export function withBase(path: string): string {
  if (!path || /^(?:https?:)?\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedPath}`;
}
