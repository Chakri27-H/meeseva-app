/** A route (`/centres`) or an in-page anchor on the landing page (`/#allcats`). */
export const NAV: { key: string; to: string; hasMenu?: boolean }[] = [
  { key: 'nav.home', to: '/' },
  { key: 'nav.lifeServices', to: '/#allcats', hasMenu: true },
  { key: 'nav.centres', to: '/centres' },
  { key: 'nav.contact', to: '/#footer' },
]

/** A nav item is active for the exact route, or the exact route + hash for anchors. */
export function isNavActive(to: string, pathname: string, hash: string) {
  const [path, anchor] = to.split('#')
  return anchor ? pathname === (path || '/') && hash === `#${anchor}` : pathname === to && !hash
}
