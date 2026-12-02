/** True when `href` is the active route for `pathname` (ignores hash links). */
export function isActivePath(pathname: string | null, href: string): boolean {
  if (!pathname || href.startsWith('#')) return false;
  if (href === '/') return pathname === '/';
  return pathname.startsWith(href);
}
