export function isActivePath(pathname: string | null, href: string): boolean {
  if (!pathname || href.startsWith('#')) return false;
  if (href === '/') return pathname === '/';
  return pathname.startsWith(href);
}
