/** Phone-fit / embed play mode. Spec: docs/play-mode.md */

export const PHONE_FIT_MAX_WIDTH = 640

export type PlayLocation = {
  pathname: string
  search: string
}

export type PlayModeDecision = {
  active: boolean
  forced: boolean
  embed: boolean
  phoneFit: boolean
}

export function normalizePathname(pathname: string): string {
  if (!pathname) return '/'
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

export function isPlayPath(pathname: string): boolean {
  return normalizePathname(pathname) === '/play'
}

export function isEmbedQuery(search: string): boolean {
  const raw = search.startsWith('?') ? search.slice(1) : search
  const embed = new URLSearchParams(raw).get('embed')
  return embed === '1' || embed === 'true'
}

export function isForcedPlayMode(location: PlayLocation): boolean {
  return isPlayPath(location.pathname) || isEmbedQuery(location.search)
}

export function isPhoneFitWidth(width: number): boolean {
  return width <= PHONE_FIT_MAX_WIDTH
}

export function resolvePlayMode(input: PlayLocation & {
  width: number
  editorVisible?: boolean
}): PlayModeDecision {
  const embed = isEmbedQuery(input.search)
  const forced = isPlayPath(input.pathname) || embed
  const phoneFit = isPhoneFitWidth(input.width)
  const active = forced || (phoneFit && !input.editorVisible)
  return { active, forced, embed, phoneFit }
}

export function readPlayLocation(loc: Pick<Location, 'pathname' | 'search'> = window.location): PlayLocation {
  return { pathname: loc.pathname, search: loc.search }
}

export function isPlayModeActiveNow(editorVisible = false): boolean {
  if (typeof window === 'undefined') return false
  return resolvePlayMode({
    ...readPlayLocation(),
    width: window.innerWidth,
    editorVisible,
  }).active
}
